export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { query, token } = req.body;

  if (!query) {
    return res.status(400).json({ error: 'Query is required' });
  }

  try {
    let authToken = token;

    // If user token is not provided, use Client Credentials Flow
    if (!authToken) {
      const clientId = process.env.SPOTIFY_CLIENT_ID;
      const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;

      if (!clientId || !clientSecret) {
        return res.status(500).json({ error: 'Spotify Client Credentials missing. Please set SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET environment variables.' });
      }

      const tokenRes = await fetch('https://accounts.spotify.com/api/token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'Authorization': 'Basic ' + Buffer.from(clientId + ':' + clientSecret).toString('base64')
        },
        body: 'grant_type=client_credentials'
      });

      const tokenData = await tokenRes.json();
      authToken = tokenData.access_token;
    }

    const spotifyRes = await fetch(`https://api.spotify.com/v1/search?q=${encodeURIComponent(query)}&type=track&limit=6`, {
      headers: { 'Authorization': `Bearer ${authToken}` }
    });

    const spotifyData = await spotifyRes.json();

    if (!spotifyRes.ok) {
      return res.status(spotifyRes.status).json({ error: spotifyData.error?.message || 'Spotify Search API Error' });
    }

    const tracks = (spotifyData.tracks?.items || []).map(item => ({
      id: item.id,
      title: item.name,
      artist: item.artists.map(a => a.name).join(', '),
      coverUrl: item.album?.images[0]?.url || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=100',
      previewUrl: item.preview_url,
      uri: item.uri
    }));

    return res.status(200).json({ tracks });

  } catch (error) {
    return res.status(500).json({ error: 'Internal Server Error', details: error.message });
  }
}
