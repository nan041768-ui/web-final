/* 페이지: 박스오피스(boxoffice.html)   만든 사람: 민윤희(nan041768-ui )
  - 맡은 기능: 필수 6 KOBIS 박스오피스 + TMDB 영화 포스터 매칭
  - 수업 밖 문법: 없음(있으면 그 줄 위에 // 출처: 주석)
  - 생성형 AI 사용 기록: 없음 / _있으면 README.md의 생성형 AI 사용 내역에_ 
*/
// boxoffice.js : KOBIS 에서 '어제의 박스오피스' 불러오기 
// (board.js 기본형이랑 같은 짜임)


async function loadBoxOffice() {
  const list = document.getElementById("boxoffice");
  setState(list, "loading", "어제 박스오피스를 불러오는 중입니다.");
  try {
    const data = await fetchJSON(kobisUrl("boxoffice/searchDailyBoxOfficeList", { targetDt: yesterday() }));
    setState(list, "done", "");
    renderBoxOffice(data.boxOfficeResult.dailyBoxOfficeList);   // KOBIS 응답 경로
  } 
  catch (err) {
    setState(list, "error", "박스오피스를 불러오지 못했습니다(" + err.message + ")");
  }
}
loadBoxOffice();



// renderBoxOffice : KOBIS 박스오피스 배열 ⇒ 순위 목록 그려줌(반환값 없음)
// KOBIS = 숫자도 문자로 돌려줌("152340"). 
// 계산하거나 쉼표를 넣을 때는 Number()로 변경

function renderBoxOffice(movies) {
  const list = document.getElementById("boxoffice");
  let html = "";
  for (const m of movies) {
    html += `
      <li class="bo-item">
        <span class="bo-rank">${escapeHTML(m.rank)}</span>
        <div class="bo-poster"><div class="poster-fallback">${escapeHTML(m.movieNm[0])}</div></div>
        <div class="bo-info">
          <h2>${escapeHTML(m.movieNm)}</h2>
          <p>개봉 ${escapeHTML(m.openDt.trim() || "정보 없음")}</p>
          <p>누적 관객 ${formatNumber(m.audiAcc)}명(어제 ${formatNumber(m.audiCnt)}명)</p>
          <p class="bo-change">순위 변동 ${changeText(m)}</p>
        </div>
      </li>`;
  }
  list.innerHTML = html;
  if (movies.length === 0) {
    setState(list, "empty", "어제 박스오피스 자료가 없습니다.");
  }
  matchPosters(movies);      // 필수6. 영화마다 TMSB 영화 포스터 매칭
}

// formatNumber : 숫자(글자도 됨) ⇒ 천 단위 쉼표 글자(#2, #3과 같음)
function formatNumber(n) {
  return Number(n).toLocaleString("ko-KR");
}

// changeText : 박스오피스 영화 한 편 ⇒ 순위 변동 글자(새로 들어옴 NEW, 올라감 ▲, 내려감 ▼, 그대로 -)
function changeText(m) {
  if (m.rankOldAndNew === "NEW") {
    return "NEW";
  }
  const n = Number(m.rankInten);     // 어제보다 몇 계단 올랐나("2" 올라감, "-1" 내려감, "0" 그대로)
  if (n > 0) {
    return "▲ " + n;
  }
  if (n < 0) {
    return "▼ " + (-n);
  }
  return "-";
}

async function findPoster(m){
  try{
    // 1. 찾기: 영화명으로 TMDB 검색
    const data = await fetchJSON(tmdbUrl("search/movie", {query: m.movieNm}));

    //2. 고르기, 3. 확인: 결과를 앞에서부터 보며 개봉 연도가 같은 영화를 고름
    for(const r of data.results){
      const date = r.release_date || "";
      if(date.slice(0,4) === m.openDt.slice(0,4)) {
        return r.poster_path || null;
      }
    }
    return null;
  }
  catch(err){
    return null;
  }
}


// matchPosters : 박스오피스 배열 -> 영화마다 포스터를 찾아 표지 칸에 넣음
  // ( 반환값 없음 )

// <boxes[i]> i번째 영화의 표지 칸
  // renderBoxOffice가 movies 순서대로 그렸기 때문
async function matchPosters(movies){
  const boxes = document.querySelectorAll(".bo-poster");  // 표지칸 movies와 같은 순서
  let i = 0;

  for(const m of movies){
    const path = await findPoster(m);   // 한 편씩 기다림(요청 10번)

    if(path !== null){                  // 4. 넣기: 못 찾으면 대체 표지 그대로
      boxes[i].innerHTML = `<img class="poster" src="${posterUrl(path, "w342")}" alt="${escapeHTML(m.movieNm)} 포스터">`;
    }
    i++;
  }
}