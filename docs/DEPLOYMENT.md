# Setup and deployment guide

## How it works

```
push to any branch ──> tests in Docker ──> build, tested on Apache + PHP ──┬─ develop ──> staging
                                                                           └─ main ─────> production
```

| Environment | Where | What it is for |
| --- | --- | --- |
| Development | your computer | `docker compose --profile dev up`, live reload |
| Test | GitHub Actions, or your computer | the production build on Apache and PHP, with a mail catcher |
| Staging | a subdomain on the hosting server (optional) | trying a release before customers see it |
| Production | the hosting server | the live website |

The hosting server does not run Docker. Docker builds and tests the site; only the finished files are uploaded.

| File | Purpose |
| --- | --- |
| `Dockerfile`, `compose.yaml`, `docker/php.ini` | Development, test and production images |
| `.github/workflows/ci-cd.yml` | Tests every push, then deploys `main` and `develop` |
| `.github/workflows/release.yml` | Deploys; also run by hand to check the connection or roll back |
| `scripts/deploy/` | The deployment tool |
| `tests/` | `unit` (content, form rules), `deploy` (against a real FTPS server), `server` (against Apache and PHP) |

## First-time setup

Nothing is deployed until step 5, so the pipeline can be tested safely before that.

### 1. Create the environment

In the GitHub repository, open **Settings > Environments > New environment** and create `production`.
Under **Deployment branches and tags**, choose **Selected branches** and add `main`.

For a release that waits for your approval, also turn on **Required reviewers** and add yourself.

### 2. Add the secrets

In the `production` environment, under **Environment secrets**:

| Secret | Value |
| --- | --- |
| `FTP_SERVER` | FTP server name |
| `FTP_USERNAME` | FTP user name |
| `FTP_PASSWORD` | FTP password |

Never write these in a file in the repository, an issue or a commit message. This repository is public.

### 3. Add the variables

In the same environment, under **Environment variables**:

| Variable | Value |
| --- | --- |
| `SITE_URL` | Address of the website, for example `https://example.com` |
| `FTP_REMOTE_DIR` | Website folder, as the FTP user sees it. `/` if the FTP user is limited to the website folder, otherwise often `/public_html` |
| `FTP_TLS_SERVERNAME` | The name in the FTP server's certificate, if it is not the same as `FTP_SERVER`. Shared hosting often uses the hosting company's name |
| `FTP_PORT` | Only if it is not `21` |

The connection always uses explicit FTPS, and the certificate is always checked. If the check fails with
"does not match certificate's altnames", the message lists the names in the certificate. Use one that belongs to your
hosting company as `FTP_TLS_SERVERNAME`.

### 4. Test the connection

Open **Actions > Manage releases > Run workflow**, choose `production` and `check`. It logs in, writes one small
file, confirms that the website shows it, and removes it. If `FTP_REMOTE_DIR` is wrong, it says so and changes nothing.

### 5. Turn on automatic deployment

Open **Settings > Secrets and variables > Actions > Variables** and add the *repository* variable
`PRODUCTION_DEPLOY_ENABLED` with the value `true`. From then on, every push or merge to `main` goes live after its
tests pass. To deploy the current version straight away, open the newest CI/CD run on `main` and choose **Re-run all jobs**.

Set the variable to `false` to pause deployments.

### Recommended: protect the main branch

Under **Settings > Rules > Rulesets**, require a pull request and the two test jobs for `main`, so that nothing
untested can be merged.

### Optional: staging

1. In the hosting panel, create a subdomain such as `staging.example.com` with its own folder.
2. Create a `staging` environment with the same secrets and variables, using the subdomain's address and folder.
   Limit it to the `develop` and `main` branches.
3. Add the repository variable `STAGING_DEPLOY_ENABLED` with the value `true`.
4. Create a `develop` branch. Every push to it goes to staging.

Forms on staging send real email to the address in `public/api/config.php`.

## What happens in a deployment

1. The FTP folder is checked: a small file is written and must appear on the website.
2. New and changed files are found by comparing fingerprints. Only files from the build are ever uploaded.
3. They are uploaded to a hidden folder, `.deploy/incoming`, and the size of each is checked. **The live site has not changed yet.**
4. The live files about to be replaced are copied to `.deploy/backups`.
5. The files are moved into place: images and scripts first, then the form code, then the page itself. Built files have a
   new name in every version, so visitors get a complete old or a complete new site.
6. The live site is checked: home page, an inner page, scripts and styles, and the form service.

| If this fails | Result |
| --- | --- |
| Tests or build | Nothing is uploaded |
| Upload (steps 1 to 4) | The live site is unchanged |
| Going live or the check (steps 5 and 6) | The previous version is restored automatically, and the run is marked as failed |
| GitHub stops in the middle | The next deployment or rollback restores the site first |

Files on the server that are not part of the site are never changed or removed. The PHP version set in cPanel is kept.
Visitors cannot open `.deploy`. The last five releases can be undone; older ones are cleaned up.

Every run keeps its log under **Actions**, with a summary at the bottom of the run page. GitHub emails you when a run fails.

## Rolling back

**Actions > Manage releases > Run workflow**, choose the site and `rollback`.

- Leave **release** empty to undo the newest release. Run it again to go back one more.
- To go back further in one step, run `releases` first, then enter an ID. That release and all newer ones are undone.

Afterwards, revert the faulty commit on `main` (`git revert <commit>`). Otherwise the next deployment brings it back.

## Docker on your computer

Install [Docker Desktop](https://www.docker.com/products/docker-desktop/), then:

| Command | Result |
| --- | --- |
| `docker compose up --build` | Production build at <http://localhost:8080>, emails from the forms at <http://localhost:8025> |
| `docker compose --profile dev up --build` | The same, plus live reload at <http://localhost:5180> |
| `docker compose down` | Stops everything |
| `docker build --target test .` | Type check, unit tests and deployment tests |
| `npm.cmd run test:server` | Builds the production image and tests pages, forms and private files |

Emails are caught, never sent. Change ports with `SITE_PORT`, `MAIL_PORT` and `DEV_PORT`. After changing
`package.json`, run `docker compose --profile dev down --volumes` once so that the packages are installed again.

Without Docker, `npm.cmd test` runs the unit and deployment tests. The deployment tests need Python with
`pip install -r tests/deploy/requirements.txt`; if Python is not called `python3`, set `PYTHON` to its path.

## Deploying by hand

Use this if GitHub Actions is not available. Do not run it while a deployment is running on GitHub.

1. Copy `.env.deploy.example` to `.env.deploy` and fill it in. Git and Docker ignore this file. `FTP_PASSWORD` can stay
   empty if you use `upload.cmd` below.
2. Run `npm.cmd run build`, then `.\scripts\deploy\upload.cmd`. It asks for the password in a Windows password box,
   tests the connection and uploads. The password is not saved.

To run the steps one by one, with the password in `.env.deploy`:

```powershell
npm.cmd ci
npm.cmd test
npm.cmd run build
npm.cmd run deploy -- check
npm.cmd run deploy -- deploy
```

`npm.cmd run deploy -- releases` and `npm.cmd run deploy -- rollback` work the same way as on GitHub.

Without FTP access, run `npm.cmd run package` and extract `appwedo-website.zip` in the website folder with the hosting
panel's file manager. Include hidden files such as `.htaccess`. The next automatic deployment replaces those files.

## When something goes wrong

| Message | What to do |
| --- | --- |
| `FTP_PASSWORD is not set` | Add the secret to the *environment*, with exactly this name |
| `Could not open ... 530` | The user name or password is wrong |
| `Could not open ... 550` | `FTP_REMOTE_DIR` does not exist |
| `does not match certificate's altnames` | Set `FTP_TLS_SERVERNAME`, see step 3 above |
| `is not the folder behind` | `FTP_REMOTE_DIR` is a real folder, but not the website's |
| `The contact form service is not working` | PHP is off or older than 7.4. Check the PHP version in the hosting panel |
| `could not be undone` | Run `rollback` as soon as the server can be reached |
| Production is "skipped" | `PRODUCTION_DEPLOY_ENABLED` is not `true`, or the push was not to `main` |

If the FTP password may have been seen by someone else, change it in the hosting panel and update the secret.
