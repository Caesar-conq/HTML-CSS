const readMore = document.querySelector(".read-more");
const cardBody = document.querySelector(".card-body");

readMore.addEventListener("click", () => {
  let expanded = cardBody.classList.toggle("expanded");
  if (expanded) {
    readMore.textContent = "Read Less";
  } else {
    readMore.textContent = "Read More";
  }
});
