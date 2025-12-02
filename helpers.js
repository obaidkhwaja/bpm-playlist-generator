export function isValidBpm(bpm) {
    return Number.isInteger(bpm) && bpm >= 30 && bpm <= 200;
}

export function buildRecommendationEndpoint(bpm) {
    return `https://api.spotify.com/v1/recommendations?seed_genres=pop&min_tempo=${bpm - 10}&max_tempo=${bpm + 10}`;
}

export function mapTrackResponse(track) {
    return {
        name: track.name,
        artist: track.artists[0].name,
        url: track.external_urls.spotify,
        albumCover: track.album.images[0].url,
    };
}
