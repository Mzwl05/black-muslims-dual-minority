// Builds the timeline cards from data/eras.js, then updates the map
// and the two identity bars as each card scrolls into view.

// ---------- 1. Build the cards ----------
const cardsEl = document.getElementById("cards");

ERAS.forEach((era) => {
  const card = document.createElement("article");
  card.className = "card";
  card.dataset.id = era.id;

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

  const quote = era.quote
    ? `<blockquote>${era.quote.text}<footer>${era.quote.source}</footer></blockquote>`
    : "";

  const id = era.identity;
  const reading = `
    <div class="reading">
      <h4>How I read the bars for this era</h4>
      <p><span class="dot self"></span><strong>How they presented themselves:</strong> ${id.self.note} <span class="cite">(${id.self.cite})</span></p>
      <p><span class="dot outside"></span><strong>How outsiders treated them:</strong> ${id.outside.note} <span class="cite">(${id.outside.cite})</span></p>
      <p class="gap-text">${id.gap}</p>
    </div>`;

  card.innerHTML = `
    <div class="years">${era.years}</div>
    <h3>${era.title}</h3>
    <p class="region">${era.region}</p>
    ${image}
    <p>${era.summary}</p>
    ${stats}
    ${quote}
    <p class="cite">(${era.citation})</p>
    ${reading}
  `;
  cardsEl.appendChild(card);
});

// ---------- 2. Set up the map ----------
const map = L.map("map", { scrollWheelZoom: false, zoomControl: true }).setView([33, -60], 3);

// Free light-gray base map (no API key needed)
L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}", {
  attribution: "Tiles &copy; Esri",
  maxZoom: 16,
}).addTo(map);

const trailLayer = L.layerGroup().addTo(map);   // places from earlier eras
const routeLayer = L.layerGroup().addTo(map);   // movement arrows
const currentLayer = L.layerGroup().addTo(map); // this era's places

// A gently curved line between two places, so routes read as journeys
function curve(a, b) {
  const pts = [];
  const midLat = (a.lat + b.lat) / 2;
  const midLng = (a.lng + b.lng) / 2;
  const dLat = b.lat - a.lat;
  const dLng = b.lng - a.lng;
  const ctrl = [midLat + dLng * 0.15, midLng - dLat * 0.15]; // bend sideways
  for (let i = 0; i <= 20; i++) {
    const t = (i / 20) * 0.9; // stop short so the arrowhead sits beside the destination dot
    const lat = (1 - t) * (1 - t) * a.lat + 2 * (1 - t) * t * ctrl[0] + t * t * b.lat;
    const lng = (1 - t) * (1 - t) * a.lng + 2 * (1 - t) * t * ctrl[1] + t * t * b.lng;
    pts.push([lat, lng]);
  }
  return pts;
}

// Arrowhead pointing along the last segment of a route
function arrowhead(pts) {
  const p1 = map.project(pts[pts.length - 2], 5);
  const p2 = map.project(pts[pts.length - 1], 5);
  const angle = (Math.atan2(p2.y - p1.y, p2.x - p1.x) * 180) / Math.PI;
  return L.marker(pts[pts.length - 1], {
    interactive: false,
    icon: L.divIcon({
      className: "arrowhead",
      html: `<div class="arrow-tri" style="transform: rotate(${angle}deg)"></div>`,
      iconSize: [14, 14],
      iconAnchor: [7, 7],
    }),
  });
}

function popupHtml(point) {
  const place = PLACES[point.place];
  return `<strong>${place.name}</strong><br>${point.note}<br><span class="popup-cite">${point.cite}</span>`;
}

function showMap(eraIndex) {
  const era = ERAS[eraIndex];
  trailLayer.clearLayers();
  routeLayer.clearLayers();
  currentLayer.clearLayers();

  // Earlier eras stay on the map as faded dots, so you can see the trail
  const current = new Set(era.map.points.map((p) => p.place));
  const seen = new Set();
  ERAS.slice(0, eraIndex).forEach((past) => {
    past.map.points.forEach((p) => {
      if (current.has(p.place) || seen.has(p.place)) return;
      seen.add(p.place);
      const place = PLACES[p.place];
      L.circleMarker([place.lat, place.lng], {
        radius: 5, color: "#8f877b", weight: 1, fillColor: "#c9c1b3", fillOpacity: 0.8,
      })
        .bindTooltip(`${place.name} (${past.years})`)
        .addTo(trailLayer);
    });
  });

  const boundsPts = [];

  // Shaded region (used for "Today")
  if (era.map.region) {
    const r = era.map.region;
    const place = PLACES[r.place];
    L.circle([place.lat, place.lng], {
      radius: r.radiusKm * 1000, color: "#2f5d62", weight: 1, fillColor: "#2f5d62", fillOpacity: 0.12, dashArray: "4 4",
    })
      .bindPopup(`<strong>The Northeast</strong><br>${r.note}<br><span class="popup-cite">${r.cite}</span>`)
      .bindTooltip("Northeast concentration", { permanent: true, direction: "top", className: "region-label" })
      .addTo(currentLayer);
    boundsPts.push([place.lat + 4, place.lng - 5], [place.lat - 4, place.lng + 5]);
  }

  // Routes
  era.map.routes.forEach(([from, to]) => {
    const pts = curve(PLACES[from], PLACES[to]);
    L.polyline(pts, { color: "#b5562f", weight: 2.5, opacity: 0.85, dashArray: "6 6", className: "route" }).addTo(routeLayer);
    arrowhead(pts).addTo(routeLayer);
  });

  // This era's places
  era.map.points.forEach((point) => {
    const place = PLACES[point.place];
    boundsPts.push([place.lat, place.lng]);
    L.circleMarker([place.lat, place.lng], {
      radius: 9, color: "#1f1b16", weight: 1.5, fillColor: "#b5562f", fillOpacity: 0.95, className: "current-dot",
    })
      .bindTooltip(place.name, {
        permanent: true,
        direction: place.label || "right",
        offset: place.label === "left" ? [-10, 0] : place.label === "bottom" ? [0, 10] : [10, 0],
        className: "place-label",
      })
      .bindPopup(popupHtml(point))
      .addTo(currentLayer);
  });

  if (boundsPts.length) {
    map.flyToBounds(L.latLngBounds(boundsPts), { padding: [50, 50], maxZoom: 7, duration: 1.2 });
  }
}

// ---------- 3. The two identity bars ----------
const markerSelf = document.getElementById("marker-self");
const markerOutside = document.getElementById("marker-outside");
const gapBand = document.getElementById("gap-band");
const eraLabel = document.getElementById("era-label");
const gapNote = document.getElementById("balance-gap");

function showBars(era) {
  const s = era.identity.self.value;
  const o = era.identity.outside.value;
  markerSelf.style.left = `${s}%`;
  markerOutside.style.left = `${o}%`;
  gapBand.style.left = `${Math.min(s, o)}%`;
  gapBand.style.width = `${Math.abs(s - o)}%`;
  eraLabel.textContent = era.years;
  gapNote.textContent = era.identity.gap;
}

// ---------- 4. Watch which card is on screen ----------
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      document.querySelectorAll(".card").forEach((c) => c.classList.remove("active"));
      entry.target.classList.add("active");
      const index = ERAS.findIndex((e) => e.id === entry.target.dataset.id);
      showMap(index);
      showBars(ERAS[index]);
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
showMap(0);
showBars(ERAS[0]);
