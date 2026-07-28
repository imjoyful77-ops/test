# YouTube Data API & Gemini AI 기반 음악 알람 웹앱

## 📌 주요 특징
1. **YouTube Data API (100% 무료)**:
   - 검색창에서 YouTube 동영상/음원을 자유롭게 검색 및 플레이리스트 구축.
2. **YouTube IFrame Player API**:
   - 알람 시간에 추가된 유튜브 비디오를 화면 뒤에서 자동으로 스트리밍 재생.
3. **요일별 반복 설정 및 수정/삭제**:
   - 알람 모달에서 시간, 이름, 요일(일~토) 개별 설정 지원.
4. **Gemini AI 스마트 선곡**:
   - 그날의 요일에 맞춰 Gemini가 플레이리스트에서 최적의 알람 음악 선택.

## 🚀 Vercel 배포 시 환경 변수 설정
Vercel 프로젝트의 **Settings > Environment Variables**에 다음 두 값을 등록하세요.

- `GEMINI_API_KEY`: Google Gemini API 키
- `YOUTUBE_API_KEY`: Google Cloud Console에서 발급받은 YouTube Data API v3 키
