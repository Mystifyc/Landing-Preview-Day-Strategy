"use client";

import { useState } from "react";

type Concept = "obsidian" | "ivory" | "crimson";

const concepts: Array<{ id: Concept; number: string; name: string }> = [
  { id: "obsidian", number: "01", name: "Obsidiana" },
  { id: "ivory", number: "02", name: "Marfil" },
  { id: "crimson", number: "03", name: "Carmesí" },
];

function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <a className="brand" href="#inicio" aria-label="Ir al inicio">
      <span className={`brand-mark ${light ? "brand-mark-light" : ""}`}>
        <img src="/brand-mark.svg" alt="" />
      </span>
      <span className="brand-copy">ESTUDIO DIGITAL</span>
    </a>
  );
}

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

function Obsidian() {
  return (
    <main className="site obsidian" id="inicio">
      <div className="orb orb-one" />
      <div className="orb orb-two" />
      <header className="nav glass-dark">
        <BrandMark light />
        <nav aria-label="Navegación principal">
          <a href="#servicios">Servicios</a>
          <a href="#metodo">Método</a>
          <a href="#contacto">Contacto</a>
        </nav>
        <a className="nav-cta" href="#contacto">Hablemos <Arrow /></a>
      </header>

      <section className="hero hero-dark">
        <div className="eyebrow"><i /> Estrategia · Marketing · Desarrollo</div>
        <h1>Convertimos ambición en <em>crecimiento digital.</em></h1>
        <p className="hero-copy">Unimos pensamiento estratégico, creatividad y tecnología para construir marcas que avanzan y experiencias que convierten.</p>
        <div className="hero-actions">
          <a className="button button-gold" href="#contacto">Cuéntanos tu reto <Arrow /></a>
          <a className="text-link" href="#servicios">Descubre cómo trabajamos ↓</a>
        </div>
        <div className="signal-card glass-dark">
          <span>Señal / 001</span>
          <strong>Estrategia que<br />se puede ejecutar.</strong>
          <div className="signal-line"><i /><i /><i /><i /><i /></div>
        </div>
      </section>

      <section className="statement glass-dark">
        <span>Una sola dirección</span>
        <p>Pensamos como consultora, diseñamos como estudio y construimos como equipo de producto.</p>
      </section>

      <section className="services-dark" id="servicios">
        <div className="section-head light-head">
          <span>01 / Capacidades</span>
          <h2>Todo lo necesario para mover tu negocio.</h2>
        </div>
        <div className="bento">
          <article className="service-card strategic glass-dark">
            <span className="service-index">01</span><span className="service-icon">◎</span>
            <h3>Estrategia digital</h3>
            <p>Posicionamiento, propuesta de valor y hoja de ruta para decidir mejor.</p>
            <small>Research · Marca · Go-to-market</small>
          </article>
          <article className="service-card marketing glass-dark">
            <span className="service-index">02</span><span className="service-icon">↗</span>
            <h3>Marketing digital</h3>
            <p>Campañas, contenidos y sistemas de adquisición pensados para crecer.</p>
            <small>Performance · Contenido · Automatización</small>
          </article>
          <article className="service-card web glass-dark">
            <span className="service-index">03</span><span className="service-icon">⌘</span>
            <h3>Desarrollo web</h3>
            <p>Sitios rápidos, claros y memorables que convierten interés en acción.</p>
            <small>UX/UI · Desarrollo · Optimización</small>
          </article>
        </div>
      </section>

      <section className="method-dark" id="metodo">
        <div className="section-head light-head">
          <span>02 / Método</span>
          <h2>Claridad antes que ruido.</h2>
        </div>
        <div className="method-track">
          {[["01","Entender","Negocio, audiencia y oportunidad."],["02","Definir","Una dirección clara y medible."],["03","Crear","Ideas, experiencias y tecnología."],["04","Evolucionar","Aprender, optimizar y escalar."]].map(([n,t,d]) => (
            <article key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></article>
          ))}
        </div>
      </section>

      <section className="cta-dark" id="contacto">
        <span className="eyebrow"><i /> Disponible para nuevos retos</span>
        <h2>Hagamos algo que<br /><em>importe.</em></h2>
        <a className="button button-gold" href="mailto:hola@tuempresa.com">hola@tuempresa.com <Arrow /></a>
      </section>
      <footer className="footer-dark"><BrandMark light /><span>© 2026 · Estrategia para avanzar</span><a href="#inicio">Volver arriba ↑</a></footer>
    </main>
  );
}

function Ivory() {
  return (
    <main className="site ivory" id="inicio">
      <header className="nav nav-ivory">
        <BrandMark />
        <nav aria-label="Navegación principal"><a href="#servicios">Servicios</a><a href="#metodo">Nosotros</a><a href="#contacto">Contacto</a></nav>
        <a className="circle-cta" href="#contacto" aria-label="Iniciar conversación"><Arrow /></a>
      </header>

      <section className="hero-ivory">
        <div className="ivory-kicker"><span>ESTUDIO / DIGITAL</span><span>BOGOTÁ — REMOTO</span></div>
        <h1>Estrategia con forma.<br /><em>Ideas con impacto.</em></h1>
        <div className="ivory-hero-bottom">
          <p>Diseñamos estrategias, campañas y productos digitales que hacen que las marcas se sientan tan claras como relevantes.</p>
          <a className="button button-wine" href="#contacto">Empecemos <Arrow /></a>
        </div>
        <div className="ivory-seal"><img src="/brand-mark.svg" alt="" /><span>IDEAS<br />QUE AVANZAN</span></div>
      </section>

      <section className="marquee" aria-label="Servicios"><span>Estrategia&nbsp; ✦ &nbsp;Marketing&nbsp; ✦ &nbsp;Web&nbsp; ✦ &nbsp;Experiencias&nbsp; ✦ &nbsp;</span></section>

      <section className="services-ivory" id="servicios">
        <div className="editorial-title"><span>(01)</span><h2>Tres disciplinas.<br />Una misma visión.</h2></div>
        <div className="editorial-services">
          {[
            ["01","Estrategia","Encontramos el ángulo que te hace relevante y trazamos una ruta que el negocio puede seguir."],
            ["02","Marketing","Convertimos esa dirección en narrativas, campañas y sistemas de crecimiento conectados."],
            ["03","Desarrollo","Llevamos la idea a experiencias digitales rápidas, intuitivas y cuidadosamente construidas."],
          ].map(([n,t,d]) => <article key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p><Arrow /></article>)}
        </div>
      </section>

      <section className="manifesto-ivory" id="metodo">
        <span>(02) / PRINCIPIO</span>
        <p>Lo nuevo no tiene que sentirse complicado. Nuestro trabajo es transformar complejidad en una <em>idea clara</em>, una experiencia simple y un resultado que se nota.</p>
      </section>

      <section className="process-ivory">
        {[["Descubrir","Hacemos las preguntas correctas."],["Enfocar","Elegimos dónde generar valor."],["Construir","Diseñamos, probamos y lanzamos."]].map(([t,d],i) => <article key={t}><span>0{i+1}</span><div><h3>{t}</h3><p>{d}</p></div></article>)}
      </section>

      <section className="cta-ivory" id="contacto">
        <div><span>¿TIENES UN RETO?</span><h2>Convirtámoslo<br />en tu siguiente<br /><em>movimiento.</em></h2></div>
        <a className="big-arrow" href="mailto:hola@tuempresa.com" aria-label="Enviar correo">↗</a>
      </section>
      <footer className="footer-ivory"><BrandMark /><span>ESTRATEGIA / MARKETING / WEB</span><span>© 2026</span></footer>
    </main>
  );
}

function Crimson() {
  return (
    <main className="site crimson" id="inicio">
      <div className="grid-overlay" />
      <header className="nav nav-crimson glass-red">
        <BrandMark light />
        <span className="live-label"><i /> DIGITAL GROWTH STUDIO</span>
        <a className="menu-pill" href="#servicios">Explorar +</a>
      </header>

      <section className="hero-crimson">
        <div className="hero-code">NUEVA SEÑAL / 2026</div>
        <h1>Diseñamos<br />lo que <em>sigue.</em></h1>
        <div className="crimson-bottom">
          <div className="crimson-note glass-red"><span>◆</span><p>ESTRATEGIA<br />QUE MUEVE</p></div>
          <p>Ideas audaces. Sistemas claros. Experiencias digitales que convierten.</p>
          <a className="button button-cream" href="#contacto">Crear juntos <Arrow /></a>
        </div>
        <div className="crimson-symbol glass-red"><img src="/brand-mark.svg" alt="" /></div>
      </section>

      <section className="ticker"><span>ESTRATEGIA — PERFORMANCE — PRODUCTO DIGITAL — EXPERIENCIAS WEB — </span></section>

      <section className="modules-crimson" id="servicios">
        <header><span>[ CAPACIDADES ]</span><h2>Una red de ideas,<br />diseño y código.</h2></header>
        <div className="module-grid">
          <article className="module module-a"><span>01</span><h3>Pensar</h3><p>Estrategia de marca y negocio para encontrar una posición propia.</p><small>INSIGHT → DIRECCIÓN</small></article>
          <article className="module module-b"><span>02</span><h3>Activar</h3><p>Campañas y contenidos que transforman atención en movimiento.</p><small>IDEA → CRECIMIENTO</small></article>
          <article className="module module-c"><span>03</span><h3>Construir</h3><p>Productos y sitios que hacen tangible toda la estrategia.</p><small>DISEÑO → TECNOLOGÍA</small></article>
          <article className="module module-d"><div className="radar"><i /><i /><b /></div><p>Una visión integral.<br />Cero silos.</p></article>
        </div>
      </section>

      <section className="system-crimson" id="metodo">
        <div className="system-copy"><span>[ SISTEMA ]</span><h2>Del ruido<br />a la señal.</h2><p>Reducimos la complejidad hasta encontrar lo esencial. Después lo hacemos imposible de ignorar.</p></div>
        <div className="system-stack">
          {[["01","Escuchar"],["02","Enfocar"],["03","Lanzar"],["04","Aprender"]].map(([n,t]) => <article key={n}><span>{n}</span><strong>{t}</strong><i>↗</i></article>)}
        </div>
      </section>

      <section className="cta-crimson" id="contacto">
        <span>TIENES UNA IDEA / NOSOTROS EL SISTEMA</span>
        <h2>Haz que<br /><em>suceda.</em></h2>
        <a href="mailto:hola@tuempresa.com">hola@tuempresa.com <Arrow /></a>
      </section>
      <footer className="footer-crimson"><BrandMark light /><span>COLOMBIA / GLOBAL</span><a href="#inicio">↑ TOP</a></footer>
    </main>
  );
}

export default function Home() {
  const [active, setActive] = useState<Concept>("obsidian");
  return (
    <>
      <aside className="concept-switcher" aria-label="Selector de concepto">
        <span className="switcher-label">Concepto</span>
        <div role="tablist" aria-label="Direcciones visuales">
          {concepts.map((concept) => (
            <button key={concept.id} role="tab" aria-selected={active === concept.id} onClick={() => { setActive(concept.id); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
              <span>{concept.number}</span>{concept.name}
            </button>
          ))}
        </div>
      </aside>
      {active === "obsidian" && <Obsidian />}
      {active === "ivory" && <Ivory />}
      {active === "crimson" && <Crimson />}
    </>
  );
}
