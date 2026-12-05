// Builds the timeline cards from data/eras.js, then updates the
// map and the race/religion balance as each card scrolls into view.

// ---------- 1. Build the cards ----------
const cardsEl = document.getElementById("cards");

function markDrafts(text) {
  // Highlight anything still marked DRAFT so it's easy to spot
  return text.startsWith("DRAFT") ? `<span class="draft">${text}</span>` : text;
}

ERAS.forEach((era) => {
  const card = document.createElement("article");
  card.className = "card";
  card.dataset.id = era.id;

  const quote = era.quote
    ? `<blockquote>${markDrafts(era.quote.text)}<footer>${era.quote.source}</footer></blockquote>`
    : "";

  const image = era.image
    ? `<figure class="card-image">
         <img src="${era.image.src}" alt="${era.image.alt}" loading="lazy" />
         <figcaption>${era.image.caption} <a href="${era.image.link}" target="_blank" rel="noopener">${era.image.credit}</a></figcaption>
       </figure>`
    : "";

  const stats = era.stats
    ? `<div class="stats">${era.stats
        .map((s) => `<div class="stat"><span class="stat-value">${s.value}</span><span class="stat-label">${s.label}</span></div>`)
        .join("")}</div><p class="cite">${era.statsSource}</p>`
    : "";

  card.innerHTML = `
    <div class="years">${era.years}</div>
    <h3>${era.title}</h3>
    <p class="region">${era.region}</p>
    ${image}
    <p>${era.summary}</p>
    ${stats}
    ${quote}
    <p class="cite">(${era.citation})</p>
  `;
  cardsEl.appendChild(card);
});

// ---------- 2. Set up the map ----------
const map = L.map("map", { scrollWheelZoom: false, zoomControl: true }).setView([36, -83], 4);

// Free light-gray base map (no API key needed)
L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}", {
  attribution: "Tiles &copy; Esri",
  maxZoom: 16,
}).addTo(map);

const markerLayer = L.layerGroup().addTo(map);

function showPlaces(placeIds) {
  markerLayer.clearLayers();
  const points = placeIds.map((id) => PLACES[id]).filter(Boolean);
  points.forEach((p) => {
    L.circleMarker([p.lat, p.lng], {
      radius: 9,
      color: "#1f1b16",
      weight: 1.5,
      fillColor: "#b5562f",
      fillOpacity: 0.9,
    })
      .bindTooltip(p.name, { permanent: true, direction: "right", offset: [10, 0] })
      .addTo(markerLayer);
  });
  if (points.length > 0) {
    const bounds = L.latLngBounds(points.map((p) => [p.lat, p.lng]));
    map.flyToBounds(bounds, { padding: [60, 60], maxZoom: 7, duration: 1.2 });
  }
}

// ---------- 3. Update the race/religion balance ----------
const fill = document.getElementById("balance-fill");
const marker = document.getElementById("balance-marker");
const note = document.getElementById("balance-note");
const eraLabel = document.getElementById("era-label");

function showBalance(era) {
  fill.style.width = `${era.race}%`;
  marker.style.left = `calc(${era.race}% - 2px)`;
  note.innerHTML = markDrafts(era.sliderNote);
  eraLabel.textContent = era.years;
}

// ---------- 4. Watch which card is on screen ----------
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      document.querySelectorAll(".card").forEach((c) => c.classList.remove("active"));
      entry.target.classList.add("active");
      const era = ERAS.find((e) => e.id === entry.target.dataset.id);
      showPlaces(era.mapPoints);
      showBalance(era);
    });
  },
  { rootMargin: "-45% 0px -45% 0px" } // triggers when a card crosses the middle of the screen
);

document.querySelectorAll(".card").forEach((c) => observer.observe(c));

// ---------- 5. Course connection cards ----------
const grid = document.getElementById("connection-grid");
CONNECTIONS.forEach((c) => {
  const div = document.createElement("div");
  div.className = "connection";
  div.innerHTML = `<h3>${c.theme}</h3><p class="cite">${c.week}</p><p>${c.text}</p>`;
  grid.appendChild(div);
});

// Start on the first era
showPlaces(ERAS[0].mapPoints);
showBalance(ERAS[0]);
