import { useState } from "react";
import DATABASE from "./Insumos/EJCA_DataBase.json";
import LOGO_SRC from "./Logos/CCIAL_white.png";

const C = {
  green:      "#1A6B55",
  greenDark:  "#104438",
  greenLight: "#e8f5f0",
  orange:     "#F47920",
  white:      "#FFFFFF",
  offWhite:   "#F5F8F6",
  text:       "#1a2e25",
  muted:      "#6b8c7d",
  border:     "#cce4da",
};

const CATEGORIAS = [
  { id: "Juegos para aprenderse los nombres",  label: { es: "Aprender nombres", en: "Name games" },    emoji: "🏷️" },
  { id: "Rompehielos",                         label: { es: "Rompehielos",      en: "Icebreakers" },   emoji: "🧊" },
  { id: "Juegos de dos en dos",                label: { es: "Dos en dos",       en: "Pairs" },         emoji: "🤝" },
  { id: "Juegos para grupos pequeños",         label: { es: "Grupos pequeños",  en: "Small groups" },  emoji: "👥" },
  { id: "Juegos para grupos medianos",         label: { es: "Grupos medianos",  en: "Medium groups" }, emoji: "👨‍👩‍👧‍👦" },
  { id: "Juegos para multitud",                label: { es: "Multitud",         en: "Crowd" },         emoji: "🎉" },
  { id: "Juegos de persecución",               label: { es: "Persecución",      en: "Chase games" },   emoji: "🏃" },
  { id: "Actividades para formar grupos",      label: { es: "Formar grupos",    en: "Group forming" }, emoji: "🧩" },
  { id: "Actividades para trabajar en equipo", label: { es: "Trabajo en equipo", en: "Teamwork" },     emoji: "💪" },
  { id: "Juegos de piscina y playa",           label: { es: "Piscina y playa",  en: "Pool & beach" },  emoji: "🏖️" },
  { id: "Juegos con frisbee",                  label: { es: "Frisbee",          en: "Frisbee" },       emoji: "🥏" },
];

// Etiquetas en inglés de las subcategorías del Excel (las que no estén aquí se muestran tal cual)
const SUBCAT_EN = {
  "Nivel 1": "Level 1", "Nivel 2": "Level 2", "Nivel 3": "Level 3",
  "Con accesorios": "With props", "Con globos": "With balloons", "Corriendo": "Running",
  "Cargando Gente": "Carrying people", "Artistica": "Artistic", "Con agua": "With water",
  "Lanzamiento": "Throwing", "Habilidades fisicas": "Physical skills",
};

const tieneSubcat = (g) => g["Sub-Categoría"] && g["Sub-Categoría"] !== "null";
const subcatLabel = (s, lang) => (lang === "en" ? SUBCAT_EN[s] : null) || s;

// Subcategorías disponibles por tomo, en el orden en que aparecen en la base de datos
const SUBCATS_POR_TOMO = DATABASE.reduce((acc, g) => {
  if (!tieneSubcat(g)) return acc;
  const lista = acc[g["Nombre Tomo"]] || (acc[g["Nombre Tomo"]] = []);
  if (!lista.includes(g["Sub-Categoría"])) lista.push(g["Sub-Categoría"]);
  return acc;
}, {});

function aJuego(g) {
  const min = parseInt(g["Duración Mínima (min)"]) || 0;
  const max = parseInt(g["Duración Máxima (min)"]) || min;
  return {
    nombre: g["Nombre Juego"],
    duracion: min === max ? `${min} min` : `${min}–${max} min`,
    minutos: (min + max) / 2,
    explicacion: g["Descripción"],
    materiales: g["Materiales"],
    tomoNum: g["No. Tomo"],
    tomoNombre: g["Nombre Tomo"],
    subcategoria: tieneSubcat(g) ? g["Sub-Categoría"] : null,
    pagina: g["Pagina"],
  };
}

const TEXTS = {
  es: {
    titulo: "Juegos Creadores de Ambiente",
    subtitulo: "Recreación con Propósito · CCI América Latina",
    antesDeComenzar: "Antes de comenzar",
    instruccionesIntro: "Antes de usar la aplicación, ten en cuenta lo siguiente:",
    instrucciones: [
      {
        emoji: "📚",
        titulo: "Debes contar con los tomos físicos.",
        texto: "La aplicación únicamente recomienda qué juegos utilizar; no incluye el contenido de los tomos.",
      },
      {
        emoji: "⏱️",
        titulo: "Define cuánto tiempo deseas jugar.",
        texto: "Ingresa la duración total de la sesión para obtener una recomendación adecuada.",
      },
      {
        emoji: "🎲",
        titulo: "Ten una idea de cuántos juegos quieres dirigir o jugar.",
        texto: "Esto permitirá que la selección se ajuste mejor a tu planificación.",
      },
      {
        emoji: "🤖",
        titulo: "¿Qué hace esta aplicación?",
        texto: "La herramienta analiza el tiempo disponible y te sugiere la combinación de juegos que mejor se adapta a la duración indicada, ayudándote a organizar tu sesión de forma rápida y sencilla.",
      },
    ],
    categoria: "Categoría",
    todas: "Todas",
    todasCategorias: "🌐 Todas las categorías",
    categoriasCount: (n) => `${n} categorías`,
    planifica: "Planifica tu actividad",
    tiempoTotal: "⏱ Tiempo total (min)",
    tiempoPlaceholder: "ej. 30",
    numJuegos: "🎲 Número de juegos",
    numJuegosPlaceholder: "ej. 5",
    generar: "🔥 Generar Juegos",
    generando: "✨ Generando juegos...",
    errorSinJuegos: "No hay juegos disponibles en las categorías seleccionadas.",
    errorPocos: (n) => `Las categorías seleccionadas solo tienen ${n} juegos; se muestran todos los disponibles.`,
    juegos: (n) => `${n} juego${n !== 1 ? "s" : ""}`,
    minTotal: (n) => `⏱ ~${n} min total`,
    materiales: "📦 Materiales",
    fuente: (g) => `📖 Tomo ${g.tomoNum} · ${g.tomoNombre}${g.subcategoria ? ` (${g.subcategoria})` : ""} · pág. ${g.pagina}`,
    footer: "🏕️ Equipando a los que impactan vidas en campamentos 🏕️",
    disclaimerTitulo: "Importante:",
    disclaimer: "Esta aplicación es una herramienta de apoyo para planificar sesiones de juego. No sustituye los tomos físicos ni incluye su contenido. Las recomendaciones se generan únicamente en función del tiempo disponible y la cantidad de juegos que deseas realizar.",
    tabEstaciones: "🎯 Creación de Estaciones",
    tabBusqueda: "🔍 Búsqueda",
    busquedaTitulo: "Busca juegos compatibles",
    busquedaIntro: "Indica el tiempo que tienes, los tomos con los que cuentas o los materiales disponibles. Todos los filtros son opcionales y se combinan entre sí.",
    tiempoDisponible: "⏱ Tiempo disponible (min)",
    tiempoDesde: "Desde",
    tiempoHasta: "Hasta",
    tiempoDesdePlaceholder: "ej. 15",
    tiempoHastaPlaceholder: "ej. 45",
    tomosFiltro: "📚 Tomos",
    subcatFiltro: "🏷️ Subcategoría",
    subcatAyuda: "Opcional: limita los tomos que tienen subcategorías (los demás tomos no se ven afectados).",
    materialesFiltro: "📦 Materiales disponibles",
    materialesPlaceholder: "ej. pelota, cuerda, papel...",
    buscar: "🔍 Buscar juegos",
    limpiar: "✖ Limpiar filtros",
    resultados: (n) => `${n} juego${n !== 1 ? "s" : ""} compatible${n !== 1 ? "s" : ""}`,
    sinResultados: "No se encontraron juegos con los filtros indicados. Intenta ampliar el tiempo, seleccionar más tomos o usar otro material.",
  },
  en: {
    titulo: "Atmosphere-Building Games",
    subtitulo: "Recreation with Purpose · CCI Latin America",
    antesDeComenzar: "Before you begin",
    instruccionesIntro: "Before using the app, keep the following in mind:",
    instrucciones: [
      {
        emoji: "📚",
        titulo: "You must have the physical volumes.",
        texto: "The app only recommends which games to use; it does not include the content of the volumes.",
      },
      {
        emoji: "⏱️",
        titulo: "Decide how long you want to play.",
        texto: "Enter the total session length to get a suitable recommendation.",
      },
      {
        emoji: "🎲",
        titulo: "Have an idea of how many games you want to lead or play.",
        texto: "This allows the selection to better fit your planning.",
      },
      {
        emoji: "🤖",
        titulo: "What does this app do?",
        texto: "The tool analyzes your available time and suggests the combination of games that best fits the specified duration, helping you organize your session quickly and easily.",
      },
    ],
    categoria: "Category",
    todas: "All",
    todasCategorias: "🌐 All categories",
    categoriasCount: (n) => `${n} categories`,
    planifica: "Plan your activity",
    tiempoTotal: "⏱ Total time (min)",
    tiempoPlaceholder: "e.g. 30",
    numJuegos: "🎲 Number of games",
    numJuegosPlaceholder: "e.g. 5",
    generar: "🔥 Generate Games",
    generando: "✨ Generating games...",
    errorSinJuegos: "No games are available in the selected categories.",
    errorPocos: (n) => `The selected categories only have ${n} games; all available ones are shown.`,
    juegos: (n) => `${n} game${n !== 1 ? "s" : ""}`,
    minTotal: (n) => `⏱ ~${n} min total`,
    materiales: "📦 Materials",
    fuente: (g) => `📖 Volume ${g.tomoNum} · ${g.tomoNombre}${g.subcategoria ? ` (${subcatLabel(g.subcategoria, "en")})` : ""} · p. ${g.pagina}`,
    footer: "🏕️ Equipping those who impact lives at camps 🏕️",
    disclaimerTitulo: "Important:",
    disclaimer: "This app is a support tool for planning game sessions. It does not replace the physical volumes nor include their content. Recommendations are generated solely based on the available time and the number of games you want to play.",
    tabEstaciones: "🎯 Station Builder",
    tabBusqueda: "🔍 Search",
    busquedaTitulo: "Find compatible games",
    busquedaIntro: "Enter how much time you have, which volumes you own, or the materials available. All filters are optional and combine with each other.",
    tiempoDisponible: "⏱ Available time (min)",
    tiempoDesde: "From",
    tiempoHasta: "To",
    tiempoDesdePlaceholder: "e.g. 15",
    tiempoHastaPlaceholder: "e.g. 45",
    tomosFiltro: "📚 Volumes",
    subcatFiltro: "🏷️ Subcategory",
    subcatAyuda: "Optional: narrows down volumes that have subcategories (other volumes are not affected).",
    materialesFiltro: "📦 Available materials",
    materialesPlaceholder: "e.g. ball, rope, paper...",
    buscar: "🔍 Search games",
    limpiar: "✖ Clear filters",
    resultados: (n) => `${n} compatible game${n !== 1 ? "s" : ""}`,
    sinResultados: "No games were found with the selected filters. Try increasing the time, selecting more volumes, or using a different material.",
  },
};

function CCIALLogo({ size = 44 }) {
  return (
    <img src={LOGO_SRC} alt="CCI AL Logo"
      style={{ width: size, height: size, objectFit: "contain" }} />
  );
}

function Instrucciones({ t }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{
      background: C.white, borderRadius: 18,
      border: `1.5px solid ${C.border}`,
      boxShadow: "0 4px 24px rgba(26,107,85,0.09)",
      marginBottom: 24, overflow: "hidden",
    }}>
      <div onClick={() => setOpen(!open)} style={{
        display: "flex", alignItems: "center", gap: 12,
        padding: "16px 22px", cursor: "pointer", userSelect: "none",
        background: open ? C.greenLight : C.white, transition: "background 0.2s",
      }}>
        <div style={{ fontSize: 22 }}>📋</div>
        <div style={{ flex: 1, fontSize: 13, fontWeight: 800, color: C.green, letterSpacing: 1.2, textTransform: "uppercase" }}>
          {t.antesDeComenzar}
        </div>
        <div style={{
          width: 28, height: 28, borderRadius: "50%",
          background: open ? C.green : C.greenLight,
          display: "flex", alignItems: "center", justifyContent: "center",
          color: open ? C.white : C.green, fontSize: 13,
          transition: "all 0.25s", transform: open ? "rotate(180deg)" : "rotate(0deg)",
        }}>▾</div>
      </div>
      {open && (
        <div style={{ padding: "6px 22px 20px", borderTop: `1px solid ${C.border}` }}>
          <p style={{ fontSize: 13, color: C.muted, margin: "14px 0 4px" }}>
            {t.instruccionesIntro}
          </p>
          {t.instrucciones.map((item, i) => (
            <div key={i} style={{ display: "flex", gap: 12, marginTop: 14 }}>
              <div style={{ fontSize: 20, lineHeight: 1.3, flexShrink: 0 }}>{item.emoji}</div>
              <div style={{ fontSize: 13.5, lineHeight: 1.65, color: C.text }}>
                <strong>{item.titulo}</strong> {item.texto}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function GameCard({ game, index, t }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{
      background: C.white, border: `1.5px solid ${C.border}`,
      borderRadius: 14, marginBottom: 12, overflow: "hidden",
      boxShadow: "0 2px 10px rgba(26,107,85,0.07)",
      animation: "slideIn 0.4s ease both",
      animationDelay: `${Math.min(index * 0.08, 0.8)}s`,
    }}>
      <style>{`@keyframes slideIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}`}</style>
      <div onClick={() => setOpen(!open)} style={{
        display: "flex", alignItems: "center", gap: 14,
        padding: "15px 20px", cursor: "pointer", userSelect: "none",
        background: open ? C.greenLight : C.white, transition: "background 0.2s",
      }}>
        <div style={{
          minWidth: 38, height: 38, borderRadius: "50%",
          background: `linear-gradient(135deg, ${C.green}, ${C.greenDark})`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontWeight: 800, fontSize: 15, color: C.white, flexShrink: 0,
        }}>{index + 1}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 700, fontSize: 15, color: C.text }}>{game.nombre}</div>
          <div style={{ fontSize: 12, color: C.orange, marginTop: 3, fontWeight: 600 }}>⏱ {game.duracion}</div>
        </div>
        <div style={{
          width: 28, height: 28, borderRadius: "50%",
          background: open ? C.green : C.greenLight,
          display: "flex", alignItems: "center", justifyContent: "center",
          color: open ? C.white : C.green, fontSize: 13,
          transition: "all 0.25s", transform: open ? "rotate(180deg)" : "rotate(0deg)",
        }}>▾</div>
      </div>
      {open && (
        <div style={{ padding: "14px 20px 18px", borderTop: `1px solid ${C.border}` }}>
          <p style={{ color: "#555", lineHeight: 1.75, marginTop: 0, marginBottom: 14, fontSize: 14 }}>
            {game.explicacion}
          </p>
          {game.materiales && game.materiales.toLowerCase() !== "ninguno" && (
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.5, color: C.green, marginBottom: 8, textTransform: "uppercase" }}>
                {t.materiales}
              </div>
              <div style={{
                background: C.greenLight, color: C.greenDark,
                borderRadius: 10, padding: "10px 14px", fontSize: 13,
                border: `1px solid ${C.border}`, lineHeight: 1.6,
              }}>{game.materiales}</div>
            </div>
          )}
          <div style={{ fontSize: 11, color: C.muted, marginTop: 12 }}>
            {t.fuente(game)}
          </div>
        </div>
      )}
    </div>
  );
}

function Busqueda({ t, lang }) {
  const [tiempoDesde, setTiempoDesde] = useState("");
  const [tiempoHasta, setTiempoHasta] = useState("");
  const [tomos, setTomos] = useState([]);
  const [subcats, setSubcats] = useState([]); // claves "tomo||subcategoría"
  const [material, setMaterial] = useState("");

  // Subcategorías a mostrar: las de los tomos seleccionados (o de todos si no hay selección)
  const opcionesSubcat = CATEGORIAS
    .filter(cat => (tomos.length === 0 || tomos.includes(cat.id)) && SUBCATS_POR_TOMO[cat.id])
    .flatMap(cat => SUBCATS_POR_TOMO[cat.id].map(s => ({ key: `${cat.id}||${s}`, tomo: cat.id, sub: s, emoji: cat.emoji })));
  const [resultados, setResultados] = useState(null); // null = aún no se ha buscado

  const inputStyle = {
    width: "100%", background: C.offWhite,
    border: `1.5px solid ${C.border}`, borderRadius: 10,
    padding: "12px 14px", color: C.text, fontSize: 15,
    outline: "none", boxSizing: "border-box", fontFamily: "inherit",
  };

  function toggleTomo(id) {
    setResultados(null);
    const nuevos = tomos.includes(id) ? tomos.filter(c => c !== id) : [...tomos, id];
    setTomos(nuevos);
    // Descarta subcategorías de tomos que ya no están seleccionados
    if (nuevos.length > 0) setSubcats(prev => prev.filter(k => nuevos.includes(k.split("||")[0])));
  }

  function toggleSubcat(key) {
    setResultados(null);
    setSubcats(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
  }

  function limpiar() {
    setTiempoDesde(""); setTiempoHasta(""); setTomos([]); setSubcats([]); setMaterial(""); setResultados(null);
  }

  function buscar() {
    // Rango de tiempo disponible: incluye juegos cuya duración se solape con [desde, hasta]
    const desde = tiempoDesde ? parseInt(tiempoDesde) : 0;
    const hasta = tiempoHasta ? parseInt(tiempoHasta) : Infinity;
    // Equivalente a: Materiales LIKE '%' + @material + '%' (sin distinguir mayúsculas)
    const matQuery = material.trim().toLowerCase();

    const res = DATABASE.filter(g => {
      const min = parseInt(g["Duración Mínima (min)"]) || 0;
      const max = parseInt(g["Duración Máxima (min)"]) || min;
      if ((tiempoDesde || tiempoHasta) && (max < desde || min > hasta)) return false;
      if (tomos.length > 0 && !tomos.includes(g["Nombre Tomo"])) return false;
      // La subcategoría solo restringe a los tomos que tienen alguna subcategoría marcada
      const subsDelTomo = subcats.filter(k => k.startsWith(`${g["Nombre Tomo"]}||`));
      if (subsDelTomo.length > 0 && !subsDelTomo.includes(`${g["Nombre Tomo"]}||${g["Sub-Categoría"]}`)) return false;
      if (matQuery && !String(g["Materiales"] || "").toLowerCase().includes(matQuery)) return false;
      return true;
    }).map(aJuego);
    setResultados(res);
  }

  const hayFiltros = tiempoDesde || tiempoHasta || tomos.length > 0 || subcats.length > 0 || material.trim();

  return (
    <div>
      {/* Filtros */}
      <div style={{
        background: C.white, borderRadius: 18, padding: 26,
        border: `1.5px solid ${C.border}`,
        boxShadow: "0 4px 24px rgba(26,107,85,0.09)",
        marginBottom: 24,
      }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: C.green, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 8 }}>
          {t.busquedaTitulo}
        </div>
        <p style={{ fontSize: 13, color: C.muted, margin: "0 0 18px", lineHeight: 1.6 }}>
          {t.busquedaIntro}
        </p>

        <div style={{ marginBottom: 16 }}>
          <label style={{ fontSize: 12, color: C.muted, fontWeight: 600, display: "block", marginBottom: 7 }}>
            {t.tiempoDisponible}
          </label>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <div>
              <label style={{ fontSize: 11, color: C.muted, display: "block", marginBottom: 4 }}>
                {t.tiempoDesde}
              </label>
              <input type="number" min="1" value={tiempoDesde}
                onChange={e => { setTiempoDesde(e.target.value); setResultados(null); }}
                placeholder={t.tiempoDesdePlaceholder} style={inputStyle} />
            </div>
            <div>
              <label style={{ fontSize: 11, color: C.muted, display: "block", marginBottom: 4 }}>
                {t.tiempoHasta}
              </label>
              <input type="number" min="1" value={tiempoHasta}
                onChange={e => { setTiempoHasta(e.target.value); setResultados(null); }}
                placeholder={t.tiempoHastaPlaceholder} style={inputStyle} />
            </div>
          </div>
        </div>

        <div style={{ marginBottom: 16 }}>
          <label style={{ fontSize: 12, color: C.muted, fontWeight: 600, display: "block", marginBottom: 7 }}>
            {t.tomosFiltro}
          </label>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {CATEGORIAS.map(cat => {
              const activa = tomos.includes(cat.id);
              return (
                <button key={cat.id} onClick={() => toggleTomo(cat.id)} style={{
                  padding: "8px 13px", borderRadius: 20,
                  border: `1.5px solid ${activa ? C.green : C.border}`,
                  background: activa ? C.green : C.white,
                  color: activa ? C.white : C.text,
                  fontSize: 12.5, fontWeight: 700, cursor: "pointer",
                  fontFamily: "inherit", transition: "all 0.2s",
                }}>
                  {cat.emoji} {cat.label[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {opcionesSubcat.length > 0 && (
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 12, color: C.muted, fontWeight: 600, display: "block", marginBottom: 4 }}>
              {t.subcatFiltro}
            </label>
            <div style={{ fontSize: 11, color: C.muted, marginBottom: 7 }}>{t.subcatAyuda}</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {opcionesSubcat.map(op => {
                const activa = subcats.includes(op.key);
                return (
                  <button key={op.key} onClick={() => toggleSubcat(op.key)} style={{
                    padding: "6px 12px", borderRadius: 20,
                    border: `1.5px solid ${activa ? C.orange : C.border}`,
                    background: activa ? C.orange : C.white,
                    color: activa ? C.white : C.text,
                    fontSize: 12, fontWeight: 700, cursor: "pointer",
                    fontFamily: "inherit", transition: "all 0.2s",
                  }}>
                    {op.emoji} {subcatLabel(op.sub, lang)}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div style={{ marginBottom: 18 }}>
          <label style={{ fontSize: 12, color: C.muted, fontWeight: 600, display: "block", marginBottom: 7 }}>
            {t.materialesFiltro}
          </label>
          <input type="text" value={material}
            onChange={e => { setMaterial(e.target.value); setResultados(null); }}
            onKeyDown={e => { if (e.key === "Enter") buscar(); }}
            placeholder={t.materialesPlaceholder} style={inputStyle} />
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={buscar} style={{
            flex: 1, padding: "14px", borderRadius: 12, border: "none",
            background: `linear-gradient(135deg, ${C.orange}, #ffb347)`,
            color: C.white, fontSize: 15, fontWeight: 800, cursor: "pointer",
            fontFamily: "inherit", transition: "all 0.2s",
            boxShadow: "0 4px 16px rgba(244,121,32,0.38)",
          }}>
            {t.buscar}
          </button>
          {hayFiltros && (
            <button onClick={limpiar} style={{
              padding: "14px 18px", borderRadius: 12,
              border: `1.5px solid ${C.border}`, background: C.white,
              color: C.muted, fontSize: 13, fontWeight: 700, cursor: "pointer",
              fontFamily: "inherit", transition: "all 0.2s",
            }}>
              {t.limpiar}
            </button>
          )}
        </div>
      </div>

      {/* Resultados */}
      {resultados !== null && (
        resultados.length === 0 ? (
          <div style={{ background: "#fff0f0", border: "1px solid #f5c5c5", borderRadius: 12, padding: 14, color: "#c0392b", fontSize: 14 }}>
            {t.sinResultados}
          </div>
        ) : (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <div style={{ fontWeight: 700, fontSize: 14, color: C.text }}>
                {t.resultados(resultados.length)}
              </div>
            </div>
            {resultados.map((game, i) => <GameCard key={i} game={game} index={i} t={t} />)}
          </div>
        )
      )}
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState("es");
  const [view, setView] = useState("estaciones");
  const [tiempo, setTiempo] = useState("");
  const [cantidad, setCantidad] = useState("");
  const [categorias, setCategorias] = useState(CATEGORIAS.map(c => c.id));
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const t = TEXTS[lang];

  const inputStyle = {
    width: "100%", background: C.offWhite,
    border: `1.5px solid ${C.border}`, borderRadius: 10,
    padding: "12px 14px", color: C.text, fontSize: 15,
    outline: "none", boxSizing: "border-box", fontFamily: "inherit",
  };

  const todasSeleccionadas = categorias.length === CATEGORIAS.length;
  const seleccionLabel = todasSeleccionadas
    ? t.todasCategorias
    : categorias.length === 1
      ? `${CATEGORIAS.find(c => c.id === categorias[0]).emoji} ${CATEGORIAS.find(c => c.id === categorias[0]).label[lang]}`
      : t.categoriasCount(categorias.length);

  function toggleCategoria(id) {
    setGames([]); setError("");
    setCategorias(prev =>
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    );
  }

  function toggleTodas() {
    setGames([]); setError("");
    setCategorias(todasSeleccionadas ? [] : CATEGORIAS.map(c => c.id));
  }

  function generateGames() {
    if (!tiempo || !cantidad || categorias.length === 0) return;
    setLoading(true); setError(""); setGames([]);

    const pool = DATABASE.filter(g => categorias.includes(g["Nombre Tomo"]));
    if (pool.length === 0) {
      setError({ key: "sinJuegos" });
      setLoading(false);
      return;
    }

    const n = Math.min(parseInt(cantidad), pool.length);
    const targetPorJuego = parseInt(tiempo) / n;

    // Baraja el pool y prioriza juegos cuya duración promedio se acerque
    // al tiempo disponible por juego, con algo de azar para variar resultados
    const scored = pool.map(g => {
      const min = parseInt(g["Duración Mínima (min)"]) || 0;
      const max = parseInt(g["Duración Máxima (min)"]) || min;
      const promedio = (min + max) / 2 || targetPorJuego;
      return { g, min, max, promedio, score: Math.abs(promedio - targetPorJuego) + Math.random() * 8 };
    });
    scored.sort((a, b) => a.score - b.score);

    const seleccion = scored.slice(0, n).map(({ g, promedio }) => ({ ...aJuego(g), minutos: promedio }));

    if (seleccion.length < parseInt(cantidad)) {
      setError({ key: "pocos", n: pool.length });
    }
    setGames(seleccion);
    setLoading(false);
  }

  const totalMin = Math.round(games.reduce((s, g) => s + (g.minutos || 0), 0));
  const deshabilitado = loading || !tiempo || !cantidad || categorias.length === 0;

  return (
    <div style={{ minHeight: "100vh", background: C.offWhite, fontFamily: "'Segoe UI', system-ui, sans-serif" }}>

      {/* Header */}
      <div style={{ background: `linear-gradient(135deg, ${C.greenDark}, ${C.green})` }}>
        <div style={{ maxWidth: 600, margin: "0 auto", padding: "20px 20px 0" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, paddingBottom: 20 }}>
            <CCIALLogo size={48} />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 900, fontSize: 22, color: C.white, letterSpacing: 0.2 }}>
                {t.titulo}
              </div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.65)", fontWeight: 500, letterSpacing: 0.5 }}>
                {t.subtitulo}
              </div>
            </div>
            <div style={{
              display: "flex", borderRadius: 20, overflow: "hidden",
              border: "1.5px solid rgba(255,255,255,0.35)", flexShrink: 0,
            }}>
              {["es", "en"].map(l => (
                <button key={l} onClick={() => setLang(l)} style={{
                  padding: "6px 12px", border: "none", cursor: "pointer",
                  fontSize: 12, fontWeight: 800, letterSpacing: 0.5,
                  fontFamily: "inherit", transition: "all 0.2s",
                  background: lang === l ? C.white : "transparent",
                  color: lang === l ? C.greenDark : "rgba(255,255,255,0.75)",
                }}>
                  {l === "es" ? "🇪🇸 ES" : "🇺🇸 EN"}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div style={{ height: 5, background: `linear-gradient(90deg, ${C.orange}, #FFD166, ${C.orange})` }} />
      </div>

      <div style={{ maxWidth: 600, margin: "0 auto", padding: "28px 16px 48px" }}>

        {/* Navegación entre secciones */}
        <div style={{ display: "flex", gap: 10, marginBottom: 24 }}>
          {[
            { id: "estaciones", label: t.tabEstaciones },
            { id: "busqueda",   label: t.tabBusqueda },
          ].map(tab => {
            const activa = view === tab.id;
            return (
              <button key={tab.id} onClick={() => setView(tab.id)} style={{
                flex: 1, padding: "12px 10px", borderRadius: 12,
                border: `2px solid ${activa ? C.green : C.border}`,
                background: activa ? C.green : C.white,
                color: activa ? C.white : C.text,
                fontSize: 13.5, fontWeight: 800, cursor: "pointer",
                fontFamily: "inherit", transition: "all 0.2s",
                boxShadow: activa ? "0 4px 14px rgba(26,107,85,0.25)" : "none",
              }}>
                {tab.label}
              </button>
            );
          })}
        </div>

        {view === "busqueda" ? <Busqueda t={t} lang={lang} /> : <>

        {/* Instrucciones */}
        <Instrucciones t={t} />

        {/* Categorías */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: C.muted, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 10 }}>
            {t.categoria}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(130px, 1fr))", gap: 10 }}>
            <button onClick={toggleTodas} style={{
              padding: "14px 8px",
              borderRadius: 14,
              border: `2px solid ${todasSeleccionadas ? C.orange : C.border}`,
              background: todasSeleccionadas ? C.orange : C.white,
              color: todasSeleccionadas ? C.white : C.text,
              cursor: "pointer",
              transition: "all 0.2s",
              textAlign: "center",
              boxShadow: todasSeleccionadas ? "0 4px 14px rgba(244,121,32,0.3)" : "none",
            }}>
              <div style={{ fontSize: 24, marginBottom: 4 }}>🌐</div>
              <div style={{ fontSize: 13, fontWeight: 700 }}>{t.todas}</div>
            </button>
            {CATEGORIAS.map(cat => {
              const activa = categorias.includes(cat.id);
              return (
                <button key={cat.id} onClick={() => toggleCategoria(cat.id)} style={{
                  padding: "14px 8px",
                  borderRadius: 14,
                  border: `2px solid ${activa ? C.green : C.border}`,
                  background: activa ? C.green : C.white,
                  color: activa ? C.white : C.text,
                  cursor: "pointer",
                  transition: "all 0.2s",
                  textAlign: "center",
                  boxShadow: activa ? "0 4px 14px rgba(26,107,85,0.25)" : "none",
                }}>
                  <div style={{ fontSize: 24, marginBottom: 4 }}>{cat.emoji}</div>
                  <div style={{ fontSize: 13, fontWeight: 700 }}>{cat.label[lang]}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Formulario */}
        <div style={{
          background: C.white, borderRadius: 18, padding: 26,
          border: `1.5px solid ${C.border}`,
          boxShadow: "0 4px 24px rgba(26,107,85,0.09)",
          marginBottom: 24,
        }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: C.green, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 18 }}>
            {seleccionLabel} — {t.planifica}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 16 }}>
            <div>
              <label style={{ fontSize: 12, color: C.muted, fontWeight: 600, display: "block", marginBottom: 7 }}>
                {t.tiempoTotal}
              </label>
              <input type="number" min="1" value={tiempo}
                onChange={e => setTiempo(e.target.value)} placeholder={t.tiempoPlaceholder} style={inputStyle} />
            </div>
            <div>
              <label style={{ fontSize: 12, color: C.muted, fontWeight: 600, display: "block", marginBottom: 7 }}>
                {t.numJuegos}
              </label>
              <input type="number" min="1" max="20" value={cantidad}
                onChange={e => setCantidad(e.target.value)} placeholder={t.numJuegosPlaceholder} style={inputStyle} />
            </div>
          </div>

          <button onClick={generateGames} disabled={deshabilitado} style={{
            width: "100%", padding: "14px", borderRadius: 12, border: "none",
            background: deshabilitado
              ? C.border
              : `linear-gradient(135deg, ${C.orange}, #ffb347)`,
            color: deshabilitado ? C.muted : C.white,
            fontSize: 15, fontWeight: 800,
            cursor: deshabilitado ? "not-allowed" : "pointer",
            transition: "all 0.2s",
            boxShadow: deshabilitado ? "none" : "0 4px 16px rgba(244,121,32,0.38)",
          }}>
            {loading ? t.generando : t.generar}
          </button>
        </div>

        {error && (
          <div style={{ background: "#fff0f0", border: "1px solid #f5c5c5", borderRadius: 12, padding: 14, color: "#c0392b", marginBottom: 16, fontSize: 14 }}>
            {error.key === "sinJuegos" ? t.errorSinJuegos : t.errorPocos(error.n)}
          </div>
        )}

        {games.length > 0 && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <div style={{ fontWeight: 700, fontSize: 14, color: C.text }}>
                {t.juegos(games.length)} — {seleccionLabel}
              </div>
              <div style={{
                background: `linear-gradient(135deg, ${C.orange}, #ffb347)`,
                color: C.white, padding: "5px 14px", borderRadius: 20, fontSize: 12, fontWeight: 700,
              }}>{t.minTotal(totalMin)}</div>
            </div>
            {games.map((game, i) => <GameCard key={i} game={game} index={i} t={t} />)}
            <div style={{
              marginTop: 20, padding: "14px", background: C.greenLight,
              borderRadius: 12, border: `1px solid ${C.border}`,
              fontSize: 11, color: C.muted, textAlign: "center", letterSpacing: 0.5,
            }}>
              {t.footer}
            </div>
          </div>
        )}

        </>}

        {/* Disclaimer */}
        <div style={{
          marginTop: 28, padding: "14px 18px",
          background: "#fff8ef", border: "1px solid #f3ddc0",
          borderRadius: 12, fontSize: 12, lineHeight: 1.7, color: "#8a6d3b",
        }}>
          <strong>{t.disclaimerTitulo}</strong> {t.disclaimer}
        </div>
      </div>
    </div>
  );
}
