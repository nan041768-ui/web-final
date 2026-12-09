
# 사이트 이름
사이트 이름: Movie Board
<!-- TODO README: 맨 위 제목(사이트 이름), 아래 목록과 표를 내 사이트에 맞게 채우기 -->
- 한 줄 소개 : 영화 보드와 박스오피스 순위 소개 사이트
- 만든 사람 : 민윤희(nan041768-ui)
- 사이트 주소 : https://nan041768-ui.github.io/web-final/
- 저장소 주소 : https://github.com/nan041768-ui/web-final
- Velog 글 : https://velog.io/@내아이디/...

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
| TMDB | | | TMDB_KEY | 보드, 상세, 박스오피스(포스터) |
| KOBIS | 영화진흥위원회 | | KOBIS_KEY | 박스오피스 |
| PIXABAY | Pixabay | https://pixabay.com/api/?key=${PIXABAY_KEY}&q=${encodeURIComponent(query)}&image_type=photo&lang=ko&per_page=18 |  PIXABAY_KEY| 내 플러스원 페이지 |

## 기능 확인표
| 기능 | 상태(완성, 일부, 없음) | 시연 방법 |
|---|---|---|
| 1 TMDB 실시간 목록 | 완성 | 웹페이지 접속 |
| 2 요청을 바꾸는 검색 | 완성 | 요청 별 정렬 변화 확인, 검색 기능 이상 여부 확인 |
| 3 정렬 2가지 | 완성 | 웹페이지 접속 후 확인 |
| 4 상세 두 번째 호출(목록에 없던 정보 2개) | 완성 | 장르, 상영시간 정보 표시 확인 |
| 5 찜과 찜 모두 지우기 | 완성 | 직접 찜/모두 지우기 기능 시험 |
| 6 KOBIS 박스오피스 + TMDB 영화 포스터 매칭 | 완성 | 접속 후 확인 |
| 플러스원 페이지(키가 필요한 API) | 완성 | 제작 및  접속 확인 |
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

### 받은 PR(인바운드: 내 사이트 메뉴에 단 동료 페이지)

| 보낸 사람 아이디 | 페이지 이름 | PR 링크 |
|---|---|---|
| nazign | 날씨네(Nal-cine) | https://github.com/nan041768-ui/web-final/pull/1 |
| ktw6678 | 스파이더맨 시네마 보드 | https://github.com/nan041768-ui/web-final/pull/5 |
| imzero281 | 옷씨 | https://github.com/nan041768-ui/web-final/pull/4 |
| 030-4aud | SNS 인증 | https://github.com/nan041768-ui/web-final/pull/3 |


## 첫 사용자 의견과 고친 것
- 받은 의견 3줄 :
- 고친 것 1개 :

## 생성형 AI 사용 내역 (없으면 "없음")

(- 기록:  질문 답변 요약해서 작성서)
- 날짜, 질문 요지, 답변 요약, 채택 여부, 관련 파일 :
