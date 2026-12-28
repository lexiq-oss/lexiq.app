const status = document.getElementById("copied");
for (const button of document.querySelectorAll("[data-copy]")) {
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      status.textContent = `Copied ${button.dataset.copy}.`;
    } catch {
      status.textContent = `Copying is blocked here. The color is ${button.dataset.copy}.`;
    }
  });
}
