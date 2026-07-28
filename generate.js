export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'GEMINI_API_KEY environment variable is missing.' });
  }

  const { playlist } = req.body;

  if (!playlist || playlist.length === 0) {
    return res.status(400).json({ error: 'Playlist is empty' });
  }

  const now = new Date();
  const dayOfWeek = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'][now.getDay()];

  const systemInstruction = `
    너는 사용자의 상쾌한 아침 기상을 돕는 음악 DJ야.
    제공된 YouTube 플레이리스트 곡 목록 중에서 오늘 요일(${dayOfWeek}) 아침 기상 알람으로 가장 적합한 곡 1개를 선정해줘.
    반드시 아래 JSON 형식으로만 응답해줘.
    {
      "selectedSongId": "선택한 곡의 id"
    }
  `;

  const userPrompt = `
    플레이리스트 곡 목록:
    ${JSON.stringify(playlist.map(p => ({ id: p.id, title: p.title, artist: p.artist })))}
  `;

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          { role: 'user', parts: [{ text: systemInstruction }, { text: userPrompt }] }
        ],
        generationConfig: { responseMimeType: "application/json" }
      })
    });

    const data = await response.json();
    if (!response.ok) return res.status(response.status).json({ error: data.error?.message || 'Gemini API Error' });

    const jsonText = data.candidates[0].content.parts[0].text;
    const result = JSON.parse(jsonText);

    return res.status(200).json(result);

  } catch (error) {
    return res.status(500).json({ error: 'Internal Server Error', details: error.message });
  }
}
