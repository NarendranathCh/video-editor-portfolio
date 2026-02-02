const cards = document.querySelectorAll(".reel-card");
const modal = document.getElementById("videoModal");
const modalVideo = document.getElementById("modalVideo");

cards.forEach(card => {
  card.addEventListener("click", () => {
    const src = card.dataset.video;
    modalVideo.src = src;
    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
    modalVideo.play();
  });
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

function closeModal() {
  modalVideo.pause();
  modalVideo.src = "";
  modal.style.display = "none";
  document.body.style.overflow = "";
}
