export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'GEMINI_API_KEY environment variable is missing.' });
  }

  const { prompt, existingPlaylist } = req.body;

  const systemInstruction = `
    사용자의 요청(음악 취향/가수/장르)을 바탕으로 기상 알람으로 들으면 좋을 곡 1개를 추천해줘.
    반드시 JSON 형식으로만 응답해야 해.
    응답 형식:
    {
      "title": "곡 제목",
      "artist": "아티스트 이름",
      "coverUrl": "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=100"
    }
  `;

  const userPrompt = `
    사용자 입력: ${prompt}
    현재 플레이리스트: ${JSON.stringify(existingPlaylist || [])}
    이 취향에 어울리는 추천곡 1개를 지정된 JSON 형식으로 제공해줘.
  `;

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        contents: [
          {
            role: 'user',
            parts: [
              { text: systemInstruction },
              { text: userPrompt }
            ]
          }
        ],
        generationConfig: {
          responseMimeType: "application/json"
        }
      })
    });

    const data = await response.json();
    
    if (!response.ok) {
      return res.status(response.status).json({ error: data.error?.message || 'Gemini API Error' });
    }

    const jsonText = data.candidates[0].content.parts[0].text;
    const songData = JSON.parse(jsonText);

    return res.status(200).json(songData);

  } catch (error) {
    return res.status(500).json({ error: 'Internal Server Error', details: error.message });
  }
}
