# Bhumika Beauty Wholesale - Deployment Guide

This guide explains how to deploy your full-stack e-commerce application and resolve the Cloudflare Pages uploader error:
> *"This uploader does not yet support projects that require a build process. TypeScript files were found. Please use wrangler deploy instead for full feature support"*

---

## Why did this error occur?

The Cloudflare Pages **Direct Upload (drag-and-drop)** feature only hosts static files (HTML, compiled JavaScript, CSS, images). It **does not compile TypeScript (`.ts`, `.tsx`) or run build commands** like `npm run build` on its own. 

Since this project is written in React with TypeScript and Vite, it must be compiled into static browser assets before it can be deployed as a static site.

---

## Option 1: Connecting to GitHub (Recommended for automatic builds)

This is the easiest way to deploy. Cloudflare will automatically build and deploy your app every time you push changes to GitHub.

1. Create a repository on **GitHub** and push your project code there.
2. Log into your **Cloudflare Dashboard** and navigate to **Workers & Pages** > **Create application** > **Pages** > **Connect to Git**.
3. Select your GitHub repository.
4. In the **Build settings** configuration, set:
   - **Framework preset:** `Vite` (or `None`)
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
5. Click **Save and Deploy**. Cloudflare will compile your project on their servers and host the static frontend.

---

## Option 2: Build Locally & Deploy via Wrangler CLI

If you want to deploy directly from your local terminal without linking Git:

1. Open your terminal in the project root directory and run the build command:
   ```bash
   npm run build
   ```
   This will compile your TypeScript and Vite code, generating a production-ready `dist` folder containing the compiled HTML, JS, and CSS.

2. Log into your Cloudflare account via the CLI:
   ```bash
   npx wrangler login
   ```

3. Deploy the compiled `dist` directory directly:
   ```bash
   npx wrangler pages deploy dist
   ```

*(Note: You only need to deploy the `dist` folder. Cloudflare will prompt you for a project name and handle the rest.)*

---

## Option 3: Deploying the Full-Stack Backend (Railway / Render / Fly.io)

This application is a **full-stack app** with a Node.js/Express server (`server.ts`) to handle API requests and a Vite React frontend. 

Cloudflare Pages only hosts static files. If you want your Express backend API running as well, you should deploy to a platform that supports Node.js web servers:

### A. Deploying to Railway (Recommended)
1. Push your project to GitHub.
2. Log in to [Railway](https://railway.app/) and create a new project.
3. Select **Deploy from GitHub repo** and choose this repository.
4. Railway will automatically detect the `package.json` scripts and run:
   - **Build Command:** `npm run build`
   - **Start Command:** `npm start`
5. Go to your service's **Settings** tab, scroll to **Networking**, and click **Generate Domain** to get a live URL.

### B. Deploying to Render
1. Log in to [Render](https://render.com/) and create a new **Web Service**.
2. Connect your GitHub repository.
3. Configure the settings:
   - **Runtime:** `Node`
   - **Build Command:** `npm run build`
   - **Start Command:** `npm start`
4. Render will build and launch your full-stack server under a free `onrender.com` subdomain.
