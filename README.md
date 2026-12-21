
# 사이트 이름
사이트 이름: Movie Board
- 한 줄 소개 : 영화 보드와 박스오피스 순위 소개 사이트
- 만든 사람 : 민윤희(nan041768-ui)
- 사이트 주소 : https://nan041768-ui.github.io/web-final/
- 저장소 주소 : https://github.com/nan041768-ui/web-final
- Velog 글 : https://velog.io/@alsyhyhmm/261214Mon-web-final-발표

- 키 관리 : 키는 keys.js에 적어 저장소에 함께 올립니다(공개). 브라우저가 부르는 키는 어떻게 해도 배포 사이트에서 보이므로 무료 교육용 키만 씁니다.

## 페이지
| 페이지 | 파일 | 보여 주는 것 |
|---|---|---|
| 보드 | index.html, board.js, board.css | 영화보드 |
| 박스오피스 | boxoffice.html, boxoffice.js, boxoffice.css | 어제까지 집계된 박스오피스 순위 |
| 상세 | detail.html, detail.js, detail.css | 포스터 클릴 시 나오는 상세 페이지 |
| 플러스원 | pages/nan041768-ui/ | 과몰입보드 |

## 사용 API
| API | 제공기관 | 대표 요청 주소(키 자리는 KEY) | 키 이름 | 쓰는 페이지 |
|---|---|---|---|---|
| TMDB | The Movie Data Base | https://api.themoviedb.org/3/search/movie?api_key=KEY&language=ko-KR&query=%EC%98%81%ED%99%94 | TMDB_KEY | 보드, 상세, 박스오피스(포스터) |
| KOBIS | 영화진흥위원회 | https://www.kobis.or.kr/kobisopenapi/webservice/rest/boxoffice/searchDailyBoxOfficeList.json?key=KEY&targetDt=YYYYMMDD | KOBIS_KEY | 박스오피스 순위, 등락 폭|
| PIXABAY | Pixabay | https://pixabay.com/api/?key=${PIXABAY_KEY}&q=${encodeURIComponent(query)}&image_type=photo&lang=ko&per_page=18 |  PIXABAY_KEY | 내 플러스원 페이지 이미지, 검색 결과 이미지 |

## 기능 확인표
| 기능 | 상태(완성, 일부, 없음) | 시연 방법 |
|---|---|---|
| 1. TMDB 실시간 목록 | 완성 | 웹페이지 접속 |
| 2. 요청을 바꾸는 검색 | 완성 | 요청 별 정렬 변화 확인, 검색 기능 이상 여부 확인 |
| 3. 정렬 2가지 | 완성 | 웹페이지 접속 후 확인 |
| 4. 상세 두 번째 호출(목록에 없던 정보 2개) | 완성 | 장르, 상영시간 정보 표시 확인 |
| 5. 찜과 찜 모두 지우기 | 완성 | 직접 찜/모두 지우기 기능 시험 |
| 6. KOBIS 박스오피스 + TMDB 영화 포스터 매칭 | 완성 | 접속 후 확인 |
| 7. 플러스원 페이지(키가 필요한 API) | 완성 | 접속 확인 |
| 도전 과제(했다면 이름) | | |

## 주고받은 페이지
### 보낸 PR(아웃바운드: 내 플러스원을 받아 간 사람)

| 받아 간 사람 아이디 | PR 링크 |
|---|---|
| sso1126 | https://github.com/sso1126/web-final/pulls |
| nazign | https://github.com/nazign/web-final/pulls |
| hwakiki | https://github.com/hwakiki/web-final/pulls |
| kimkisongasd7-droid | https://github.com/kimkisongasd7-droid/web-final/pulls |
| imzero281 | https://github.com/imzero281/web-final/pulls?q=is%3Apr+state%3Aclosed |
| binbin-ai | https://github.com/binbin-ai/web-final/pull/4 |
| iyun31013-crypto | https://github.com/iyun31013-crypto/web-final/pull/10 |

### 받은 PR(인바운드: 내 사이트 메뉴에 단 동료 페이지)

| 보낸 사람 아이디 | 페이지 이름 | PR 링크 |
|---|---|---|
| nazign | 날씨네(Nal-cine) | https://github.com/nan041768-ui/web-final/pull/1 |
| ktw6678 | 스파이더맨 시네마 보드 | https://github.com/nan041768-ui/web-final/pull/5 |
| imzero281 | 옷씨 | https://github.com/nan041768-ui/web-final/pull/4 |
| 030-4aud | SNS 인증 | https://github.com/nan041768-ui/web-final/pull/3 |
| binbin-ai | 개봉일에 어떤 사건이? | https://github.com/nan041768-ui/web-final/pull/8 |
| iyun31013-crypto | BOX:Best | https://github.com/nan041768-ui/web-final/pull/9 |

## 사용자 의견과 고친 것
- **받은 의견 (피드백과 후기)**
  1. 이미지에 간단한 메모나 해당 키워드를 함께 저장할 수 있는 기능 추가
  2. 과몰입 보드에서 다운받은 보드를 영화를 선택해 한 곳에 모아두어 남겨두는 기능 추가
  3. 영화를 감상한 후 느꼈던 감정이나 분위기를 키워드로 표현하고, 이를 이미지로 찾아볼 수 있도록 구성한 아이디어가 인상적이었습니다.
- **고친 것 1개**
  - 찜 해둔 이미지를 저장할 수 있는 `찜 저장소`를 새롭게 추가함.

## 생성형 AI 사용 내역
- ### 1. 영화 보드 정렬 오류 수정 (`sortBy` 함수 추가)
  - **날짜:** 2026-12
  - **질문 요지:** `board.js`의 `getView()`에서 정렬이 동작하지 않는 원인 파악 & 해결
  - **답변 요약:** `sortBy` 함수가 정의되어 있지 않아서 오류가 발생한 것임. `slice().sort()`로 원본 배열을 유지하면서 기준 키별 오름차순·내림차순 정렬을 하는 `sortBy` 함수 코드 제안
  - **채택 여부:** 채택
  - **관련 파일:** `board.js`

- ### 2. 내 플러스원 페이지 공용 레이아웃 & `common.js` 연동
  - **날짜:** 2026-12-09
  - **질문 요지:** 처음에는 자체적으로 헤더/푸터와 단독 변수로 작성한 플러스원 페이지를 사이트 공용 규격(`common.js`, `common.css`)에 맞게 수정하고자 방법을 질문
  - **답변 요약:** `keys.js`를 `KEYS` 객체 형식으로 변경하고, `index.html`에 공용 헤더·푸터(`#site-header`, `#site-footer`)와 공용 스크립트를 연결하고, `app.js`에서 `getKey()`, `fetchJSON()`, `setState()`, `escapeHTML()`을 사용하도록 하라.
  - **채택 여부:** 채택
  - **관련 파일:** `pages/nan041768-ui/keys.js`, `pages/nan041768-ui/index.html`, `pages/nan041768-ui/app.js`

- ### 3. 공용 CSS 연동 이후 플러스원 페이지 레이아웃 깨진 것들 복구
  - **날짜:** 2026-12-09
  - **질문 요지:** `common.css` 연동 이후에 내 플러스원 페이지 검색 영역, 카드 그리드 스타일 깨진 문제 해결
  - **답변 요약:** 공용 헤더/푸터와 충돌하는 전역 선택자(`*`, `body`, `main`)를 제거하고 `.container` 기준으로 검색 폼, 추천 태그, 상태 바, 4열 카드 그리드 CSS 다시 정리
  - **채택 여부:** 채택
  - **관련 파일:** `pages/nan041768-ui/style.css`

- ### 4. HTML 마크업 오류 수정 & `board.js`·`boxoffice.js` 동작 점검 (전체적인 점검 & 오류 질문)
  - **날짜:** 2026-12-09
  - **질문 요지:** `about.html`·`index.html` 오류 수정, `board.js`·`boxoffice.js` 예외 처리 점검과 박스오피스 출력이 안 되는 문제 해결
  - **답변 요약:** `about.html`에서 깨진 Pixabay 링크, 닫히지 않은 `<li>` 태그, 플러스원 `localStorage` 고지 누락 수정, `index.html` 초기 텍스트 정리, `boxoffice.js`에서 `findPoster()` 예외 처리 보강, 문법 오류로 인해 박스오피스가 출력되지 않는 문제 해결
  - **채택 여부:** 채택
  - **관련 파일:** `about.html`, `index.html`, `board.js`, `boxoffice.js`

- ### 5. 내 플러스원 - 찜 해둔 이미지를 저장해둘 수 있는 기능 추가하는 방법 
  - **날짜:** 2026-12-20 ~ 2026-12-21
  - **질문 요지:** 찜 해둔 이미지들을 모아볼 수 있는 `저장소`를 만드는 기능을 추가하기 위한 질문 (동료 comment 수정사항 반영)
  - **답변 요약**
    **1. index.html:** button 추가 ("찜 저장소 보기")

    **2. app.js** 데이터 저장 방식 & 화면 전환 기능
      - **저장 방식 & 상태변수 변경하기**
        - likedIds -> likedItems 로 변경
        (= 이미지 고유 번호만 저장 -> 이미지 번호, 원본 링크, 작성자를 한 묶음으로 저장)
      - **let isShowingLikes = false; 추가**
        - 현재 화면이 `검색결과`인가, `찜 저장소`인가 기억해 두는 변수 
        - flase = 검색화면, true = 찜 저장소 화면

      < 새로 추가한 함수들... >
      - **updateToggleButton() 함수 새로 추가**
        - 현재 스위치(isShowingLikes) 상태에 따라 버튼 글자/색 자동 변경됨
        - ("찜 저장소 보기" 클릭 -> "검색 결과로 돌아가기"로 변경됨)
      - **toggleLikesBtn.addEvevtListener("click", ...) 새로 추가**
        - "찜 저장소 보기" 버튼 클릭 시 실행됨
          - (1) 스위치 상태 반대로 뒤집는다( false <-> true )
          - (2) renderCards() 함수 다시 호출
          - (3) 화면에 "찜한 사진 목록"(likedItems) / 방금 검색한 사진 목록(currentImages) 갈아 끼운다.
      
      < 기존 함수에서 수정한 기능들... > <br>
      **1. toggleLide(item, cardElement) 찜 저장/해제**<br>
        - 이미지 번호만 저장/해제 방식 -> item 묶음 전체 저장/해제되도록<br>
      **2. renderCards (images, keyword) 카드 그리기**<br>
        - 찜한 사진인지 확인하는 경우: likedItems에서 찾도록 수정<br>
        - 찜 저장소에서 보여줄 이미지가 0장 = 문구 표시 ("찜한 이미지가 아직 없습니다.")<br>
      **3. fetchImages(keyword) 사진 검색**<br>
        - 찜 저장소 화면에서 검색어 입력/추천 태그 클릭하면 `false`로 됨 -> 해당 화면으로 전환<br>
      **4. updateCount() 상단 개수 표시**
        - 상황에 따라 전환 <br>
        - `찜 저장소 화면` 상단 = "찜 저장소 n장"<br>
        - `검색 화면` = "이미지 n장, 전체 찜 n장"<br>
      **5. clearLikesBtn 클릭 동작 설정 (찜 모두 지우기)**<br>
        - likedItems를 빈 목록으로 비움<br>
        - 찜 저장소 화면 보고있는 중인 경우: 빈 화면으로 새로고침 되도록 보완
  - 채택 여부: 채택
  - 관련 파일: `pages/nan041768-ui/index.html`, `pages/nan041768-ui/app.js`, `pages/nan041768-ui/style.css`

