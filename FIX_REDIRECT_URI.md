# Fix: "INVALID_CLIENT: Insecure redirect URI" Error

This error means the redirect URI your app is using doesn't match what's configured in your Spotify dashboard.

## Quick Fix Steps

### Step 1: Find Your Current Redirect URI

1. Open your browser's **Developer Console** (Press `F12` or `Cmd+Option+I` on Mac)
2. Go to the **Console** tab
3. Click the "Authenticate with Spotify" button in your app
4. Look for a log message that says: **"Redirect URI being used:"**
5. Copy that exact URL (it will look like: `http://localhost:8000/home.html`)

### Step 2: Add Redirect URI to Spotify Dashboard

1. Go to https://developer.spotify.com/dashboard
2. Click on your app
3. Click **"Edit Settings"**
4. Scroll down to **"Redirect URIs"**
5. Check if the URI from Step 1 is already there
   - If it's NOT there, click **"Add"** and paste the exact URI
   - If it IS there but different (e.g., using `127.0.0.1` instead of `localhost`), you may need to add the exact one being used
6. Click **"Add"** (if adding new)
7. Click **"Save"** at the bottom

### Step 3: Common Issues

#### Issue: Using 127.0.0.1 instead of localhost
**Problem**: Your browser might be using `http://127.0.0.1:8000/home.html` but Spotify dashboard has `http://localhost:8000/home.html`

**Solution**: 
- Add BOTH redirect URIs to your Spotify dashboard, OR
- Always access your app using `localhost` (not `127.0.0.1`)
- The code now automatically converts `127.0.0.1` to `localhost`

#### Issue: Port mismatch
**Problem**: You're running on port 8000 but Spotify has port 3000 registered

**Solution**:
- Use the port that matches your Spotify dashboard, OR
- Add the correct redirect URI for your current port to Spotify dashboard

#### Issue: Missing /home.html
**Problem**: Spotify dashboard has `http://localhost:8000/` but your app needs `http://localhost:8000/home.html`

**Solution**:
- Make sure the redirect URI includes `/home.html` at the end

### Step 4: Verify the Fix

1. Make sure your local server is running
2. Open your app in the browser
3. Click "Authenticate with Spotify"
4. You should now be redirected to Spotify's login page
5. After logging in, you should be redirected back to your app

## Example Redirect URIs

Add these common ones to your Spotify dashboard to cover all cases:

```
http://localhost:8000/home.html
http://localhost:3000/home.html
http://localhost:5500/home.html
http://127.0.0.1:8000/home.html
```

**Note**: Spotify requires exact matches, so if you're using port 8000, make sure that exact URI is in your dashboard.

## Still Not Working?

1. Check browser console for the exact redirect URI being used
2. Verify it matches EXACTLY (including http://, localhost, port, and /home.html)
3. Make sure you clicked "Save" in Spotify dashboard after adding the URI
4. Try clearing browser cache and cookies
5. Wait a few minutes (Spotify settings can take a moment to update)

