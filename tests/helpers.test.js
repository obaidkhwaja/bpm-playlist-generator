import { isValidBpm, buildRecommendationEndpoint, mapTrackResponse } from '../helpers.js';

describe("BPM Validation", () => {
    test("valid BPM returns true", () => {
        expect(isValidBpm(75)).toBe(true);
    });

    test("BPM lower than range returns false", () => {
        expect(isValidBpm(10)).toBe(false);
    });

    test("BPM higher than range returns false", () => {
        expect(isValidBpm(250)).toBe(false);
    });
});

describe("Recommendation Endpoint Builder", () => {
    test("correctly constructs endpoint", () => {
        const bpm = 120;
        expect(buildRecommendationEndpoint(bpm)).toBe(
            "https://api.spotify.com/v1/recommendations?seed_genres=pop&min_tempo=110&max_tempo=130"
        );
    });
});

describe("Track Response Mapper", () => {
    test("maps Spotify track object into UI format", () => {
        const mockTrack = {
            name: "Song",
            artists: [{ name: "Artist" }],
            external_urls: { spotify: "trackUrl" },
            album: { images: [{ url: "coverUrl" }] }
        };

        const mapped = mapTrackResponse(mockTrack);

        expect(mapped).toEqual({
            name: "Song",
            artist: "Artist",
            url: "trackUrl",
            albumCover: "coverUrl"
        });
    });
});
