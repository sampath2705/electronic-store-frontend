# Volt Electronics Store

A React + Vite electronics storefront with product browsing, product details, wishlist, signup/login and basic product management.

## Requirements
- Node.js 18 or newer
- npm

## Run locally

1. Extract this project and open a terminal in the `electronic-store` folder.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the JSON Server API in **Terminal 1**:

   ```bash
   npm run server
   ```

   Keep this terminal running. The API should be available at `http://localhost:3001`.

4. Start the React website in **Terminal 2**:

   ```bash
   npm run dev
   ```

5. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Signup troubleshooting

Signup requires the JSON Server API to be running. If you see “Can't reach the store server”:

- Confirm `npm run server` is still running in its own terminal.
- Open `http://localhost:3001/users` in your browser. You should see `[]` or a JSON array.
- Make sure you ran `npm install` inside the `electronic-store` folder.
- Do not close the API terminal while testing signup/login.

If port 3001 is already in use, stop the other process using it before restarting JSON Server.

## Demo authentication warning

This is a learning/demo project. The JSON Server stores passwords as plain text and the client performs basic demo authentication. Do not deploy it publicly or use real passwords. A production app needs a secure backend, password hashing, server-side validation and session/token management.
