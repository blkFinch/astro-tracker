(function () {
  const $ = (id) => document.getElementById(id);
  const DAY_MS = 86400000;

  const dateFmt = new Intl.DateTimeFormat(undefined, {
    weekday: "short", month: "short", day: "numeric", year: "numeric",
  });
  const shortDateFmt = new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric", year: "numeric" });
  const timeFmt = new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" });

  function relative(target, now) {
    const days = Math.round((target - now) / DAY_MS);
    if (days <= 0) return "today";
    if (days === 1) return "tomorrow";
    return `in ${days} days`;
  }

  function render() {
    const now = new Date();
    const m = Moon.getMoonInfo(now, Astronomy);

    $("phase-chart").innerHTML = Moon.PHASE_GLYPHS.map((glyph, i) => {
      const current = i === m.phaseIndex;
      return `<li class="phase-cell${current ? " is-current" : ""}" title="${Moon.PHASES[i]}"` +
        `${current ? ' aria-current="true"' : ""}>` +
        `<span class="caret" aria-hidden="true">&gt;</span><span class="glyph">${glyph}</span></li>`;
    }).join("");
    $("phase-name").textContent = m.phaseName;
    $("illumination").textContent = `${Math.round(m.illumination * 100)}% illuminated`;
    $("today").textContent = `${dateFmt.format(now)} · ${timeFmt.format(now)}`;

    const age = m.ageDays.toFixed(1);
    $("age").textContent = `${age} ${age === "1.0" ? "day" : "days"}`;
    $("sign").textContent = `${m.signGlyph} ${m.sign} ${Math.floor(m.signDegree)}°`;

    $("next-full").textContent = shortDateFmt.format(m.nextFull);
    $("next-full-rel").textContent = `${timeFmt.format(m.nextFull)} · ${relative(m.nextFull, now)}`;
    $("next-new").textContent = shortDateFmt.format(m.nextNew);
    $("next-new-rel").textContent = `${timeFmt.format(m.nextNew)} · ${relative(m.nextNew, now)}`;
  }

  // Theme toggle, mirroring blkfinch.github.io (data-theme on <html>).
  function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
    $("theme-toggle").textContent = theme === "dark" ? "☾" : "☀";
  }
  setTheme(localStorage.getItem("theme") || "light");
  $("theme-toggle").addEventListener("click", () => {
    setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });

  render();
  setInterval(render, 60 * 1000);
})();
