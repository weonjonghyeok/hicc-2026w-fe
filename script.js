// 공통 토스트 알림 함수
const toast = document.getElementById("toast");
const toastIcon = document.getElementById("toastIcon");
const toastMessage = document.getElementById("toastMessage");
let toastTimer;

function showToast(message, iconPath) {
  toastMessage.textContent = message;
  toastIcon.src = iconPath;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2000);
}

// 1. 검색창 토글
const searchToggleBtn = document.getElementById("searchToggleBtn");
const searchPanel = document.getElementById("searchPanel");
const searchInput = document.getElementById("searchInput");

searchToggleBtn.addEventListener("click", () => {
  searchPanel.hidden = !searchPanel.hidden;
  if (!searchPanel.hidden) {
    searchInput.focus();
  }
});

// 2. 본문 글자 크기 조절
const articleBody = document.getElementById("articleBody");
const fontDecreaseBtn = document.getElementById("fontDecreaseBtn");
const fontIncreaseBtn = document.getElementById("fontIncreaseBtn");
let currentFontSize = 16;

fontDecreaseBtn.addEventListener("click", () => {
  if (currentFontSize > 13) {
    currentFontSize -= 1;
    articleBody.style.fontSize = `${currentFontSize}px`;
  }
});

fontIncreaseBtn.addEventListener("click", () => {
  if (currentFontSize < 22) {
    currentFontSize += 1;
    articleBody.style.fontSize = `${currentFontSize}px`;
  }
});

// 3. 스크랩 버튼 토글 (문구·스타일·알림)
const bookmarkBtn = document.getElementById("bookmarkBtn");
const bookmarkText = document.getElementById("bookmarkText");

bookmarkBtn.addEventListener("click", () => {
  const isSaved = bookmarkBtn.classList.toggle("active");
  bookmarkText.textContent = isSaved ? "스크랩됨" : "스크랩";
  showToast(
    isSaved ? "기사를 스크랩했습니다." : "스크랩을 해제했습니다.",
    "assets/icons/check.svg"
  );
});

// 4. 공유 버튼 피드백 (토스트 알림)
const shareBtn = document.getElementById("shareBtn");
shareBtn.addEventListener("click", () => {
  showToast("기사 링크가 복사되었습니다.", "assets/icons/link.svg");
});