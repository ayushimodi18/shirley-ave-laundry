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

// Hours strip, today's hours and search-engine data, all built from hours.js
function to24h(text) {
  const m = text.trim().match(/^(\d{1,2})(?::(\d{2}))?\s*(AM|PM)$/i);
  if (!m) return null;
  const h = (Number(m[1]) % 12) + (m[3].toUpperCase() === "PM" ? 12 : 0);
  return `${String(h).padStart(2, "0")}:${m[2] || "00"}`;
}
if (window.BUSINESS_HOURS) {
  const today = new Intl.DateTimeFormat("en-US", { weekday: "long", timeZone: "America/New_York" }).format(new Date());
  const spec = [];
  const cells = Object.entries(window.BUSINESS_HOURS).map(([day, value]) => {
    const parts = value.replace(/:00/g, "").split(/\s*[-–]\s*/);
    const [opens, closes] = value.split(/\s*[-–]\s*/).map(to24h);
    if (opens && closes) spec.push({ "@type": "OpeningHoursSpecification", dayOfWeek: day, opens, closes });
    const cell = document.createElement("div");
    const dt = document.createElement("dt");
    const dd = document.createElement("dd");
    dt.textContent = day;
    parts.forEach((part, i) => {
      const span = document.createElement("span");
      span.textContent = i ? `to ${part}` : part;
      dd.append(span, " ");
    });
    if (day === today) {
      cell.className = "is-today";
      const line = document.querySelector("#today");
      line.textContent = opens ? `Today: ${parts.join(" to ")}` : "Closed today";
    }
    cell.append(dt, dd);
    return cell;
  });
  document.querySelector("#hours-list").replaceChildren(...cells);
  const ld = document.querySelector("#business-data");
  ld.textContent = JSON.stringify({ ...JSON.parse(ld.textContent), openingHoursSpecification: spec });
}
