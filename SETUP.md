# Setup Instructions

## Authentication Fixes Applied

The following issues have been fixed in your project:

### 1. **Client ID Configuration**
   - **Problem**: Code was using `import.meta.env.VITE_SPOTIFY_CLIENT_ID` which doesn't work in plain HTML files
   - **Fix**: Created `config.js` file where you can directly set your Spotify Client ID

### 2. **Token Storage**
   - **Problem**: Access token wasn't being stored properly after authentication
   - **Fix**: Now stores token in localStorage and retrieves it on page load

### 3. **Authentication Flow**
   - **Problem**: Auto-redirect could cause infinite loops
   - **Fix**: User must click "Authenticate with Spotify" button to start authentication

### 4. **Redirect URI**
   - **Problem**: Redirect URI might not match Spotify dashboard settings
   - **Fix**: Better redirect URI handling with error checking

## Setup Steps

### 1. Get Your Spotify Client ID

1. Go to https://developer.spotify.com/dashboard
2. Log in with your Spotify account
3. Click "Create an App"
4. Fill in the app details:
   - App name: "BPM Playlist Generator" (or any name)
   - App description: Optional
   - Redirect URI: `http://localhost:8000/home.html` (we'll set this up)
5. Accept the terms and click "Save"
6. Copy your **Client ID**

### 2. Configure the Client ID

1. Open `config.js` in your project
2. Replace `YOUR_SPOTIFY_CLIENT_ID` with your actual Client ID from step 1
3. Save the file

### 3. Set Up Redirect URI in Spotify Dashboard

1. Go back to your Spotify app dashboard
2. Click "Edit Settings"
3. Under "Redirect URIs", add:
   - `http://localhost:8000/home.html`
   - (If using a different port, adjust accordingly)
4. Click "Add"
5. Click "Save"

### 4. Run a Local Web Server

**IMPORTANT**: You cannot use `file://` protocol. You MUST use a local web server.

#### Option A: Python (if installed)
```bash
cd /path/to/your/project
python -m http.server 8000
```

#### Option B: Node.js (if installed)
```bash
cd /path/to/your/project
npx http-server -p 8000
```

#### Option C: VS Code Live Server
- Install "Live Server" extension
- Right-click on `home.html`
- Select "Open with Live Server"

### 5. Access Your App

1. Open your browser
2. Go to `http://localhost:8000/home.html`
3. Click "Authenticate with Spotify"
4. Log in and authorize the app
5. You'll be redirected back to `home.html`
6. Enter a BPM and click "Generate Playlist"

## Troubleshooting

### "Please configure your Spotify Client ID"
- Make sure you've replaced `YOUR_SPOTIFY_CLIENT_ID` in `config.js`
- Make sure `config.js` is loaded before `app.js` (already set in HTML)

### "Cannot use file:// protocol"
- You're opening the HTML file directly
- Use a local web server instead (see step 4 above)

### "Redirect URI mismatch"
- The redirect URI in `config.js` must match exactly what's in Spotify dashboard
- Check the browser console for the actual redirect URI being used
- Make sure you're using `http://` not `file://`

### Authentication redirects but no token
- Check browser console for errors
- Make sure redirect URI in Spotify dashboard matches exactly
- Clear browser cache and try again

### Token expired
- Click "Reauthenticate" button
- Or tokens expire after 1 hour (Spotify's limit)

## Files Modified

- `app.js` - Fixed authentication logic, token storage, and error handling
- `home.html` - Added config.js script tag, fixed HTML structure
- `config.js` - New file for Spotify Client ID configuration

