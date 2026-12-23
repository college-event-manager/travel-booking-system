// App install + offline support
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");

const installBtn = document.getElementById("installBtn");
let installEvent = null;
window.addEventListener("beforeinstallprompt", e => {
  e.preventDefault();
  installEvent = e;
  installBtn.hidden = false;
});
installBtn.addEventListener("click", async () => {
  installEvent.prompt();
  await installEvent.userChoice;
  installBtn.hidden = true;
});
window.addEventListener("appinstalled", () => installBtn.hidden = true);

// About Us counters
document.querySelectorAll("[data-count]").forEach(el => {
  el.textContent = Number(el.dataset.count).toLocaleString("en-IN") + el.dataset.suffix;
});
