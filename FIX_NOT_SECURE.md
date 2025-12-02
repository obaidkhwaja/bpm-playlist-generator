# Fix: "Redirect URL is Not Secure" Error

This error means Spotify is rejecting your redirect URI format. Here's how to fix it:

## The Problem

Spotify has specific requirements for redirect URIs:
- ✅ **For localhost**: Must use `http://localhost` (NOT `https://`)
- ✅ **Format**: `http://localhost:PORT/path` (e.g., `http://localhost:8000/home.html`)
- ❌ **NOT allowed**: `https://localhost`, `file://`, or any other protocol

## Quick Fix

### Step 1: Check Your Redirect URI Format

1. **Refresh your page** (F5)
2. Look at the **"Redirect URI"** box at the top of the page
3. It should look like: `http://localhost:8000/home.html`

**Important**: 
- ✅ Must start with `http://` (not `https://`)
- ✅ Must use `localhost` (not `127.0.0.1` or domain names)
- ✅ Must include the port number
- ✅ Must end with `/home.html`

### Step 2: Add to Spotify Dashboard

1. Go to **https://developer.spotify.com/dashboard**
2. Click on **your app** (Client ID: `fbf5e1285d644cffa520d30e3ab57179`)
3. Click **"Edit Settings"**
4. Scroll down to **"Redirect URIs"**
5. **Remove any incorrect URIs** (like ones with `https://` or wrong format)
6. Click **"Add"**
7. Enter exactly: `http://localhost:8000/home.html` 
   - (Replace `8000` with your actual port if different)
8. Click **"Add"** then **"Save"**
9. **Wait 1-2 minutes** for Spotify to update

### Step 3: Common Issues

#### Issue: Using HTTPS instead of HTTP
**Error**: Redirect URI uses `https://localhost:8000/home.html`

**Fix**: 
- Spotify **requires** `http://` (not `https://`) for localhost
- Change to `http://localhost:8000/home.html` in Spotify dashboard

#### Issue: Wrong Port
**Error**: Redirect URI uses port 8000 but you're running on port 3000

**Fix**:
- Use the port you're actually running on
- Or change your server to use port 8000
- Make sure Spotify dashboard has the correct port

#### Issue: Missing /home.html
**Error**: Redirect URI is `http://localhost:8000/` instead of `http://localhost:8000/home.html`

**Fix**:
- Must include `/home.html` at the end
- Add: `http://localhost:8000/home.html` (with `/home.html`)

#### Issue: Using 127.0.0.1 instead of localhost
**Error**: Redirect URI uses `http://127.0.0.1:8000/home.html`

**Fix**:
- The code automatically converts this to `localhost`
- But if it's in your Spotify dashboard, change it to `http://localhost:8000/home.html`

## Verify Your Setup

1. **Check what port you're using**:
   - What URL did you open? (`http://localhost:8000/home.html` = port 8000)
   - Check your terminal where the server is running

2. **Check your redirect URI**:
   - Refresh the page
   - Look at the "Redirect URI" display box
   - Copy that exact URI

3. **Verify in Spotify Dashboard**:
   - Go to your app settings
   - Check "Redirect URIs" section
   - The URI should match EXACTLY (character for character)

## Example Correct Redirect URIs

Add ONE of these to Spotify (whichever matches your setup):

```
http://localhost:8000/home.html
http://localhost:3000/home.html
http://localhost:5500/home.html
```

**Note**: Only add the one you're actually using!

## Testing Steps

1. Make sure your server is running
2. Open `http://localhost:PORT/home.html` in your browser
3. Check the "Redirect URI" display on the page
4. Copy that URI
5. Go to Spotify dashboard and make sure it's added
6. Click "Save" and wait 1-2 minutes
7. Try authenticating again

## Still Not Working?

1. **Clear browser cache**: Ctrl+Shift+Delete (Cmd+Shift+Delete on Mac)
2. **Check browser console**: Look for any errors
3. **Wait longer**: Spotify settings can take up to 5 minutes to update
4. **Double-check format**: Make sure it's exactly `http://localhost:PORT/home.html`
5. **Remove old URIs**: Delete any incorrect redirect URIs from Spotify dashboard

## What the Code Does Now

The code automatically:
- ✅ Converts `127.0.0.1` to `localhost`
- ✅ Converts `https://` to `http://` for localhost
- ✅ Validates the redirect URI format
- ✅ Shows the exact URI on the page
- ✅ Warns you if the format is wrong

Just make sure the same URI is in your Spotify dashboard!

