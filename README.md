# Hero Travel

Tour booking website. User can see tour packages and book a tour.
Admin can add/update/delete package and manage all booking from admin dashboard.

## Live Link

- Website: https://hero-travel-client.netlify.app
- Server API: https://hero-travel-server.netlify.app/api/packages

## Server Repo

Backend code is in this repo: https://github.com/sharfuddinzishan/Hero-Travel-Server-Side

## Demo Account

Demo account info is also shown below the login and register form in the website.
Type it manually in the form. There is no one-click login.

- Demo Admin: `admin@herotravel.com` / `123456`
- Demo User: `user@herotravel.com` / `123456`

Admin login will go to admin dashboard. User login can book tour and see own booking.

## Features

### User

- See all tour packages with price, days/nights and places
- See single package details and book from there (login needed)
- Login / Register with Email and Google (Firebase Authentication)
- Book a tour with booking form: select package, country dropdown
  (Bangladesh is selected by default), journey date, adults, children,
  name, email and contact number
- Booking form has validation. After booking submit, a success popup will show
- See own booking in My Tours page with booking status
- Cancel, update and delete own booking when booking status is pending

### Admin

- Admin dashboard with total booking, pending, approved and package count
- See all booking in dashboard and booking list page
- Approve, cancel, update and delete any booking
- Add new tour package
- Update and delete tour package from package list

## Technology

- React 19
- React Router 7
- Vite
- Bootstrap 5
- Firebase Authentication
- Axios
- React Hook Form

## Run in Local

```
npm install
npm run dev
```

Before run, copy `.env.example` to `.env` and put your own values.
Server also need to run, otherwise package will not load.
Server repo: https://github.com/sharfuddinzishan/Hero-Travel-Server-Side

## Env

- `VITE_API_URL` - server link + `/api`. Local: `http://localhost:4000/api`
- `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`,
  `VITE_FIREBASE_STORAGE_BUCKET`, `VITE_FIREBASE_MESSAGING_SENDER_ID`,
  `VITE_FIREBASE_APP_ID` - from Firebase project settings

## Deploy in Netlify

1. Add this repo in Netlify. Build command and publish folder are in `netlify.toml`.
2. Add the env variables above in Netlify site settings.
   `VITE_API_URL` will be the server Netlify site link + `/api`.
3. Deploy.
4. Add the live site domain in Firebase Authentication authorized domains,
   otherwise Google login will not work.
