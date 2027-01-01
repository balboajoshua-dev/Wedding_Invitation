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

## Publish the static version with GitHub Pages

The GitHub Pages build is a static invitation and does not need a Cloudflare account or database. It keeps the wedding design, venue maps, and countdown, but cannot provide guest-name search, RSVP submission, organizer access, or Excel import. Guests are asked to contact the couple using the details on their invitation.

1. Push this repository to GitHub.
2. In the repository, open **Settings > Pages** and select **GitHub Actions** as the build and deployment source if prompted.
3. The workflow in `.github/workflows/pages.yml` builds and deploys the static site when changes are pushed to `main`; it can also be started manually from the **Actions** tab.
4. The project site URL will be `https://balboajoshua-dev.github.io/Wedding_Invitation/`.

Use `npm run build:pages` to build the Pages version locally and `npm run preview:pages` to preview it. The regular `npm run build` and `npm start` commands continue to run the full local Worker application with its existing RSVP and organizer features. Neither build includes local `.dev.vars` values or the local database.

Original published source commit: d0e206be81b74f556f3c79cf2313bd28af027c02
