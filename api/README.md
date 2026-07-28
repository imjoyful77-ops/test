# AI 취향 추천 음악 알람 웹앱 (YouTube & Gemini)

## 📌 주요 특징
1. **AI 취향 분석 및 목록에 없는 신곡 추천**:
   - 플레이리스트는 사용자의 **음악 취향 데이터**로 활용됩니다.
   - 알람 시간이 되면 Gemini AI가 취향을 분석하여 **플레이리스트 목록에 없는 새로운 최적의 곡**을 자동 선곡하고, 추천 이유까지 화면에 표시합니다.
2. **YouTube 기반 재생**:
   - YouTube Data API로 추천곡을 검색하고, YouTube IFrame Player API로 자동 재생합니다.
3. **완벽한 알람 기능**:
   - 알람 수정/삭제 모달 및 요일별 반복 재생 지원.

## 🚀 Vercel 배포 시 환경 변수 설정
Vercel 대시보드의 **Settings > Environment Variables**에 추가:
- `GEMINI_API_KEY`: Google Gemini API 키
- `YOUTUBE_API_KEY`: Google Cloud Console의 YouTube Data API v3 키
