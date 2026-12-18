# Hero Travel

Tour booking website. User can see tour packages and book a tour.
Admin can add/update package and manage all booking.

## Live Link

- Website: https://hero-travel-client.netlify.app
- Server API: https://hero-travel-server.netlify.app/api/packages

## Server Repo

Backend code is in this repo: https://github.com/sharfuddinzishan/Hero-Travel-Server-Side

## Technology

- React 19
- React Router 7
- Vite
- Bootstrap 5
- Firebase Authentication
- Axios

## Run in Local

```
npm install
npm run dev
```

Before run, copy `.env.example` to `.env` and put your own values.
Server also need to run, otherwise package will not load.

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
