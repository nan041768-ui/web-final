// 1. HTML 요소 가져오기
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const tagList = document.getElementById("tagList");
const countText = document.getElementById("countText");
const clearLikesBtn = document.getElementById("clearLikesBtn");
const cardGrid = document.getElementById("cardGrid");

// 2. 상태 관리 (현재 화면의 이미지 목록 & 찜한 이미지 ID 저장)
let currentImages = [];
let likedIds = JSON.parse(localStorage.getItem("plusone_likes")) || [];

// 3. Pixabay API로 이미지 불러오기 (common.js의 getKey, fetchJSON, setState 사용)
async function fetchImages(keyword) {
   const query = keyword.trim();
   if (!query) return;

   const apiKey = getKey("PIXABAY_KEY");
   if (!apiKey) {
      cardGrid.innerHTML = "";
      setState(cardGrid, "error", "keys.js에 PIXABAY_KEY가 없습니다.");
      return;
   }

   cardGrid.innerHTML = "";
   setState(cardGrid, "loading", "이미지를 불러오는 중입니다.");

   const url = `https://pixabay.com/api/?key=${encodeURIComponent(apiKey)}&q=${encodeURIComponent(query)}&image_type=photo&lang=ko&per_page=18`;

   try {
      const data = await fetchJSON(url);
      setState(cardGrid, "done", "");
      currentImages = data.hits || [];
      renderCards(currentImages, query);
   } catch (error) {
      console.error("에러 발생:", error);
      currentImages = [];
      updateCount();
      setState(cardGrid, "error", "이미지를 불러오지 못했습니다(" + error.message + ")");
   }
}

// 4. 불러온 이미지를 카드로 화면에 그리기
function renderCards(images, keyword) {
   cardGrid.innerHTML = "";

   if (images.length === 0) {
      setState(cardGrid, "empty", `"${keyword}"에 대한 검색 결과가 없습니다.`);
      updateCount();
      return;
   }

   images.forEach((item) => {
      const isLiked = likedIds.includes(item.id);
      const firstTag = item.tags ? item.tags.split(",")[0].trim() : keyword;

      const card = document.createElement("article");
      card.className = isLiked ? "card liked" : "card";

      card.innerHTML = `
      <div class="card-thumb">
         <img src="${escapeHTML(item.webformatURL)}" alt="${escapeHTML(firstTag)} 이미지" />
         <a href="${escapeHTML(item.pageURL)}" class="origin-badge" target="_blank" rel="noopener noreferrer">원본보기</a>
      </div>
      <div class="card-body">
         <h2 class="card-keyword">${escapeHTML(firstTag)}</h2>
         <p class="card-date">by ${escapeHTML(item.user)}</p>
         <button type="button" class="like-btn" data-id="${item.id}">♥</button>
      </div>
      `;

      const likeBtn = card.querySelector(".like-btn");
      likeBtn.addEventListener("click", () => {
         toggleLike(item.id, card);
      });

      cardGrid.appendChild(card);
   });

   updateCount();
}

// 5. 찜하기 / 찜 해제 (localStorage에 저장)
function toggleLike(id, cardElement) {
   if (likedIds.includes(id)) {
      likedIds = likedIds.filter((likedId) => likedId !== id);
      cardElement.classList.remove("liked");
   } else {
      likedIds.push(id);
      cardElement.classList.add("liked");
   }

   localStorage.setItem("plusone_likes", JSON.stringify(likedIds));
   updateCount();
}

// 6. 상단 개수 텍스트 업데이트 (이미지 N장, 찜 M장)
function updateCount() {
   const currentLikedCount = currentImages.filter((item) =>
      likedIds.includes(item.id)
   ).length;
   countText.textContent = `이미지 ${currentImages.length}장, 찜 ${currentLikedCount}장`;
}

// 7. 검색 폼 제출
searchForm.addEventListener("submit", (e) => {
   e.preventDefault();
   fetchImages(searchInput.value);
});

// 8. 추천 태그 (#밤하늘, #우주, #네온) 클릭
tagList.addEventListener("click", (e) => {
   if (!e.target.classList.contains("tag-btn")) return;

   const keyword = e.target.textContent.replace("#", "").trim();
   searchInput.value = keyword;
   fetchImages(keyword);
});

// 9. '찜 모두 지우기' 버튼
clearLikesBtn.addEventListener("click", () => {
   likedIds = [];
   localStorage.removeItem("plusone_likes");

   document.querySelectorAll(".card.liked").forEach((card) => {
      card.classList.remove("liked");
   });
   updateCount();
});

// 10. 페이지 처음 열릴 때 기본 키워드로 실행
fetchImages("밤하늘");