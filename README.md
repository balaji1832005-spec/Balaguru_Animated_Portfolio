# Balaguru B — Animated Portfolio + Gmail Contact Form

This project includes your existing animated portfolio and a Node.js backend that sends contact form messages to your Gmail using Nodemailer. The website design is retained.

## Folder structure

```text
Balaguru_Animated_Portfolio/
├── index.html
├── style.css
├── script.js
├── README.md
├── .gitignore
└── backend/
    ├── server.js
    ├── package.json
    └── .env.example
```

## Step 1 — Open in VS Code

1. Extract the ZIP.
2. Open VS Code.
3. Choose **File → Open Folder**.
4. Select `Balaguru_Animated_Portfolio`.
5. Install the **Live Server** extension if needed.

## Step 2 — Install Node.js

Install the current Node.js LTS version from https://nodejs.org/ if it isn't installed.
In VS Code, open **Terminal → New Terminal**, then check:

```cmd
node -v
npm -v
```

## Step 3 — Install backend packages

In VS Code terminal:

```cmd
cd backend
npm install
```

## Step 4 — Configure Gmail securely

1. Sign in to the Gmail account that should receive portfolio messages.
2. Open https://myaccount.google.com/security
3. Enable 2-Step Verification.
4. Open https://myaccount.google.com/apppasswords
5. Generate an App Password (Google may require you to sign in again).
6. Copy the generated 16-character password. Use this, not your regular Gmail password.

Copy `backend/.env.example` and name the copy `.env` (in the same backend folder).
Fill it in like this:

```dotenv
EMAIL_USER=your-full-gmail@gmail.com
EMAIL_PASS=your16characterapppassword
FRONTEND_URL=http://localhost:5500,http://127.0.0.1:5500
```

Remove spaces from the App Password if you paste it with spaces. Do not share it or commit `.env` to GitHub. `.gitignore` already excludes it.

## Step 5 — Start the backend

Keep terminal in the `backend` folder and run:

```cmd
npm start
```

Expected messages:

```text
Server running on port 5000
Gmail authentication successful. Email service is ready.
```

If Gmail says `535 BadCredentials`, check that EMAIL_USER is the exact Gmail account where you generated the App Password, and generate a fresh App Password if necessary. Code cannot fix a rejected Google credential.

## Step 6 — Start the portfolio frontend

1. Keep the backend terminal running.
2. In VS Code Explorer, right-click `index.html`.
3. Choose **Open with Live Server**.
4. Live Server normally opens `http://localhost:5500`.
5. Fill out the contact form and send a test message.

The frontend in `script.js` calls `http://localhost:5000/api/contact` for local testing.

## Step 7 — Deploy the backend (Render)

1. Push this project to a GitHub repository. Make sure `backend/.env` is NOT uploaded.
2. On https://render.com/, create a **New Web Service** and connect the repository.
3. Set **Root Directory** to `backend`.
4. Build Command: `npm install`
5. Start Command: `npm start`
6. Add these Environment Variables in Render:
   - `EMAIL_USER` = your Gmail address
   - `EMAIL_PASS` = your Google App Password
   - `FRONTEND_URL` = your deployed website origin, e.g. `https://your-site.netlify.app`
7. Deploy and copy the Render service URL, e.g. `https://your-service.onrender.com`.

## Step 8 — Connect deployed frontend to backend

In root `script.js`, change:

```js
const API_BASE_URL = "http://localhost:5000";
```

to your actual Render URL, without a trailing slash:

```js
const API_BASE_URL = "https://your-service.onrender.com";
```

Save, commit, and redeploy the static portfolio. Test the deployed contact form.

## Troubleshooting

- **Gmail 535 BadCredentials:** wrong Gmail address/password, or using the normal account password instead of an App Password.
- **Cannot connect to email server locally:** ensure `npm start` is running in the backend terminal.
- **CORS error:** set `FRONTEND_URL` to the exact site origin (scheme + domain; no page path), then restart/redeploy backend.
- **Render backend sleeps on free plan:** the first request may take a little time to wake up.
- **Email not received:** check Spam and verify `EMAIL_USER` is the inbox you expect to receive messages.

Never put Gmail credentials in frontend `script.js` or public GitHub files.
