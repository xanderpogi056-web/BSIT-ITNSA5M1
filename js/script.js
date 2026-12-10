const demoBtn = document.getElementById("demo-btn");
const statusMessage = document.getElementById("status-message");

let clicks = 0;

if (demoBtn && statusMessage) {
  demoBtn.addEventListener("click", () => {
    clicks += 1;
    statusMessage.textContent = `JavaScript is active! Button clicked ${clicks} time${clicks === 1 ? "" : "s"}.`;
  });
}