export function createCard({
  title = "Card Title",
  content = "This is a card.",
  onClick,
}) {
  const card = document.createElement("div");
  card.classList.add("ui-card");

  const h3 = document.createElement("h3");
  h3.textContent = title;
  const p = document.createElement("p");
  p.textContent = content;

  card.appendChild(h3);
  card.appendChild(p);

  if (onClick) card.addEventListener("click", onClick);

  return card;
}
