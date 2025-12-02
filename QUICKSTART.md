# Quick Start Guide - Run Locally

## Step 1: Configure Redirect URI in Spotify Dashboard

**CRITICAL**: You MUST add the redirect URI to your Spotify app settings before it will work!

1. Go to https://developer.spotify.com/dashboard
2. Click on your app (the one with Client ID: `fbf5e1285d644cffa520d30e3ab57179`)
3. Click **"Edit Settings"**
4. Scroll down to **"Redirect URIs"**
5. Click **"Add"** and add one of these (depending on which port you'll use):

   **For port 8000 (most common):**
   ```
   http://localhost:8000/home.html
   ```

   **For port 3000:**
   ```
   http://localhost:3000/home.html
   ```

   **For port 5500 (VS Code Live Server default):**
   ```
   http://localhost:5500/home.html
   ```

6. Click **"Add"** to save the redirect URI
7. Click **"Save"** at the bottom

## Step 2: Start a Local Web Server

You **CANNOT** just open `home.html` in your browser (file:// protocol). You MUST use a web server.

### Option A: Python (Easiest - Recommended)

Open Terminal and run:

```bash
cd /Users/obaidkhwaja/Development/Personal/bpm-playlist-generator
python3 -m http.server 8000
```

Then open: **http://localhost:8000/home.html**

### Option B: Node.js (if you have Node installed)

```bash
cd /Users/obaidkhwaja/Development/Personal/bpm-playlist-generator
npx http-server -p 8000
```

Then open: **http://localhost:8000/home.html**

### Option C: VS Code Live Server (If using VS Code)

1. Install the "Live Server" extension in VS Code
2. Right-click on `home.html` in the file explorer
3. Select **"Open with Live Server"**
4. It will open automatically (usually on port 5500)

**Important**: If using Live Server, make sure to add `http://localhost:5500/home.html` to your Spotify redirect URIs!

### Option D: PHP (if you have PHP installed)

```bash
cd /Users/obaidkhwaja/Development/Personal/bpm-playlist-generator
php -S localhost:8000
```

Then open: **http://localhost:8000/home.html**

## Step 3: Use the App

1. Open your browser and go to the URL (e.g., `http://localhost:8000/home.html`)
2. Click **"Authenticate with Spotify"** button
3. Log in with your Spotify account
4. Click **"Agree"** to authorize the app
5. You'll be redirected back to the app
6. Enter a BPM (heart rate) between 30-200
7. Click **"Generate Playlist"**
8. Enjoy your personalized playlist! 🎵

## Troubleshooting

### "Redirect URI mismatch" error
- The redirect URI in Spotify dashboard must match EXACTLY what you're using
- Check browser console (F12) to see what redirect URI is being used
- Make sure you added it in Spotify dashboard (Step 1)

### "Please configure your Spotify Client ID"
- This shouldn't happen since you've already set it
- Make sure `config.js` is loaded (check Network tab in browser DevTools)

### "Cannot use file:// protocol"
- You're opening the HTML file directly
- Use one of the server options above

### Port already in use?
- Try a different port (e.g., 8001, 3000, 5000)
- Make sure to update the redirect URI in Spotify dashboard to match

### No tracks found?
- Try a different BPM value
- Make sure you're authenticated (check if "Reauthenticate" button is visible)

## That's It! 🎉

Your app should now be working. The server will keep running until you press `Ctrl+C` in the terminal.

