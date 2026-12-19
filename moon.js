// Moon calculations. Works in the browser (uses global `Astronomy`) and in Node (require).
(function (root) {
  const SIGNS = [
    "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
    "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces",
  ];
  const GLYPHS = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"];
  const PHASES = [
    "New Moon", "Waxing Crescent", "First Quarter", "Waxing Gibbous",
    "Full Moon", "Waning Gibbous", "Last Quarter", "Waning Crescent",
  ];
  const PHASE_GLYPHS = ["🌑", "🌒", "🌓", "🌔", "🌕", "🌖", "🌗", "🌘"];
  const DAY_MS = 86400000;
  const PRINCIPAL_WINDOW = 12; // degrees (~1 day) either side of new/quarter/full

  // Index into PHASES / PHASE_GLYPHS.
  function phaseIndex(angle) {
    const nearest = Math.round(angle / 90) % 4; // 0 new, 1 first q, 2 full, 3 last q
    const offset = Math.abs(angle - Math.round(angle / 90) * 90);
    if (offset <= PRINCIPAL_WINDOW) return nearest * 2;
    return Math.floor(angle / 90) * 2 + 1;
  }

  function getMoonInfo(date, Astronomy) {
    const phaseAngle = Astronomy.MoonPhase(date); // 0 = new, 180 = full
    const illumination = Astronomy.Illumination(Astronomy.Body.Moon, date).phase_fraction;
    const lon = Astronomy.EclipticGeoMoon(date).lon; // tropical ecliptic longitude of date
    const signIndex = Math.floor(lon / 30) % 12;
    const prevNew = Astronomy.SearchMoonPhase(0, date, -35).date;
    const nextNew = Astronomy.SearchMoonPhase(0, date, 35).date;
    const nextFull = Astronomy.SearchMoonPhase(180, date, 35).date;

    const index = phaseIndex(phaseAngle);
    return {
      phaseAngle,
      phaseIndex: index,
      phaseName: PHASES[index],
      illumination,
      ageDays: (date - prevNew) / DAY_MS,
      sign: SIGNS[signIndex],
      signGlyph: GLYPHS[signIndex],
      signDegree: lon - signIndex * 30,
      nextNew,
      nextFull,
    };
  }

  const api = { getMoonInfo, SIGNS, PHASES, PHASE_GLYPHS };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.Moon = api;
})(this);
