// Simple DOM utilities
export function q(selector, parent = document) {
  return parent.querySelector(selector);
}

export function qAll(selector, parent = document) {
  return Array.from(parent.querySelectorAll(selector));
}

export function createEl(tag, { classes = [], attrs = {}, text = "" } = {}) {
  const el = document.createElement(tag);
  classes.forEach((c) => el.classList.add(c));
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
  if (text) el.textContent = text;
  return el;
}
