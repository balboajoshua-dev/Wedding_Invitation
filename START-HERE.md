# Rei & Geneva — wedding website source

This source includes the full local wedding application and a separate static version for GitHub Pages.

## Open in Visual Studio Code on Windows

1. Extract the ZIP.
2. Open the extracted **Rei-Geneva-Wedding** folder using File > Open Folder.
3. Install Node.js 22.13 or newer (LTS recommended) from https://nodejs.org/.
4. Open Terminal > New Terminal (PowerShell).
5. Run:

```powershell
npm run install:ci
npm run build
```

## Initialize the local D1 database (first time only)

From the project root, after the build:

```powershell
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_petite_killer_shrike.sql
```

Do not repeat this migration on the same already-initialized database.

## Set the local organizer password and start the website

Create a file called `.dev.vars` next to `dist/server/wrangler.json` (inside dist/server). Put this line in it, replacing the placeholder with a unique local password:

```dotenv
ADMIN_PASSWORD="CHOOSE_YOUR_OWN_LOCAL_PASSWORD"
```

Then run:

```powershell
npm run start
```

Open the localhost URL shown in the terminal (usually http://127.0.0.1:8787).
To access the local organizer dashboard, append `?admin=1` to the URL.

If you rebuild, recreate the local dist/server/.dev.vars file if the build removed it. Stop the server with Ctrl+C.

## Files to edit

- app/page.tsx — wedding invitation, RSVP and admin dashboard.
- app/globals.css — visual design, palette and responsive layouts.
- components/wedding-locations.tsx — venue cards, Google Maps and QR codes.
- lib/wedding-locations.ts — default venues and location links.
- app/api/wedding/route.ts — secured RSVP and admin API.
- db/schema.ts and drizzle/ — database schema and migration.
- package.json — dependencies and project commands.
- README.md — additional framework and local configuration notes.

## Publish the invitation and RSVP app

1. Push this repository to GitHub.
2. In the GitHub repository, open **Settings > Pages** and select **GitHub Actions** as the build and deployment source if it is not already selected.
3. Create a Cloudflare account, enable its `workers.dev` subdomain, and create a D1 database named `rei-geneva-rsvp`. Copy the database UUID and your account ID.
4. Create a Cloudflare API token scoped to this account with **Workers Scripts: Edit** and **D1: Edit** permissions.
5. In the GitHub repository, open **Settings > Secrets and variables > Actions** and add these secrets: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, and `CLOUDFLARE_ADMIN_PASSWORD`. Add the D1 UUID as the variable `CLOUDFLARE_D1_DATABASE_ID`. Use a strong organizer password.
6. Push to `main` or manually run **Deploy RSVP app to Cloudflare** in the **Actions** tab. The workflow builds the full app, applies the D1 migration, deploys the Worker, and installs the organizer password.
7. Copy the `workers.dev` URL from the successful Cloudflare deployment. Add it as the GitHub Actions variable `CLOUDFLARE_APP_URL`, then run **Deploy GitHub Pages**. The Pages invitation will link its RSVP and Organizer access buttons to the Cloudflare app.
8. Open the Cloudflare app at `https://<worker-url>/?admin=1`, sign in with the organizer password, and add/import the guest list and seat allocations. Guests can then search their name and submit an RSVP; the dashboard shows their saved response.

GitHub Pages remains the public invitation page. The full RSVP app and organizer dashboard run on Cloudflare because static Pages cannot save responses.

Use `npm run build:pages` to build the Pages version locally and `npm run preview:pages` to preview it. The regular `npm run build` and `npm start` commands continue to run the full local Worker application with its existing RSVP and organizer features. Neither build includes local `.dev.vars` values or the local database.

Original published source commit: d0e206be81b74f556f3c79cf2313bd28af027c02
