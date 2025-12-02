# Fix: Spotify Redirect URI - Use 127.0.0.1 (NOT localhost)

## 🔴 IMPORTANT CHANGE

According to Spotify's new requirements (as of 2025), **`localhost` is NOT allowed** as a redirect URI. You **MUST** use `127.0.0.1` instead.

## What Changed

**OLD (No longer works):**
- ❌ `http://localhost:8000/home.html`

**NEW (Required):**
- ✅ `http://127.0.0.1:8000/home.html`

## Quick Fix Steps

### Step 1: Update Your Redirect URI in Spotify Dashboard

1. Go to **https://developer.spotify.com/dashboard**
2. Click on **your app**
3. Click **"Edit Settings"**
4. Scroll to **"Redirect URIs"** section
5. **REMOVE any URIs that use `localhost`** (like `http://localhost:8000/home.html`)
6. Click **"Add"**
7. Enter: **`http://127.0.0.1:8000/home.html`**
   - Replace `8000` with your actual port if different
8. Click **"Add"** then **"Save"**
9. Wait 1-2 minutes for changes to take effect

### Step 2: Refresh Your App

1. Refresh your `home.html` page
2. You should now see the redirect URI displayed as: `http://127.0.0.1:PORT/home.html`
3. Try authenticating again

## Why This Change?

According to Spotify's documentation:
- **"localhost is not allowed as redirect URI"**
- For loopback addresses, you must use explicit IP: `http://127.0.0.1:PORT` or `http://[::1]:PORT`
- HTTP is permitted for loopback addresses (127.0.0.1)

## What the Code Does Now

The code automatically:
- ✅ Converts `localhost` → `127.0.0.1` 
- ✅ Uses `http://` protocol (not `https://`)
- ✅ Validates the format is correct
- ✅ Shows the correct URI on the page

## Example Redirect URIs

Use these formats in your Spotify dashboard:

```
http://127.0.0.1:8000/home.html
http://127.0.0.1:3000/home.html
http://127.0.0.1:5500/home.html
```

**Do NOT use:**
```
❌ http://localhost:8000/home.html  (NOT allowed)
❌ https://127.0.0.1:8000/home.html  (Must use http://)
```

## Finding Your Port

Check what URL you opened:
- `http://127.0.0.1:8000/home.html` → Port 8000
- `http://127.0.0.1:3000/home.html` → Port 3000
- `http://localhost:8000/home.html` → Will be converted to port 8000 with 127.0.0.1

## Verification

1. **Check the page**: After refresh, the "Redirect URI" display should show `http://127.0.0.1:PORT/home.html`
2. **Check Spotify Dashboard**: Make sure the exact same URI is listed
3. **Try authenticating**: Should work now!

## Still Having Issues?

1. **Clear old URIs**: Remove ALL `localhost` URIs from Spotify dashboard
2. **Add new URI**: Add `http://127.0.0.1:PORT/home.html` (with your actual port)
3. **Wait**: Spotify can take 1-2 minutes to update
4. **Check browser console**: Look for the redirect URI being used
5. **Clear cache**: Clear browser cache and try again

## Summary

✅ **Use**: `http://127.0.0.1:PORT/home.html`  
❌ **Don't use**: `http://localhost:PORT/home.html`

The code now automatically handles the conversion, so you just need to update your Spotify dashboard!

