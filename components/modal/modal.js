export function createModal({
  title = "Modal Title",
  content = "This is a modal.",
}) {
  const overlay = document.createElement("div");
  overlay.classList.add("ui-modal-overlay");

  const modal = document.createElement("div");
  modal.classList.add("ui-modal");

  const h3 = document.createElement("h3");
  h3.textContent = title;

  const p = document.createElement("p");
  p.textContent = content;

  const closeBtn = document.createElement("button");
  closeBtn.textContent = "Close";
  closeBtn.classList.add("close-btn");

  closeBtn.addEventListener("click", () => {
    overlay.style.display = "none";
  });

  modal.appendChild(h3);
  modal.appendChild(p);
  modal.appendChild(closeBtn);
  overlay.appendChild(modal);

  document.body.appendChild(overlay);
  overlay.style.display = "flex";

  return overlay;
}
