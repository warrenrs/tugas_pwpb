// Pencarian Agent dan tombol untuk menggunakan preset di kalkulator.
document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.getElementById("agentSearch");
  const cards = document.querySelectorAll(".agent-card");
  const count = document.getElementById("agentCount");

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      const keyword = searchInput.value.toLowerCase().trim();
      let visible = 0;

      cards.forEach(function (card) {
        const name = card.dataset.name.toLowerCase();
        const isMatch = name.includes(keyword);
        card.classList.toggle("hidden", !isMatch);
        if (isMatch) visible++;
      });

      count.textContent = String(visible).padStart(2, "0");
    });
  }

  document.querySelectorAll(".use-agent").forEach(function (button) {
    button.addEventListener("click", function () {
      const params = new URLSearchParams({
        agent: button.dataset.agent,
        atk: button.dataset.atk,
        cr: button.dataset.cr,
        cd: button.dataset.cd,
        multiplier: button.dataset.multiplier,
        bonus: button.dataset.bonus
      });

      // Kirim preset ke halaman kalkulator melalui URL.
      window.location.href = "calculator.html?" + params.toString();
    });
  });
});
