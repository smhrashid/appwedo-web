# APPWEDO — React + TypeScript (Vite)

Modern React 19 + TypeScript website for **Appwedo**, covering its core software studio, FinTech & payment APIs, InsurTech platforms, digital health & telemedicine suites, Prescription AI, hospital/pharmacy ERP, and EdTech products.

## Structure

```
appwedo-web/
├── src/
│   ├── assets/fonts/       Comfortaa variable font (logo wordmark)
│   ├── components/         Navbar, Footer, Layout, BackToTop, ContactForm, ServiceExplorer
│   │   └── ui/             Shared pieces: Photo, HeroMark, PageHero, SectionHeader,
│   │                       ServiceCard, ProductCard, ProductGrid, TeamCard, CtaBanner…
│   ├── data/               Company, navigation, services, products, team and photo data
│   ├── hooks/              useDocumentMeta
│   ├── pages/              All site pages + 404 page
│   ├── services/           contactApi (client validation, CSRF, optional API backend)
│   ├── styles/             tokens.css (theme variables) + app.css (layout/components)
│   ├── types/              TypeScript interfaces
│   ├── utils/              Asset URLs, map links, external link filtering
│   ├── App.tsx             React Router configuration
│   └── main.tsx            App entry point
├── public/asset/img/       Static images; photos/ and team/ are used by the site
├── IMAGE-CREDITS.md        Photo sources and licence
├── index.html              Vite HTML entry template
└── package.json            Scripts and dependencies
```

## Changing photos

Each photo is stored twice in `public/asset/img/photos/`: `<name>-640.webp` and `<name>-1400.webp`.
Add the name, alt text and size to `src/data/photos.ts`, then use the name in the `photo` field of a
service, product or office.

## Scripts

On Windows PowerShell where `npm.ps1` may be restricted, use `npm.cmd`:

```powershell
npm.cmd install       # Install dependencies
npm.cmd run dev       # Start Vite dev server
npm.cmd run typecheck # Run TypeScript type checking (tsc -b --noEmit)
npm.cmd run build     # Type check and build production bundle to dist/
npm.cmd run preview   # Preview the built dist/ bundle locally
```

## Optional Contact API Configuration

The Contact and Inquiry forms validate inputs client-side and post JSON to `/api/contact` (after fetching a CSRF token from `/api/csrf`). When connecting an external backend API:

- Set `VITE_API_BASE_URL` (e.g., `https://api.example.com`) for production builds.
- Or set `VITE_API_PROXY_TARGET` (e.g., `http://localhost:8000`) to proxy `/api` during local Vite development.

## Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/about` | About Us |
| `/mission` | Mission & Vision |
| `/service` | Services (Software Studio & Industry Platforms) |
| `/service/:slug` | Service Detail |
| `/product` | Products (21 capabilities grouped by industry, filter with `?category=`) |
| `/product/:slug` | Product Detail |
| `/uiux` | UI/UX Design |
| `/team` | Leadership & Team |
| `/team/:slug` | Team Profile (including CTO GitHub Engineering Portfolio) |
| `/support` | Support Desk |
| `/location` | Office Locations |
| `/contact` | Contact Us |
| `/inquiry` | Inquiry Form |
| `*` | 404 Not Found |
