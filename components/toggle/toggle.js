export function initToggle() {
  const toggleInput = document.getElementById("toggle-input");
  if (!toggleInput) return;

  toggleInput.addEventListener("change", () => {
    console.log("Toggle switched:", toggleInput.checked);
  });
}

// Initialize automatically if running playground
document.addEventListener("DOMContentLoaded", () => initToggle());
