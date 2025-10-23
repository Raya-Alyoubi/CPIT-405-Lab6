const likeBtn = document.getElementById("likeBtn");
const dislikeBtn = document.getElementById("dislikeBtn");
const likeCount = document.getElementById("likeCount");
const dislikeCount = document.getElementById("dislikeCount");
const commentInput = document.getElementById("commentInput");
const submitComment = document.getElementById("submitComment");
const clearAll = document.getElementById("clearAll");
const commentsList = document.getElementById("commentsList");
const container = document.querySelector(".container");

// Cookie helper functions
function setCookie(name, value, days) {
  const d = new Date();
  d.setTime(d.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = `${name}=${encodeURIComponent(value)};expires=${d.toUTCString()};path=/`;
}

function getCookie(name) {
  const cookieArr = document.cookie.split("; ");
  for (let cookie of cookieArr) {
    const [key, val] = cookie.split("=");
    if (key === name) return decodeURIComponent(val);
  }
  return "";
}

function deleteCookie(name) {
  document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;`;
}

// Load initial state from cookies
let likes = parseInt(getCookie("likes")) || 0;
let dislikes = parseInt(getCookie("dislikes")) || 0;
let userChoice = getCookie("userChoice");
let userCommented = getCookie("userCommented");
let comments = [];

try {
  comments = JSON.parse(getCookie("comments") || "[]");
} catch {
  comments = [];
}

likeCount.textContent = likes;
dislikeCount.textContent = dislikes;
comments.forEach(c => addCommentToUI(c));

if (userChoice) {
  likeBtn.disabled = true;
  dislikeBtn.disabled = true;
}
if (userCommented) {
  submitComment.disabled = true;
  commentInput.disabled = true;
}

// Add comment to UI
function addCommentToUI(comment) {
  const li = document.createElement("li");
  li.textContent = comment;
  commentsList.appendChild(li);
}

// Like functionality
likeBtn.addEventListener("click", () => {
  if (!userChoice) {
    likes++;
    setCookie("likes", likes, 7);
    setCookie("userChoice", "like", 7);
    likeCount.textContent = likes;
    likeBtn.disabled = true;
    dislikeBtn.disabled = true;
  }
});

// Dislike functionality
dislikeBtn.addEventListener("click", () => {
  if (!userChoice) {
    dislikes++;
    setCookie("dislikes", dislikes, 7);
    setCookie("userChoice", "dislike", 7);
    dislikeCount.textContent = dislikes;
    likeBtn.disabled = true;
    dislikeBtn.disabled = true;
  }
});

// Submit comment
submitComment.addEventListener("click", () => {
  const comment = commentInput.value.trim();
  if (comment && !userCommented) {
    comments.push(comment);
    setCookie("comments", JSON.stringify(comments), 7);
    setCookie("userCommented", "true", 7);
    addCommentToUI(comment);
    commentInput.value = "";
    submitComment.disabled = true;
    commentInput.disabled = true;
  }
});

// Clear all functionality
clearAll.addEventListener("click", () => {
  deleteCookie("likes");
  deleteCookie("dislikes");
  deleteCookie("userChoice");
  deleteCookie("userCommented");
  deleteCookie("comments");

  likes = 0;
  dislikes = 0;
  likeCount.textContent = "0";
  dislikeCount.textContent = "0";
  commentsList.innerHTML = "";
  likeBtn.disabled = false;
  dislikeBtn.disabled = false;
  submitComment.disabled = false;
  commentInput.disabled = false;
  commentInput.value = "";

  const msg = document.createElement("div");
  msg.className = "confirmation";
  msg.textContent = "All data cleared successfully!";
  container.appendChild(msg);
  setTimeout(() => msg.remove(), 3000);
});
