# ETicaret Client

The Angular front end of a small e-commerce app. It talks to the [`eticaret-api`](https://github.com/mustisalihi/eticaret-api) back end.

## Features

**Shop**
- Home page, product list with search, price range, sort, in-stock filter and paging
- Product detail page, quick view, recently viewed products and a wishlist
- Basket, checkout and order history
- Register, login (with "remember me"), Google login, password reset and a profile page
- Light and dark theme, English and Turkish

**Admin area** (role-protected)
- Dashboard with live statistics
- Products: create, edit, delete, image upload, showcase image and QR codes (generate and scan)
- Orders, customers, users, roles and menu authorization (which role may call which endpoint)
- Real-time notifications with SignalR

## Tech stack
Angular (standalone components, lazy-loaded routes), Angular Material with a custom blue theme, RxJS, SignalR, ngx-toastr, ngx-spinner, `@auth0/angular-jwt` and `@abacritt/angularx-social-login`.

## Run it locally
Requirements: Node.js (a current LTS version) and the API running.

1. Start the API from the `eticaret-api` repository. The client expects it at `https://localhost:7115`. To use another address, change `baseUrl`, `baseSignalUrl` and `allowedDomains` in `src/main.ts`.
2. Install and start the client:
   ```
   npm install --legacy-peer-deps
   npm start
   ```
3. Open `http://localhost:4200`.

Register the username you set as `AdminUser` in the API settings. That account can open `/admin` and create roles for everyone else.

### Google login
The Google button uses the OAuth client ID in `src/main.ts`. A client ID is public, but it must match the origins set in your Google Cloud console. To use your own, create an OAuth client there and replace the ID.

## Project structure
| Folder | Purpose |
|---|---|
| `src/app/ui` | Shop pages (home, products, basket, checkout, profile, ...) |
| `src/app/admin` | Admin layout and pages |
| `src/app/services` | HTTP services, auth, SignalR, theme, language, wishlist |
| `src/app/dialogs` | Shared dialogs |
| `src/app/guards` | Route guard for protected pages |
| `src/ocean-palette.scss` | The Material colour palette |

## Other commands
- `npm run build` creates a production build in `dist/`
- `npm test` runs the unit tests

## Notes
- Tokens are kept in `localStorage`. Card details are never collected: checkout only asks for an address.
- Without the API running, pages that need data show an error or stay empty.
