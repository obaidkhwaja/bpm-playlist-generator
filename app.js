const authEndpoint = 'https://accounts.spotify.com/authorize';
const tokenEndpoint = 'https://accounts.spotify.com/api/token';
const apiBaseUrl = 'https://api.spotify.com/v1';
// Redirect URI - automatically constructed from current location
// For local development, you MUST use a web server (not file://)
// IMPORTANT: Spotify requires 127.0.0.1 (NOT localhost) for loopback addresses
// The redirect URI in Spotify dashboard must match exactly (e.g., http://127.0.0.1:8000/home.html)
const redirectUri = (() => {
    const url = window.location.href;
    // Remove any query parameters or hash
    const cleanUrl = url.split('?')[0].split('#')[0];
    const lastSlashIndex = cleanUrl.lastIndexOf('/');
    let uri = cleanUrl.substring(0, lastSlashIndex + 1) + 'home.html';
    
    // IMPORTANT: Spotify no longer allows 'localhost' - must use 127.0.0.1 (loopback IP literal)
    // Convert localhost to 127.0.0.1 as required by Spotify's new redirect URI requirements
    uri = uri.replace('localhost', '127.0.0.1');
    
    // Ensure we're using http:// not https:// for loopback addresses (Spotify allows http for 127.0.0.1)
    if (uri.includes('127.0.0.1') && uri.startsWith('https://')) {
        uri = uri.replace('https://', 'http://');
    }
    
    return uri;
})();
const scopes = ['user-read-private', 'user-read-email', 'user-top-read'];

let accessToken = null;
let tokenExpiryTime = null;

// PKCE helper functions
function generateRandomString(length) {
    const possible = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let text = '';
    for (let i = 0; i < length; i++) {
        text += possible.charAt(Math.floor(Math.random() * possible.length));
    }
    return text;
}

async function generateCodeChallenge(codeVerifier) {
    const encoder = new TextEncoder();
    const data = encoder.encode(codeVerifier);
    const digest = await crypto.subtle.digest('SHA-256', data);
    return btoa(String.fromCharCode.apply(null, [...new Uint8Array(digest)]))
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=+$/, '');
} 


async function getAccessToken() {
    // Check for authorization code in URL (after redirect from Spotify)
    const urlParams = new URLSearchParams(window.location.search);
    const code = urlParams.get('code');
    const error = urlParams.get('error');
    
    // Handle errors
    if (error) {
        console.error('Authorization error:', error);
        const errorDescription = urlParams.get('error_description') || 'Unknown error';
        alert(`Spotify authentication error: ${error}\n\n${errorDescription}\n\nPlease try again.`);
        // Clear URL parameters
        window.history.replaceState({}, document.title, window.location.pathname);
        return null;
    }
    
    // If we have an authorization code, exchange it for a token
    if (code) {
        console.log('Authorization code received, exchanging for token...');
        
        const codeVerifier = localStorage.getItem('code_verifier');
        if (!codeVerifier) {
            console.error('Code verifier not found');
            return null;
        }
        
        // Clear URL parameters
        window.history.replaceState({}, document.title, window.location.pathname);
        
        try {
            const response = await fetch(tokenEndpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: new URLSearchParams({
                    client_id: SPOTIFY_CLIENT_ID,
                    grant_type: 'authorization_code',
                    code: code,
                    redirect_uri: redirectUri,
                    code_verifier: codeVerifier,
                }),
            });
            
            if (!response.ok) {
                const errorData = await response.json();
                console.error('Token exchange error:', errorData);
                return null;
            }
            
            const data = await response.json();
            accessToken = data.access_token;
            tokenExpiryTime = Date.now() + (data.expires_in * 1000);
            
            // Store token and expiry in localStorage
            localStorage.setItem('spotify_access_token', accessToken);
            localStorage.setItem('spotify_token_expiry', tokenExpiryTime.toString());
            
            // Clean up PKCE values
            localStorage.removeItem('code_verifier');
            
            console.log('Access Token stored successfully');
            console.log('Token Expiry Time:', new Date(tokenExpiryTime).toLocaleString());
            
            return accessToken;
        } catch (error) {
            console.error('Error exchanging code for token:', error);
            return null;
        }
    }
    
    // If no code in URL, try to get from localStorage
    const storedToken = localStorage.getItem('spotify_access_token');
    const storedExpiry = localStorage.getItem('spotify_token_expiry');
    
    if (storedToken && storedExpiry) {
        tokenExpiryTime = parseInt(storedExpiry, 10);
        if (!isTokenExpired()) {
            console.log('Access Token loaded from storage');
            accessToken = storedToken;
            return storedToken;
        } else {
            // Token expired, clear storage
            localStorage.removeItem('spotify_access_token');
            localStorage.removeItem('spotify_token_expiry');
            console.log('Stored token expired');
        }
    }
    
    return null;
}


function isTokenExpired() {
    return !tokenExpiryTime || Date.now() >= tokenExpiryTime;
}


async function authenticate() {
    try {
        console.log("=== AUTHENTICATE FUNCTION CALLED ===");
        console.log("AUTH BUTTON CLICKED");
        
        // Check if client ID is configured
        if (typeof SPOTIFY_CLIENT_ID === 'undefined') {
            console.error('SPOTIFY_CLIENT_ID is undefined');
            alert('Error: Spotify Client ID is not configured.\n\nPlease check config.js file.');
            return;
        }
        
        if (SPOTIFY_CLIENT_ID === 'YOUR_SPOTIFY_CLIENT_ID') {
            console.error('SPOTIFY_CLIENT_ID is not set');
            alert('Please configure your Spotify Client ID in config.js file.\n\nGet your Client ID from: https://developer.spotify.com/dashboard');
            return;
        }
        
        console.log('Client ID found:', SPOTIFY_CLIENT_ID.substring(0, 8) + '...');
        
        // Warn if using file:// protocol
        if (window.location.protocol === 'file:') {
            alert('Error: Cannot use file:// protocol for Spotify authentication.\n\nPlease use a local web server:\n- Python: python -m http.server 8000\n- Node: npx http-server\n\nThen access via http://localhost:8000/home.html');
            return;
        }
        
        // IMPORTANT: Spotify requires 127.0.0.1 (not localhost) for loopback addresses
        // Convert localhost to 127.0.0.1 as required by Spotify's redirect URI requirements
        let normalizedRedirectUri = redirectUri;
        if (normalizedRedirectUri.includes('localhost')) {
            normalizedRedirectUri = normalizedRedirectUri.replace('localhost', '127.0.0.1');
            console.log('Converted localhost to 127.0.0.1 (Spotify requirement)');
        }
        
        // Spotify requires http:// for loopback addresses (127.0.0.1), not https://
        if (normalizedRedirectUri.includes('127.0.0.1') && normalizedRedirectUri.startsWith('https://')) {
            normalizedRedirectUri = normalizedRedirectUri.replace('https://', 'http://');
            console.warn('Changed redirect URI from https:// to http:// for 127.0.0.1');
        }
        
        // Validate redirect URI format - Spotify requires 127.0.0.1 (not localhost)
        // Check if it's a valid loopback address
        const isValidLoopback = normalizedRedirectUri.startsWith('http://127.0.0.1:') || 
                               normalizedRedirectUri.startsWith('http://[::1]:');
        
        if (!isValidLoopback) {
            console.error('Invalid redirect URI format:', normalizedRedirectUri);
            alert(
                `Invalid redirect URI format: ${normalizedRedirectUri}\n\n` +
                `For local development, Spotify requires:\n` +
                `- http://127.0.0.1:PORT/path (NOT localhost)\n` +
                `- Must use http:// (not https://)\n` +
                `- Must use 127.0.0.1 (localhost is NOT allowed)\n\n` +
                `Current URL: ${window.location.href}\n\n` +
                `Make sure you're using a local web server, not opening the file directly.\n` +
                `Try accessing via: http://127.0.0.1:8000/home.html`
            );
            return;
        }
        
        // Generate PKCE code verifier and challenge
        const codeVerifier = generateRandomString(128);
        const codeChallenge = await generateCodeChallenge(codeVerifier);
        
        // Store code verifier for later use
        localStorage.setItem('code_verifier', codeVerifier);
        
        // Show redirect URI prominently in console for debugging
        console.log('========================================');
        console.log('🔍 REDIRECT URI DEBUG INFO:');
        console.log('Current page URL:', window.location.href);
        console.log('Redirect URI being used:', normalizedRedirectUri);
        console.log('========================================');
        
        // Build authorization URL with PKCE
        const authUrl = `${authEndpoint}?` + new URLSearchParams({
            client_id: SPOTIFY_CLIENT_ID,
            response_type: 'code',
            redirect_uri: normalizedRedirectUri,
            scope: scopes.join(' '),
            code_challenge_method: 'S256',
            code_challenge: codeChallenge,
        }).toString();
        
        console.log('Full Auth URL (first 200 chars):', authUrl.substring(0, 200) + '...');
        
        // Redirect to Spotify authentication
        console.log('Redirecting to Spotify authentication...');
        window.location = authUrl;
    } catch (error) {
        console.error('Error in authenticate function:', error);
        alert('An error occurred during authentication. Please check the browser console for details.');
    }
}

async function fetchRecommendations(bpm) {
    if (!accessToken) {
        console.error('No access token available');
        alert('No access token found. Please authenticate first.');
        return [];
    }
    
    // Build query parameters - Spotify Recommendations API requires at least one seed
    // Use multiple genres for better results
    const minTempo = Math.max(60, bpm - 10); // Ensure minimum tempo is at least 60
    const maxTempo = bpm + 10;
    
    const params = new URLSearchParams();
    params.append('seed_genres', 'pop');
    params.append('min_tempo', minTempo.toString());
    params.append('max_tempo', maxTempo.toString());
    params.append('limit', '20');
    
    const endpoint = `${apiBaseUrl}/recommendations?${params.toString()}`;
    
    console.log('=== RECOMMENDATIONS REQUEST ===');
    console.log('Base URL:', apiBaseUrl);
    console.log('Endpoint:', endpoint);
    console.log('BPM range:', `${minTempo}-${maxTempo}`);
    console.log('Access Token available:', accessToken ? 'Yes' : 'No');
    console.log('Token preview:', accessToken ? accessToken.substring(0, 20) + '...' : 'NONE');

    try {
        const response = await fetch(endpoint, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json',
            },
        });

        console.log('Response Status:', response.status);

        if (!response.ok) {
            let errorDetails;
            const contentType = response.headers.get('content-type');
            
            if (contentType && contentType.includes('application/json')) {
                errorDetails = await response.json().catch(() => null);
            } else {
                const text = await response.text().catch(() => '');
                console.error('Non-JSON error response:', text);
                errorDetails = { error: { message: text || `HTTP ${response.status} Error` } };
            }
            
            console.error('Error Details:', errorDetails);
            console.error('Full endpoint URL:', endpoint);
            
            if (response.status === 401) {
                alert('Your session has expired. Please click "Reauthenticate" to continue.');
                // Clear expired token
                accessToken = null;
                localStorage.removeItem('spotify_access_token');
                localStorage.removeItem('spotify_token_expiry');
            } else if (response.status === 404) {
                const errorMsg = errorDetails?.error?.message || errorDetails?.error || 'Endpoint not found';
                console.error('404 Error - Possible issues:');
                console.error('1. Check if endpoint URL is correct');
                console.error('2. Check if parameters are properly formatted');
                console.error('3. Check Spotify API documentation');
                alert(`Spotify API endpoint not found (404).\n\nError: ${errorMsg}\n\nPlease check the browser console for details.`);
            } else {
                const errorMsg = errorDetails?.error?.message || errorDetails?.error || 'Unknown error';
                alert(`Failed to fetch recommendations: ${errorMsg}\n\nStatus: ${response.status}`);
            }
            return [];
        }

        const data = await response.json();
        console.log('API Response Data:', data);
        console.log('Number of tracks received:', data.tracks ? data.tracks.length : 0);
        
        if (!data.tracks || data.tracks.length === 0) {
            console.warn('No tracks returned from API');
            return [];
        }
        
        return data.tracks.map((track) => ({
            name: track.name,
            artist: track.artists[0].name,
            url: track.external_urls.spotify,
            albumCover: track.album.images && track.album.images.length > 0 
                ? track.album.images[0].url 
                : 'https://via.placeholder.com/100',
        }));
    } catch (error) {
        console.error('Fetch Recommendations Error:', error);
        alert(`Could not fetch recommendations: ${error.message}\n\nPlease check the browser console for details.`);
        return [];
    }
}



function displayPlaylist(tracks) {
    const container = document.getElementById('playlist-container');
    container.innerHTML = ''; 

    if (tracks.length === 0) {
        container.innerHTML = '<p>No tracks found. Try a different BPM!</p>';
        return;
    }

    tracks.forEach((track) => {
        const trackElement = document.createElement('div');
        trackElement.classList.add('playlist-item');
        trackElement.innerHTML = `
            <img src="${track.albumCover}" alt="${track.name}">
            <h3>${track.name}</h3>
            <p>${track.artist}</p>
            <a href="${track.url}" target="_blank">Play on Spotify</a>
        `;
        container.appendChild(trackElement);
    });
}


async function generatePlaylist() {
    // Ensure we have the latest token
    if (!accessToken || isTokenExpired()) {
        accessToken = await getAccessToken();
    }
    
    if (!accessToken || isTokenExpired()) {
        alert('Your session has expired. Please click "Reauthenticate" to continue.');
        return;
    }
    
    const bpmInput = document.getElementById('heart-rate');
    const bpm = parseInt(bpmInput.value, 10);

    if (!bpm || bpm < 30 || bpm > 200) {
        alert('Please enter a valid BPM between 30 and 200.');
        return;
    }

    console.log('Generating playlist for BPM:', bpm);
    console.log('Using access token:', accessToken ? accessToken.substring(0, 20) + '...' : 'NO TOKEN');
    
    const tracks = await fetchRecommendations(bpm);
    console.log('Received tracks:', tracks.length);
    displayPlaylist(tracks);
}


async function initializeApp() {
    // Get the access token (from authorization code exchange or localStorage)
    accessToken = await getAccessToken();

    // Set up event listeners
    const generateButton = document.getElementById('generate-playlist');
    if (generateButton) {
        generateButton.addEventListener('click', generatePlaylist);
    }
    
    const authenticateButton = document.getElementById('authenticate');
    const reauthenticateButton = document.getElementById('reauthenticate');
    
    // Set up authentication button (for first time)
    if (authenticateButton) {
        authenticateButton.addEventListener('click', () => {
            console.log('Authenticate button clicked');
            authenticate();
        });
    }
    
    // Set up reauthenticate button
    if (reauthenticateButton) {
        reauthenticateButton.addEventListener('click', () => {
            console.log('Reauthenticate button clicked');
            // Clear stored tokens
            localStorage.removeItem('spotify_access_token');
            localStorage.removeItem('spotify_token_expiry');
            accessToken = null;
            tokenExpiryTime = null;
            authenticate(); // Redirect to Spotify authentication
        });
    }
    
    // Show/hide buttons based on authentication status
    if (!accessToken || isTokenExpired()) {
        console.log('Access token missing or expired. User needs to authenticate.');
        if (authenticateButton) {
            authenticateButton.style.display = 'inline-block';
        }
        if (reauthenticateButton) {
            reauthenticateButton.style.display = 'none';
        }
        if (generateButton) {
            generateButton.disabled = true;
            generateButton.textContent = 'Please authenticate first';
        }
    } else {
        console.log('Access token available. Ready to fetch playlists.');
        if (authenticateButton) {
            authenticateButton.style.display = 'none';
        }
        if (reauthenticateButton) {
            reauthenticateButton.style.display = 'inline-block';
        }
        if (generateButton) {
            generateButton.disabled = false;
            generateButton.textContent = 'Generate Playlist';
        }
    }
}




window.onload = initializeApp;
