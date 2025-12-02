# How to Launch Your Web Page

## Quick Start (Easiest Method)

### Step 1: Open Terminal

Press `Cmd + Space`, type "Terminal", and press Enter.

### Step 2: Navigate to Your Project

Copy and paste this command:

```bash
cd /Users/obaidkhwaja/Development/Personal/bpm-playlist-generator
```

Press Enter.

### Step 3: Start the Web Server

Copy and paste this command:

```bash
python3 -m http.server 8000
```

Press Enter. You should see:
```
Serving HTTP on :: port 8000 (http://[::]:8000/) ...
```

### Step 4: Open in Browser

Open your browser and go to:

**http://localhost:8000/home.html**

Or just click this link: [http://localhost:8000/home.html](http://localhost:8000/home.html)

### Step 5: Keep Terminal Open

The server will keep running while the Terminal window is open. To stop it, press `Ctrl + C` in the Terminal.

---

## Alternative: VS Code Live Server (If Using VS Code)

1. Open your project in VS Code
2. Install the "Live Server" extension (if not already installed)
   - Press `Cmd + Shift + X` to open Extensions
   - Search for "Live Server"
   - Click Install
3. Right-click on `home.html` in the file explorer
4. Select **"Open with Live Server"**
5. It will open automatically in your browser

---

## Other Options

### Using Node.js (if installed)

```bash
cd /Users/obaidkhwaja/Development/Personal/bpm-playlist-generator
npx http-server -p 8000
```

Then open: http://localhost:8000/home.html

### Using PHP (if installed)

```bash
cd /Users/obaidkhwaja/Development/Personal/bpm-playlist-generator
php -S localhost:8000
```

Then open: http://localhost:8000/home.html

---

## Important Notes

- ⚠️ **You CANNOT** just double-click `home.html` - you MUST use a web server
- The server must stay running while you use the app
- To stop the server, press `Ctrl + C` in Terminal
- If port 8000 is busy, try port 8001: `python3 -m http.server 8001`

---

## Quick Command Reference

**Start server:**
```bash
cd /Users/obaidkhwaja/Development/Personal/bpm-playlist-generator && python3 -m http.server 8000
```

**Open browser:**
```
http://localhost:8000/home.html
```

**Stop server:**
Press `Ctrl + C` in Terminal

