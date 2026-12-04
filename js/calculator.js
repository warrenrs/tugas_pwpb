// ZENLESS // DAMAGE LAB


document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("damageForm");
  if (!form) return;

  const fields = {
    agent: document.getElementById("agentName"),
    atk: document.getElementById("atk"),
    multiplier: document.getElementById("multiplier"),
    cr: document.getElementById("cr"),
    cd: document.getElementById("cd"),
    bonus: document.getElementById("bonus"),
    defense: document.getElementById("defense"),
    resistance: document.getElementById("resistance"),
    hits: document.getElementById("hits")
  };

  const output = {
    agent: document.getElementById("resultAgent"),
    normal: document.getElementById("normalDamage"),
    critical: document.getElementById("criticalDamage"),
    average: document.getElementById("averageDamage"),
    total: document.getElementById("totalDamage"),
    cr: document.getElementById("resultCR"),
    error: document.getElementById("formError")
  };

  function formatNumber(number) {
    return Math.round(number).toLocaleString("en-US");
  }

  function readNumber(input) {
    return Number(input.value);
  }

  function validate(data) {
    if (!Number.isFinite(data.atk) || data.atk <= 0 || data.atk > 100000) {
      return "ATK harus lebih dari 0 dan maksimal 100.000.";
    }
    if (data.multiplier < 0 || data.multiplier > 100000) {
      return "Skill Multiplier harus berada di antara 0 sampai 100.000%.";
    }
    if (data.cr < 0 || data.cr > 100) {
      return "Critical Rate harus berada di antara 0 sampai 100%.";
    }
    if (data.cd < 0 || data.cd > 1000) {
      return "Critical Damage harus berada di antara 0 sampai 1.000%.";
    }
    if (data.bonus < -100 || data.bonus > 1000) {
      return "DMG Bonus harus berada di antara -100 sampai 1.000%.";
    }
    if (data.defense < 0 || data.defense > 100) {
      return "Enemy DEF Reduction harus berada di antara 0 sampai 100%.";
    }
    if (data.resistance < -100 || data.resistance > 100) {
      return "Enemy RES harus berada di antara -100 sampai 100%.";
    }
    if (!Number.isInteger(data.hits) || data.hits < 1 || data.hits > 999) {
      return "Jumlah hit harus berupa bilangan bulat dari 1 sampai 999.";
    }
    return "";
  }

  function calculateDamage() {
    const data = {
      atk: readNumber(fields.atk),
      multiplier: readNumber(fields.multiplier),
      cr: readNumber(fields.cr),
      cd: readNumber(fields.cd),
      bonus: readNumber(fields.bonus),
      defense: readNumber(fields.defense),
      resistance: readNumber(fields.resistance),
      hits: readNumber(fields.hits)
    };

    const errorMessage = validate(data);
    if (errorMessage) {
      output.error.textContent = errorMessage;
      return;
    }
    output.error.textContent = "";

    // Ubah semua persentase menjadi angka desimal.
    const skillMultiplier = data.multiplier / 100;
    const cr = data.cr / 100;
    const cd = data.cd / 100;
    const bonus = data.bonus / 100;
    const defense = data.defense / 100;
    const resistance = data.resistance / 100;

    // Model sederhana untuk memperoleh damage dasar setelah modifier.
    const baseDamage = data.atk * skillMultiplier;
    const normalDamage = baseDamage * (1 + bonus) * (1 - defense) * (1 - resistance);
    const criticalDamage = normalDamage * (1 + cd);
    const averageDamage = normalDamage * (1 + cr * cd);
    const totalDamage = averageDamage * data.hits;

    output.agent.textContent = fields.agent.value.trim() || "CUSTOM AGENT";
    output.normal.textContent = formatNumber(normalDamage);
    output.critical.textContent = formatNumber(criticalDamage);
    output.average.textContent = formatNumber(averageDamage);
    output.total.textContent = formatNumber(totalDamage);
    output.cr.textContent = data.cr + "%";
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    calculateDamage();
  });

  form.addEventListener("reset", function () {
    window.setTimeout(function () {
      output.error.textContent = "";
      calculateDamage();
    }, 0);
  });

  // Jika halaman dibuka dari tombol preset Agent, isi form dari URL.
  const params = new URLSearchParams(window.location.search);
  const presetMap = {
    agent: fields.agent,
    atk: fields.atk,
    cr: fields.cr,
    cd: fields.cd,
    multiplier: fields.multiplier,
    bonus: fields.bonus
  };

  Object.keys(presetMap).forEach(function (key) {
    if (params.has(key)) presetMap[key].value = params.get(key);
  });

  // Hitung nilai awal ketika halaman pertama kali dibuka.
  calculateDamage();
});
