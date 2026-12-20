**README.md**

# 과몰입보드
- 한 줄 소개 : 내가 본 영화의 분위기와 연상 되는 키워드를 입력하면 그 키워드와 관련된 이미지를 탐색해주는 웹페이지 
- 만든 사람 : nan041768-ui

## 쓰는 API
| API 이름 | 제공기관 | 대표 요청 주소(키 자리는 KEY) | 키 이름 | 발급처와 승인 시간 |
|---|---|---|---|---|
| PIXABAY API | Pixabay |  https://pixabay.com/api/?key=${PIXABAY_KEY}&q=${encodeURIComponent(query)}&image_type=photo&lang=ko&per_page=18 | PIXABAY_KEY | Pixabay 개발자 API (즉시 발급 가능) |

## 가져가는 법(받는 사람이 할 일)
1. 이 PR의 Files changed를 확인하고 리뷰 코멘트를 남긴 뒤 Merge합니다.
2. 내 config.js의 PAGES에 한 줄을 더합니다:<br>{ id: "만든사람아이디", name: "페이지 이름" },
3. 키는 이 폴더의 keys.js(만든 사람의 키)에 있어 따로 할 일이 없습니다.

## 출처 (API 제공기관: Pixabay)
- ### 이용 조건
   - **인증 및 비용:** 계정 로그인 후 API 키를 발급받아 사용하며 기본 무료로 제공됩니다.
   - **호출 제한:** API 키 기준 60초당 최대 100회 요청 한도가 안내되며, 트래픽 정책이나 운영 상황에 따라 추가 제한이 적용될 수 있습니다.
   - **출처 표기:** 일반 다운로드와 달리 API 검색 결과를 앱·웹에 노출할 때는 Pixabay에서 제공된 자료임을 표시하는 정책을 따르는 것이 안전합니다(예: Images provided by Pixabay).
   - **캐싱 및 핫링크:** API 응답 캐싱 정책을 따르고, 외부 URL을 영구적으로 직접 불러오는 핫링크 대신 필요한 리소스를 적절히 관리·저장하는 구조가 권장됩니다.
- ### 출처 표기 예시
   ```Images provided by Pixabay```