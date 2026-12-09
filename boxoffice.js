/* 페이지: 박스오피스(boxoffice.html)   만든 사람: 민윤희(nan041768-ui)
  - 맡은 기능: 필수 6 KOBIS 박스오피스 + TMDB 영화 포스터 매칭
  - 수업 밖 문법: 없음
  - 생성형 AI 사용 기록: 없음
*/

async function loadBoxOffice() {
  const list = document.getElementById("boxoffice");
  setState(list, "loading", "어제 박스오피스를 불러오는 중입니다.");
  try {
    const data = await fetchJSON(kobisUrl("boxoffice/searchDailyBoxOfficeList", { targetDt: yesterday() }));
    setState(list, "done", "");
    renderBoxOffice(data.boxOfficeResult.dailyBoxOfficeList);
  } catch (err) {
    setState(list, "error", "박스오피스를 불러오지 못했습니다(" + err.message + ")");
  }
}
loadBoxOffice();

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
  matchPosters(movies); // 필수 6. 영화마다 TMDB 영화 포스터 매칭
}

function formatNumber(n) {
  return Number(n).toLocaleString("ko-KR");
}

function changeText(m) {
  if (m.rankOldAndNew === "NEW") {
    return "NEW";
  }
  const n = Number(m.rankInten);
  if (n > 0) {
    return "▲ " + n;
  }
  if (n < 0) {
    return "▼ " + (-n);
  }
  return "-";
}

async function findPoster(m) {
  const openYear = (m.openDt || "").trim().slice(0, 4);
  if (openYear === "") {
    return null;
  }

  try {
    const data = await fetchJSON(tmdbUrl("search/movie", { query: m.movieNm }));
    for (const r of data.results) {
      const date = r.release_date || "";
      if (date.slice(0, 4) === openYear && r.poster_path) {
        return r.poster_path;
      }
    }
    return null;
  } catch (err) {
    return null;
  }
}

async function matchPosters(movies) {
  const boxes = document.querySelectorAll(".bo-poster");
  let i = 0;

  for (const m of movies) {
    const path = await findPoster(m);
    if (path !== null) {
      boxes[i].innerHTML = `<img class="poster" src="${posterUrl(path, "w342")}" alt="${escapeHTML(m.movieNm)} 포스터">`;
    }
    i++;
  }
}