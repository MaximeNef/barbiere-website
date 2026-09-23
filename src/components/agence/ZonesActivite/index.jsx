import { useEffect, useRef, useState, useCallback } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";

const ZONES = [
  {
    id: "eghezee",
    name: "BRAIVES | WASSEIGES | EGHEZÉE | BRABANT-WALLON",
    color: "#8B74E8",
    contact: {
      name: "Gaëtane Van Hove",
      role: "AGENT IMMOBILIER – ASSOCIÉ",
      email: "gv@barbiere.be",
      phone: "0479 54 76 01",
      photo: "/assets/agents/portrait-vanhove.jpg",
      logo: "/assets/logos/Barbiere-VanHove-V.svg",
    },
  },
  {
    id: "hannut",
    name: "HANNUT | WAREMME | NAMUR ",
    color: "#00B890",
    contact: {
      name: "Agence Hannut",
      role: "Rue de Tirlemont 7 — 4280 Hannut",
      email: "fb@barbiere.be",
      phone: "019/30.57.32",
      photo: "/assets/agents/agence-hannut.jpg",
      logo: "/assets/logos/BARB-logo_HORIZ_POS.svg",
    },
  },
  {
    id: "liegeoise",
    name: "GEER | BURDINNE | HÉRON | HUY | LIÈGE",
    color: "#1E8FC8",
    contact: {
      name: "Corinne Genon",
      role: "AGENT IMMOBILIER – ASSOCIÉ",
      email: "cg@barbiere.be",
      phone: "0474 55 82 74",
      photo: "/assets/agents/portrait-corinne.jpg",
      logo: "/assets/logos/Barbiere-Genon-V.svg",
    },
  },
  {
    id: "namur",
    name: "Namur | Condroz | Andenne",
    color: "#E8913A",
    contact: {
      name: "François Barbière",
      role: "Fondateur & Associé",
      email: "info@barbiere.be",
      phone: "019/30.57.32",
      photo: "/assets/agents/portrait-barbiere.jpg",
      logo: "/assets/logos/BARB-logo_HORIZ_POS.svg",
    },
  },
  {
    id: "limbourg",
    name: "Zone Limbourg",
    color: "#D4594A",
    contact: {
      name: "Sacha Pierard",
      role: "Vastgoedadviseur",
      email: "sp@barbiere.be",
      phone: "019 30 57 32",
      photo: "/assets/agents/portrait-sacha.jpg",
      logo: "/assets/logos/BARB-logo_HORIZ_POS.svg",
    },
  },
  {
    id: "vervietoise",
    name: "VERVIERS | HEUSY | HERVE | AUBEL",
    color: "#00a4b4",
    contact: {
      name: "Philippe Gatz",
      role: "AGENT IMMOBILIER – ASSOCIÉ",
      email: "pg@barbiere.be",
      phone: "0473 29 00 70",
      photo: "/assets/agents/philippe-gatz.jpg",
      logo: "/assets/logos/Barbiere-Gatz-V.svg",
    },
  },
];

// Polygones de fallback utilisés si le fetch EU GISCO échoue au build
const FALLBACK_GEOJSON = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: { zone_id: "vervietoise" },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [5.635, 50.782],
            [5.7, 50.805],
            [5.78, 50.82],
            [5.87, 50.815],
            [5.96, 50.8],
            [6.035, 50.785],
            [6.12, 50.77],
            [6.23, 50.775],
            [6.34, 50.77],
            [6.42, 50.758],
            [6.475, 50.735],
            [6.505, 50.665],
            [6.51, 50.575],
            [6.495, 50.49],
            [6.46, 50.41],
            [6.395, 50.35],
            [6.29, 50.29],
            [6.17, 50.24],
            [6.07, 50.21],
            [5.97, 50.195],
            [5.895, 50.2],
            [5.815, 50.25],
            [5.752, 50.31],
            [5.7, 50.37],
            [5.665, 50.43],
            [5.645, 50.49],
            [5.62, 50.55],
            [5.618, 50.615],
            [5.635, 50.68],
            [5.635, 50.782],
          ],
        ],
      },
    },
    {
      type: "Feature",
      properties: { zone_id: "liegeoise" },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [5.568, 50.828],
            [5.635, 50.82],
            [5.7, 50.805],
            [5.635, 50.782],
            [5.635, 50.68],
            [5.618, 50.615],
            [5.62, 50.55],
            [5.645, 50.49],
            [5.63, 50.43],
            [5.62, 50.37],
            [5.595, 50.32],
            [5.53, 50.29],
            [5.45, 50.27],
            [5.37, 50.25],
            [5.235, 50.265],
            [5.145, 50.28],
            [5.075, 50.46],
            [4.975, 50.48],
            [4.942, 50.49],
            [4.968, 50.54],
            [5.012, 50.56],
            [5.08, 50.575],
            [5.155, 50.585],
            [5.255, 50.63],
            [5.33, 50.665],
            [5.402, 50.718],
            [5.458, 50.758],
            [5.568, 50.828],
          ],
        ],
      },
    },
    {
      type: "Feature",
      properties: { zone_id: "hannut" },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [4.865, 50.838],
            [5.0, 50.852],
            [5.115, 50.865],
            [5.235, 50.868],
            [5.355, 50.862],
            [5.458, 50.84],
            [5.458, 50.758],
            [5.402, 50.718],
            [5.33, 50.665],
            [5.255, 50.63],
            [5.155, 50.585],
            [5.08, 50.575],
            [5.012, 50.56],
            [4.968, 50.54],
            [4.942, 50.49],
            [4.905, 50.498],
            [4.858, 50.505],
            [4.818, 50.518],
            [4.798, 50.57],
            [4.808, 50.628],
            [4.828, 50.68],
            [4.82, 50.73],
            [4.838, 50.79],
            [4.865, 50.838],
          ],
        ],
      },
    },
    {
      type: "Feature",
      properties: { zone_id: "eghezee" },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [4.838, 50.79],
            [4.82, 50.73],
            [4.828, 50.68],
            [4.808, 50.628],
            [4.798, 50.57],
            [4.818, 50.518],
            [4.858, 50.505],
            [4.905, 50.498],
            [4.975, 50.48],
            [5.03, 50.458],
            [5.04, 50.42],
            [5.005, 50.38],
            [4.97, 50.33],
            [4.918, 50.298],
            [4.84, 50.268],
            [4.76, 50.248],
            [4.678, 50.248],
            [4.575, 50.28],
            [4.498, 50.328],
            [4.472, 50.408],
            [4.478, 50.488],
            [4.492, 50.548],
            [4.538, 50.608],
            [4.598, 50.648],
            [4.655, 50.682],
            [4.725, 50.712],
            [4.78, 50.752],
            [4.838, 50.79],
          ],
        ],
      },
    },
  ],
};

function buildZonesGeoJSON(communesFeatures) {
  if (!communesFeatures || communesFeatures.length === 0) {
    return FALLBACK_GEOJSON;
  }
  return { type: "FeatureCollection", features: communesFeatures };
}

export default function ZonesActivite({ communesFeatures = [] }) {
  const mapContainer = useRef(null);
  const map = useRef(null);
  const leaveTimers = useRef({});
  const accordionScrollRef = useRef(null);
  const accordionItemRefs = useRef({});
  const [activeZone, setActiveZone] = useState(null);
  const [openZone, setOpenZone] = useState(null);

  useEffect(() => {
    if (!openZone || !accordionScrollRef.current || !accordionItemRefs.current[openZone]) return;
    const container = accordionScrollRef.current;
    const item = accordionItemRefs.current[openZone];
    // Attendre la fin de l'animation CSS (350ms) avant de mesurer
    const timer = setTimeout(() => {
      const containerRect = container.getBoundingClientRect();
      const itemRect = item.getBoundingClientRect();
      if (itemRect.bottom > containerRect.bottom) {
        container.scrollBy({ top: itemRect.bottom - containerRect.bottom + 8, behavior: "smooth" });
      } else if (itemRect.top < containerRect.top) {
        container.scrollBy({ top: itemRect.top - containerRect.top - 8, behavior: "smooth" });
      }
    }, 380);
    return () => clearTimeout(timer);
  }, [openZone]);

  useEffect(() => {
    if (!mapContainer.current) return;

    // Intercepte les AbortError AVANT React's error overlay (capture phase)
    // Mapbox les émet en promesses rejetées asynchrones lors du cleanup StrictMode
    const suppressAbort = (e) => {
      if (e.reason?.name === "AbortError") e.preventDefault();
    };
    window.addEventListener("unhandledrejection", suppressAbort, {
      capture: true,
    });

    mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

    // La carte est plus basse sur smartphone : on dézoome et on recentre sur les
    // zones pour qu'elles restent toutes visibles malgré la hauteur réduite.
    const isMobile = window.innerWidth < 768;

    // Sur écran tactile, Mapbox émet un mouseenter de compatibilité juste avant
    // le click : laisser le survol ouvrir l'accordéon le refermerait aussitôt au
    // click (d'où le double tap). On réserve donc l'ouverture au survol aux
    // souris. Les pointer events précèdent les events souris de compatibilité,
    // ce qui permet de suivre le type de pointeur sur les appareils hybrides.
    const isTouch = { current: !window.matchMedia("(hover: hover)").matches };
    const trackPointer = (e) => {
      isTouch.current = e.pointerType !== "mouse";
    };
    const container = mapContainer.current;
    container.addEventListener("pointerdown", trackPointer, true);
    container.addEventListener("pointermove", trackPointer, true);

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/light-v11",
      center: isMobile ? [5.45, 50.55] : [5.3, 50.52],
      zoom: isMobile ? 7.3 : 7.8,
      minZoom: isMobile ? 7.0 : 7.5,
      maxBounds: [
        [2.45, 49.45],
        [6.55, 51.55],
      ], // Frontières belges quasi-exactes
      scrollZoom: false,
    });

    map.current.addControl(
      new mapboxgl.NavigationControl({ showCompass: false }),
      "top-right",
    );

    // Absorbe les AbortError du cleanup React StrictMode (double-invocation en dev)
    map.current.on("error", (e) => {
      if (e.error?.name === "AbortError") return;
    });

    map.current.on("load", () => {
      // Palette carte physique chaude
      const warmLayers = [
        ["background", "background-color", "#ede4cf"],
        ["water", "fill-color", "#a8c8df"],
        ["water-shadow", "fill-color", "#a8c8df"],
        ["landuse", "fill-color", "#ddd5b8"],
        ["national-park", "fill-color", "#c8d9b0"],
        ["park", "fill-color", "#c8d9b0"],
        ["landuse-park", "fill-color", "#c8d9b0"],
        ["pitch", "fill-color", "#c8d9b0"],
        ["grass", "fill-color", "#d4e0b0"],
        ["scrub", "fill-color", "#cfd9b2"],
        ["wood", "fill-color", "#b8cda0"],
        ["sand", "fill-color", "#e8dfc0"],
        ["rock", "fill-color", "#d8cdb8"],
      ];
      warmLayers.forEach(([layer, prop, color]) => {
        try {
          map.current.setPaintProperty(layer, prop, color);
        } catch (_) {}
      });

      // Masque sur les pays non-belges avec la même couleur que le fond hors-carte
      map.current.addSource("country-boundaries", {
        type: "vector",
        url: "mapbox://mapbox.country-boundaries-v1",
      });
      map.current.addLayer({
        id: "non-belgium-mask",
        type: "fill",
        source: "country-boundaries",
        "source-layer": "country_boundaries",
        filter: [
          "all",
          ["!=", ["get", "iso_3166_1"], "BE"],
          ["==", ["get", "worldview"], "all"],
        ],
        paint: { "fill-color": "#ffffff", "fill-opacity": 1 },
      });

      // Source unique avec toutes les communes (ou polygones de fallback)
      const zonesGeoJSON = buildZonesGeoJSON(communesFeatures);
      map.current.addSource("zones", {
        type: "geojson",
        generateId: true,
        data: zonesGeoJSON,
      });

      ZONES.forEach((zone) => {
        // Layer fill filtré par zone_id
        map.current.addLayer({
          id: `fill-${zone.id}`,
          type: "fill",
          source: "zones",
          filter: ["==", ["get", "zone_id"], zone.id],
          paint: { "fill-color": zone.color, "fill-opacity": 0.2 },
        });

        // Layer contour filtré par zone_id
        map.current.addLayer({
          id: `line-${zone.id}`,
          type: "line",
          source: "zones",
          filter: ["==", ["get", "zone_id"], zone.id],
          paint: { "line-color": zone.color, "line-width": 1.2 },
        });

        // Hover enter — debounce pour absorber les micro-sorties inter-communes
        map.current.on("mouseenter", `fill-${zone.id}`, () => {
          clearTimeout(leaveTimers.current[zone.id]);
          delete leaveTimers.current[zone.id];
          map.current.getCanvas().style.cursor = "pointer";
          map.current.setPaintProperty(`fill-${zone.id}`, "fill-opacity", 0.55);
          map.current.setPaintProperty(`line-${zone.id}`, "line-width", 2.2);
          setActiveZone(zone.id);
          if (!isTouch.current) setOpenZone(zone.id);
        });

        // Hover leave — délai 40ms pour couvrir les gaps inter-communes
        map.current.on("mouseleave", `fill-${zone.id}`, () => {
          leaveTimers.current[zone.id] = setTimeout(() => {
            delete leaveTimers.current[zone.id];
            map.current.getCanvas().style.cursor = "";
            map.current.setPaintProperty(
              `fill-${zone.id}`,
              "fill-opacity",
              0.2,
            );
            map.current.setPaintProperty(`line-${zone.id}`, "line-width", 1.2);
            setActiveZone(null);
          }, 40);
        });

        // Clic — toggle accordéon
        map.current.on("click", `fill-${zone.id}`, () => {
          setOpenZone((prev) => (prev === zone.id ? null : zone.id));
        });
      });
    });

    return () => {
      container.removeEventListener("pointerdown", trackPointer, true);
      container.removeEventListener("pointermove", trackPointer, true);
      Object.values(leaveTimers.current).forEach(clearTimeout);
      if (map.current) {
        try {
          map.current.remove();
        } catch (_) {}
        map.current = null;
      }
      // Retarder la suppression pour laisser les rejets async de map.remove() passer
      setTimeout(
        () =>
          window.removeEventListener("unhandledrejection", suppressAbort, {
            capture: true,
          }),
        300,
      );
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const highlightMapZone = useCallback((zoneId) => {
    if (!map.current) return;
    ZONES.forEach((zone) => {
      if (!map.current.getLayer(`fill-${zone.id}`)) return;
      const on = zone.id === zoneId;
      map.current.setPaintProperty(
        `fill-${zone.id}`,
        "fill-opacity",
        on ? 0.55 : 0.2,
      );
      map.current.setPaintProperty(
        `line-${zone.id}`,
        "line-width",
        on ? 2.2 : 1.2,
      );
    });
  }, []);

  const resetMapZones = useCallback(() => {
    if (!map.current) return;
    ZONES.forEach((zone) => {
      if (!map.current.getLayer(`fill-${zone.id}`)) return;
      map.current.setPaintProperty(`fill-${zone.id}`, "fill-opacity", 0.2);
      map.current.setPaintProperty(`line-${zone.id}`, "line-width", 1.2);
    });
  }, []);

  const handleAccordionEnter = useCallback(
    (zoneId) => {
      setActiveZone(zoneId);
      highlightMapZone(zoneId);
    },
    [highlightMapZone],
  );

  const handleAccordionLeave = useCallback(() => {
    setActiveZone(null);
    resetMapZones();
  }, [resetMapZones]);

  const handleAccordionToggle = useCallback((zoneId) => {
    setOpenZone((prev) => (prev === zoneId ? null : zoneId));
  }, []);

  return (
    <>
      <style>{`
        .mapboxgl-ctrl-logo { display: none !important; }
        .mapboxgl-ctrl-attrib { display: none !important; }
        .zones-accordion-content {
          display: grid;
          transition: grid-template-rows 0.35s ease;
        }
        .zones-accordion-content > div { overflow: hidden; }
      `}</style>

      <section className='w-full py-8 md:py-20 bg-white'>
        <div className='md:px-14'>
          <div className='text-center mb-6 md:mb-14'>
            <h2 className='text-[26px] md:text-[40px] font-medium leading-tight text-[#0b2528] mb-2 md:mb-4'>
              Nos zones d&apos;activité
            </h2>
            <p className='text-[15px] md:text-[24px] font-light text-[#646464] leading-[22px] md:leading-[36px] max-w-2xl mx-auto'>
              Présents à travers toute la région, nos interlocuteurs connaissent
              parfaitement leur zone pour vous offrir le meilleur
              accompagnement.
            </p>
          </div>

          <div className='flex flex-col lg:flex-row gap-3 md:gap-6 lg:gap-8 items-start'>
            {/* Carte Mapbox */}
            <div className='w-full lg:w-2/3 h-[240px] md:h-[520px] rounded-2xl overflow-hidden flex-shrink-0'>
              <div ref={mapContainer} className='w-full h-full' />
            </div>

            {/* Accordéon */}
            <div
              ref={accordionScrollRef}
              className='w-full lg:w-1/3 h-[300px] md:h-[520px] overflow-y-auto rounded-xl'
              style={{ backgroundColor: "#f0f7ff" }}
            >
              <div className='flex flex-col gap-2 md:gap-3 p-2'>
                {ZONES.map((zone) => {
                  const isActive = activeZone === zone.id;
                  const isOpen = openZone === zone.id;

                  return (
                    <div
                      key={zone.id}
                      ref={(el) => { accordionItemRefs.current[zone.id] = el; }}
                      className='rounded-xl overflow-hidden transition-all duration-200'
                      style={{
                        boxShadow:
                          isActive || isOpen
                            ? `0 0 0 2px ${zone.color}`
                            : "0 0 0 1px #e5e7eb",
                      }}
                      onMouseEnter={() => handleAccordionEnter(zone.id)}
                      onMouseLeave={handleAccordionLeave}
                    >
                      <button
                        className='w-full flex items-center gap-2 md:gap-3 px-3 py-2 md:px-5 md:py-4 text-left transition-colors duration-200'
                        style={{
                          backgroundColor: isOpen
                            ? "#0b2528"
                            : isActive
                              ? "#f0fafe"
                              : "#f9fafb",
                        }}
                        onClick={() => handleAccordionToggle(zone.id)}
                      >
                        <span
                          className='w-2.5 h-2.5 md:w-3 md:h-3 rounded-full flex-shrink-0 transition-all duration-200'
                          style={{
                            backgroundColor: zone.color,
                            boxShadow:
                              isActive || isOpen
                                ? `0 0 8px ${zone.color}`
                                : "none",
                            transform:
                              isActive || isOpen ? "scale(1.25)" : "scale(1)",
                          }}
                        />
                        <img
                          src={zone.contact.logo}
                          alt='Logo agence'
                          className='h-14 md:h-20 w-auto flex-1 min-w-0 object-contain object-left'
                          style={{
                            filter: isOpen ? "brightness(0) invert(1)" : "none",
                          }}
                        />
                        <svg
                          className='ml-auto w-4 h-4 md:w-5 md:h-5 flex-shrink-0 transition-transform duration-300'
                          style={{
                            transform: isOpen
                              ? "rotate(180deg)"
                              : "rotate(0deg)",
                            color: isOpen ? "rgba(255,255,255,0.6)" : "#9ca3af",
                          }}
                          fill='none'
                          viewBox='0 0 24 24'
                          stroke='currentColor'
                        >
                          <path
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            strokeWidth={2}
                            d='M19 9l-7 7-7-7'
                          />
                        </svg>
                      </button>

                      <div
                        className='zones-accordion-content'
                        style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                      >
                        <div>
                          <div className='bg-[radial-gradient(ellipse_80%_40%_at_50%_0%,_#effefc,_white)] border-t border-gray-100 p-3 md:p-4 md:h-[260px]'>
                            <div className='flex flex-row items-start md:items-stretch gap-3 md:gap-4 h-full'>
                              {/* Photo */}
                              <div className='w-[42%] aspect-[3/4] md:w-1/3 md:h-full md:aspect-auto flex-shrink-0 md:max-h-[280px]'>
                                <img
                                  src={zone.contact.photo}
                                  alt={zone.contact.name}
                                  className='w-full h-full object-cover object-top rounded-xl'
                                  style={{ border: "1.5px solid #e5e7eb" }}
                                  onError={(e) => {
                                    e.currentTarget.style.display = "none";
                                  }}
                                />
                              </div>
                              {/* Infos */}
                              <div className='flex-1 min-w-0 flex flex-col'>
                                <h3 className='text-[#0b2528] font-bold md:text-[28px] text-[18px] leading-tight'>
                                  {zone.contact.name}
                                </h3>
                                <p className='text-[#646464] text-[12px] md:text-[13px] mt-0.5 md:mt-1 leading-snug'>
                                  {zone.contact.role}
                                </p>
                                <div className='mt-2 md:mt-3 space-y-1.5 md:space-y-2'>
                                  <a
                                    href={`mailto:${zone.contact.email}`}
                                    className='flex items-center gap-2 text-[14px] md:text-[15px] text-[#0b2528] hover:opacity-60 transition-opacity'
                                  >
                                    <svg
                                      className='w-5 h-5 md:w-6 md:h-6 flex-shrink-0'
                                      fill='none'
                                      viewBox='0 0 24 24'
                                      stroke='currentColor'
                                    >
                                      <path
                                        strokeLinecap='round'
                                        strokeLinejoin='round'
                                        strokeWidth={1.5}
                                        d='M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z'
                                      />
                                    </svg>
                                    <span className='truncate'>
                                      {zone.contact.email}
                                    </span>
                                  </a>
                                  <a
                                    href={`tel:${zone.contact.phone.replace(/[^0-9+]/g, "")}`}
                                    className='flex items-center gap-2 text-[14px] md:text-[15px] text-[#0b2528] hover:opacity-60 transition-opacity'
                                  >
                                    <svg
                                      className='w-5 h-5 md:w-6 md:h-6 flex-shrink-0'
                                      fill='none'
                                      viewBox='0 0 24 24'
                                      stroke='currentColor'
                                    >
                                      <path
                                        strokeLinecap='round'
                                        strokeLinejoin='round'
                                        strokeWidth={1.5}
                                        d='M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z'
                                      />
                                    </svg>
                                    <span>{zone.contact.phone}</span>
                                  </a>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
