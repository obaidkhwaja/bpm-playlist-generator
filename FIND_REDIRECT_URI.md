# How to Find Your Redirect URI (From Your Screenshot)

Based on the error you're seeing, here's how to find the exact redirect URI and fix it:

## Method 1: Check the Network Tab (Most Reliable)

1. **Open Chrome DevTools** (F12 or Cmd+Option+I)
2. **Go to the "Network" tab** (not Console)
3. Click "Reauthenticate" button in your app
4. Look for a request to `accounts.spotify.com/authorize`
5. Click on that request
6. In the details, look at:
   - **Request URL** - You'll see the full URL with `redirect_uri=` parameter
   - The redirect URI will be URL-encoded (e.g., `http%3A%2F%2Flocalhost%3A8000%2Fhome.html`)
7. Copy the decoded redirect URI (it should look like `http://localhost:PORT/home.html`)

## Method 2: Check the Browser Address Bar

In your screenshot, the URL bar shows:
```
https://accounts.spotify.com/authorize?client_id=...&redirect_uri=http%3A%2F%2Flocalhost%3A...
```

The `redirect_uri=` parameter is URL-encoded. To decode it:
- `http%3A%2F%2F` = `http://`
- `localhost%3A` = `localhost:`
- Then you need to see what port number comes next

**Easier way**: Right-click on the URL in the address bar → Copy URL → Paste somewhere and decode, or look at the Network tab (Method 1)

## Method 3: Check the Page Display (After Refresh)

1. Refresh your `home.html` page (F5)
2. You should now see a **"Redirect URI"** display box at the top showing the exact URI
3. Copy that URI

## Method 4: Check Browser Console

1. Open Console tab (F12)
2. Click "Reauthenticate"  
3. Look for the log message that says:
   ```
   ========================================
   🔍 REDIRECT URI DEBUG INFO:
   Redirect URI being used: http://localhost:XXXX/home.html
   ========================================
   ```

## What Port Are You Using?

From your screenshot, I can see it's `localhost:` but the port number is cut off. Check:

- What URL did you use to open the page? 
  - `http://localhost:8000/home.html` → Port 8000
  - `http://localhost:3000/home.html` → Port 3000
  - `http://localhost:5500/home.html` → Port 5500 (Live Server)

## Quick Fix Steps:

1. **Find your redirect URI** using one of the methods above
2. **Copy it exactly** (should be like `http://localhost:8000/home.html`)
3. **Go to Spotify Dashboard**: https://developer.spotify.com/dashboard
4. **Click your app**
5. **Click "Edit Settings"**
6. **Scroll to "Redirect URIs"**
7. **Click "Add"**
8. **Paste the exact redirect URI** (e.g., `http://localhost:8000/home.html`)
9. **Click "Add"** then **"Save"**
10. **Wait 1-2 minutes** for Spotify to update
11. **Try authenticating again**

## Common Redirect URIs:

- `http://localhost:8000/home.html`
- `http://localhost:3000/home.html`
- `http://localhost:5500/home.html`
- `http://127.0.0.1:8000/home.html` (will be converted to localhost)

**Important**: The URI in Spotify dashboard must match EXACTLY, including:
- ✅ `http://` (not `https://` for localhost)
- ✅ `localhost` (or `127.0.0.1` if that's what you're using)
- ✅ Port number
- ✅ `/home.html` at the end

