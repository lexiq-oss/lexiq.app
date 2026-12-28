const status = document.getElementById("copied");
for (const button of document.querySelectorAll("[data-copy]")) {
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      status.textContent = `Copied ${button.dataset.copy}.`;
      button.classList.add("done");
      setTimeout(() => button.classList.remove("done"), 1600);
    } catch {
      status.textContent = `Copying is blocked here. The color is ${button.dataset.copy}.`;
    }
  });
}
