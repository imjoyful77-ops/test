# Spotify & Gemini AI 기반 음악 알람 웹앱

## 📌 주요 기능
1. **요일별 알람 및 수정/삭제 기능**:
   - 알람 생성/수정 모달에서 시간, 이름, 요일(일~토) 개별 선택 가능
   - 설정된 알람 카드 수정/삭제 기능

2. **Spotify API 연동 음악 플레이리스트**:
   - 곡/아티스트 검색 ➔ 검색 결과에서 곡 추가 ➔ 플레이리스트 구성
   - Spotify API를 통한 앨범 커버, 아티스트 정보, 음악 미리듣기/재생 데이터 연동

3. **Gemini AI 기반 오늘 알람곡 자동 선택**:
   - 알람 울릴 때 저장된 플레이리스트의 곡 중 AI가 오늘 요일에 가장 잘 어울리는 곡을 자동 선곡 후 재생

## 🚀 Vercel 배포 시 환경 변수 설정
Vercel 프로젝트의 **Settings > Environment Variables**에 아래 변수를 추가하세요.

- `GEMINI_API_KEY`: Google Gemini API 키
- `SPOTIFY_CLIENT_ID`: Spotify Developer Dashboard에서 발급받은 Client ID
- `SPOTIFY_CLIENT_SECRET`: Spotify Developer Dashboard에서 발급받은 Client Secret
