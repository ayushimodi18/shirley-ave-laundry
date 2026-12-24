// Mobile menu
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#site-nav");
function setMenu(open) {
  nav.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
}
toggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

// Hours table and search-engine data, both built from hours.js
function to24h(text) {
  const m = text.trim().match(/^(\d{1,2})(?::(\d{2}))?\s*(AM|PM)$/i);
  if (!m) return null;
  const h = (Number(m[1]) % 12) + (m[3].toUpperCase() === "PM" ? 12 : 0);
  return `${String(h).padStart(2, "0")}:${m[2] || "00"}`;
}
if (window.BUSINESS_HOURS) {
  const spec = [];
  const rows = Object.entries(window.BUSINESS_HOURS).map(([day, value]) => {
    const [opens, closes] = value.split(/\s*[-–]\s*/).map(to24h);
    if (opens && closes) spec.push({ "@type": "OpeningHoursSpecification", dayOfWeek: day, opens, closes });
    const row = document.createElement("div");
    const dt = document.createElement("dt");
    const dd = document.createElement("dd");
    dt.textContent = day;
    dd.textContent = value.replace(/:00/g, "").replace(/\s*-\s*/, " – ");
    row.append(dt, dd);
    return row;
  });
  document.querySelector("#hours-list").replaceChildren(...rows);
  const ld = document.querySelector("#business-data");
  ld.textContent = JSON.stringify({ ...JSON.parse(ld.textContent), openingHoursSpecification: spec });
}
