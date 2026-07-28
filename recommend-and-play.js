export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const geminiKey = process.env.GEMINI_API_KEY;
  const youtubeKey = process.env.YOUTUBE_API_KEY;

  if (!geminiKey || !youtubeKey) {
    return res.status(500).json({ error: 'Required environment variables (GEMINI_API_KEY or YOUTUBE_API_KEY) are missing.' });
  }

  const { playlist } = req.body;
  const now = new Date();
  const dayOfWeek = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'][now.getDay()];

  const systemInstruction = `
    너는 최고 수준의 AI 음악 큐레이터야.
    사용자가 등록한 플레이리스트를 분석해서 음악 취향(장르, 분위기, 선호 아티스트 스타일)을 파악해줘.
    중요한 조건: **절대로 아래 플레이리스트 목록에 이미 존재하는 곡을 추천하면 안 돼!**
    목록에 없는 완전히 새로운 곡 중, 사용자의 취향에 딱 맞고 오늘 요일(${dayOfWeek}) 아침 상쾌한 기상 음악으로 최고인 곡 1개를 새로 추천해줘.
    
    반드시 아래 JSON 형식으로만 응답해줘.
    {
      "searchQuery": "유튜브에서 검색할 '곡제목 아티스트명'",
      "reason": "사용자 취향과 오늘 요일을 고려하여 이 새로운 곡을 추천한 이유 (한 문장)"
    }
  `;

  const userPrompt = `
    사용자의 선호 플레이리스트 (취향 분석용):
    ${playlist && playlist.length > 0 ? JSON.stringify(playlist.map(p => ({ title: p.title, artist: p.artist }))) : '취향 데이터 없음 (상쾌한 아침 기상곡 추천 필요)'}
  `;

  try {
    // Step 1: Gemini AI recommends a brand new song query based on taste analysis
    const geminiRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          { role: 'user', parts: [{ text: systemInstruction }, { text: userPrompt }] }
        ],
        generationConfig: { responseMimeType: "application/json" }
      })
    });

    const geminiData = await geminiRes.json();
    if (!geminiRes.ok) throw new Error(geminiData.error?.message || 'Gemini API Error');

    const aiResult = JSON.parse(geminiData.candidates[0].content.parts[0].text);

    // Step 2: Search YouTube Data API for the AI-recommended song
    const searchQuery = aiResult.searchQuery || '상쾌한 기상 음악';
    const ytUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&videoCategoryId=10&maxResults=1&q=${encodeURIComponent(searchQuery)}&key=${youtubeKey}`;
    
    const ytRes = await fetch(ytUrl);
    const ytData = await ytRes.json();

    if (!ytRes.ok || !ytData.items || ytData.items.length === 0) {
      throw new Error('YouTube search for recommended song failed');
    }

    const item = ytData.items[0];
    const recommendedVideo = {
      id: item.id.videoId,
      title: item.snippet.title,
      artist: item.snippet.channelTitle,
      coverUrl: item.snippet.thumbnails?.high?.url || item.snippet.thumbnails?.default?.url
    };

    return res.status(200).json({
      recommendedVideo,
      reason: aiResult.reason
    });

  } catch (error) {
    return res.status(500).json({ error: 'Internal Server Error', details: error.message });
  }
}
