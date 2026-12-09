const KEYS = {
   PIXABAY_KEY: "30949177-ffa48d3f756cc53b789b33e2b"
};

// 1. pages/nan041768-ui/keys.js
// common.js의 getKey()와 keysState()는 전역 KEYS 객체를 찾습니다. 단독 변수(PIXABAY_KEY)를 KEYS 객체 안으로 옮겨야 경고 배너가 뜨지 않습니다.
