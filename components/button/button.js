export function createButton({ text = "Button", onClick }) {
  const btn = document.createElement("button");
  btn.classList.add("ui-btn");
  btn.textContent = text;
  if (onClick) btn.addEventListener("click", onClick);
  return btn;
}
