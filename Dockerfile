# syntax=docker/dockerfile:1

# deps      installed packages
# dev       development server with live reload
# test      type check, unit tests and deployment tests
# build     production build
# artifact  only the files that go to the hosting server
# site      the production build on Apache and PHP, like the hosting server

FROM node:24-bookworm-slim AS deps
WORKDIR /app
ENV npm_config_update_notifier=false npm_config_fund=false
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci

FROM deps AS dev
ENV CHOKIDAR_USEPOLLING=true
EXPOSE 5173
CMD ["npx", "vite", "--host", "0.0.0.0", "--port", "5173", "--strictPort"]

FROM deps AS source
COPY . .

FROM deps AS test
RUN apt-get update \
  && apt-get install -y --no-install-recommends python3-venv \
  && rm -rf /var/lib/apt/lists/*
COPY tests/deploy/requirements.txt tests/deploy/
RUN python3 -m venv /opt/ftp-server \
  && /opt/ftp-server/bin/pip install --no-cache-dir -r tests/deploy/requirements.txt
ENV PYTHON=/opt/ftp-server/bin/python
COPY . .
RUN npm run typecheck && npm test

FROM source AS build
RUN npm run build

FROM scratch AS artifact
COPY --from=build /app/dist /

FROM axllent/mailpit:v1.35.1 AS mailpit

FROM php:8.3-apache AS site
RUN a2enmod headers rewrite \
  && mv "$PHP_INI_DIR/php.ini-production" "$PHP_INI_DIR/php.ini"
COPY docker/php.ini $PHP_INI_DIR/conf.d/appwedo.ini
COPY --from=mailpit /mailpit /usr/local/bin/mailpit
COPY --from=build /app/dist /var/www/html
HEALTHCHECK --interval=10s --timeout=5s --start-period=5s --retries=5 \
  CMD ["curl", "--fail", "--silent", "--output", "/dev/null", "http://localhost/api/csrf"]
