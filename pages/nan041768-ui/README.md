# 과몰입 보드 (내 플러스원)

- **만든 사람**: 민윤희 (`nan041768-ui`)
- **페이지 경로**: `pages/nan041768-ui/index.html`
- **한 줄 소개**: 인상 깊게 봤던 영화와 관련된 키워드를 검색해 그  분위기에 어울리는 이미지를 모아보고 찜할 수 있는 보드

---

## 주요 기능

1. **키워드 이미지 검색**: 검색창에 원하는 키워드를 입력하고 '검색'을 누르면 관련 사진 최대 18장을 불러옴
2. **추천 태그 빠른 검색**: `#밤하늘`, `#우주`, `#네온` 태그 버튼을 누르면 해당 키워드로 바로 검색 (페이지 첫 로드 시 기본 키워드 `밤하늘`로 자동 검색)
3. **원본 보기**: 각 카드 우측 상단의 `원본보기` 배지를 누르면 Pixabay의 원본 페이지가 새 탭에서 열림.
4. **이미지 찜 & 전체 삭제**: 카드 하단의 하트(`♥`) 버튼으로 이미지를 찜할 수 있고, `찜 모두 지우기` 버튼으로 저장된 찜 목록을 한 번에 초기화할 수 있음
5. **상태 표시**: 상단에 현재 검색된 이미지 수와 찜 개수를 표시하고, 로딩·빈 결과·오류 상태 안내

---

## 사용 API 및 출처

- **API**: Pixabay API (`https://pixabay.com/api/`)
- **라이선스 및 출처**: Pixabay에서 제공하는 무료 교육용 API 사용
- **키 관리**: `pages/nan041768-ui/keys.js`의 `KEYS.PIXABAY_KEY`에 저장하고, `common.js`의 `getKey("PIXABAY_KEY")`로 읽어 사용

---

## 데이터 저장

- **찜 목록**: 브라우저 `localStorage`의 `plusone_likes` 키에 찜한 이미지 ID 배열 저장
- **삭제 방법**: 페이지 상단 **'찜 모두 지우기'** 버튼을 누르면 즉시 삭제

---

## 파일 구성

- `index.html`: 페이지 구조 (`../../common.css`, `../../config.js`, `keys.js`, `../../common.js`, `app.js` 연동)
- `style.css`: 과몰입 보드 전용 스타일 및 반응형 4열/3열/2열 카드 그리드
- `app.js`: Pixabay API 호출(`fetchJSON`), 카드 렌더링(`escapeHTML`), 상태 표시(`setState`), 찜 저장 로직
- `keys.js`: `PIXABAY_KEY` 보관
- `README.md`: 페이지 설명 문서

---

## 생성형 AI 사용 내역

- `common.js` 공용 레이아웃(`#site-header`, `#site-footer`)과 공용 함수(`getKey`, `fetchJSON`, `setState`, `escapeHTML`) 연동 오류 점검
- `style.css`의 pages/nan041768-ui/와 web-final/ 충돌 정리
- `README.md` 초안 작성 도움