# Rei & Geneva — wedding website source

This export contains the latest published source, including the private invitation-code RSVP flow, organizer dashboard, CSV export, editable venue details, and Google Maps QR codes.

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

## Independent hosting

The original application uses Vinext (React/TypeScript) with a Cloudflare Workers runtime and D1 database. To publish independently, configure your own hosting project, D1 binding named DB, apply migrations, and set ADMIN_PASSWORD as a secret. The existing .openai/hosting.json describes the original Sites deployment; use your own hosting configuration for an independent deployment. This archive does not include live guest lists, RSVP records, production credentials, dependencies, or Git metadata. Guest data and the production organizer password are held separately from source code. The local database starts empty. Verify your deployment's access controls before publishing; the admin password alone is not a full account-management system.

Original published source commit: d0e206be81b74f556f3c79cf2313bd28af027c02
