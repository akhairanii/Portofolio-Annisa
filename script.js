document.addEventListener("DOMContentLoaded", () => {
  // Jam real-time
  function updateJam() {
    const now = new Date();
    const jam = now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    document.getElementById("jam").textContent = "⏰ " + jam;
  }
  setInterval(updateJam, 1000);
  updateJam();

 
  const tombol = document.createElement("button");
  tombol.innerText = "🌙 Dark Mode";
  tombol.style.cssText = `
    position: fixed; bottom: 20px; right: 20px;
    background: #ff6fa1; color: white; border: none;
    padding: 10px 15px; border-radius: 8px; cursor: pointer;
    font-weight: bold; box-shadow: 0 4px 8px rgba(0,0,0,0.2);
  `;
  document.body.appendChild(tombol);

  let dark = false;
  tombol.addEventListener("click", () => {
    dark = !dark;
    if (dark) {
      document.body.style.background = "linear-gradient(135deg, #2c2c2c, #1a1a1a)";
      document.body.style.color = "white";
      tombol.innerText = "☀️ Light Mode";
    } else {
      document.body.style.background = "linear-gradient(135deg, #f9f9f9, #ffe4f0)";
      document.body.style.color = "#333";
      tombol.innerText = "🌙 Dark Mode";
    }
  });
  
  const rows = document.querySelectorAll("table tr");
  rows.forEach((row, index) => {
    if (index === 0) return;
    row.addEventListener("click", () => {
      rows.forEach(r => r.style.backgroundColor = "");
      row.style.backgroundColor = "#ffb6c1";
    });
  });
});
