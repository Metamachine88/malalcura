import Image from "next/image";
import logo from "../public/Logotipo MALALCURA negro.png";
import { contact } from "./contact";
import { QuoteButton, QuoteForm } from "./quote-form";

const phoneDigits = contact.phone.replace(/\D/g, "");
const phoneHref = `tel:+${phoneDigits}`;
const whatsappHref = `https://wa.me/${phoneDigits}?text=${encodeURIComponent("Hola, me gustaría cotizar un proyecto con Malalcura.")}`;
const navigation = [
  { href: "#termopaneles", label: "Termopaneles" },
  { href: "#servicios", label: "Servicios" },
  { href: "#contacto", label: "Contacto" },
];

const services = [
  { title: "Construcción integral", photo: "casa", alt: "Casa contemporánea terminada", description: "Construimos tu casa completa, desde la obra gruesa hasta los últimos detalles." },
  { title: "Remodelaciones y mueblería", photo: "remodelacion", alt: "Equipo trabajando en la renovación de un interior", description: "Reorganizamos tus espacios e incorporamos muebles a medida según cómo los usas." },
  { title: "Instalaciones eléctricas", photo: "electricidad", alt: "Instalación eléctrica durante una obra", description: "Integramos la instalación eléctrica a la planificación de tu obra o remodelación." },
  { title: "Pisos y revestimientos", photo: "porcelanato", alt: "Colocación de un piso de porcelanato", description: "Instalamos porcelanato y revestimientos para renovar superficies interiores." },
  { title: "Pintura y terminaciones", photo: "pintura", alt: "Pintores trabajando en una habitación luminosa", description: "Preparamos y pintamos muros, con atención a los detalles de cada encuentro y remate." },
  { title: "Paisajismo y exteriores", photo: "paisajismo", alt: "Jardín con sendero frente a una casa moderna", description: "Acondicionamos jardines, accesos y exteriores para integrarlos a la vivienda." },
];

function Brand() {
  return (
    <a className="brand" href="#inicio" aria-label="Constructora Malalcura, inicio">
      <Image src={logo} alt="" className="brand-logo" unoptimized />
    </a>
  );
}

function Photo({ name, alt, sizes, priority = false }) {
  return <Image src={`/fotos/${name}.webp`} alt={alt} fill sizes={sizes} preload={priority} unoptimized />;
}

export default function Home() {
  return (
    <>
      <header className="site-header" id="inicio">
        <div className="shell header-inner">
          <Brand />
          <nav className="main-nav" aria-label="Navegación principal">
            {navigation.map(({ href, label }) => <a href={href} key={href}>{label}</a>)}
          </nav>
          <QuoteButton className="button button-dark header-cta">Cotizar proyecto</QuoteButton>
        </div>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <Photo name="hero" alt="Equipo de construcción trabajando en la estructura de una vivienda" sizes="100vw" priority />
          <div className="shell hero-inner">
            <p className="eyebrow"><span /> Constructora en Valparaíso</p>
            <h1 id="hero-title">Construimos<br />espacios para<br /><em>habitar mejor.</em></h1>
            <p className="hero-description">Especialistas en ventanas y termopaneles. También construimos tu casa completa, remodelamos y hacemos muebles a medida.</p>
            <div className="hero-actions">
              <QuoteButton className="button button-accent">Cotizar mi proyecto</QuoteButton>
              <a className="button button-outline" href="#servicios">Ver servicios</a>
            </div>
          </div>
        </section>

        <section id="termopaneles" className="specialty section-space">
          <div className="shell specialty-layout">
            <div className="specialty-photos">
              <figure className="window-photo">
                <Photo name="ventanas" alt="Instalación de una ventana corrediza" sizes="(max-width: 760px) 90vw, 46vw" />
              </figure>
              <figure className="glass-photo">
                <Photo name="fachada" alt="Trabajadores instalando una fachada de vidrio" sizes="(max-width: 760px) 38vw, 21vw" />
              </figure>
            </div>
            <div className="specialty-copy">
              <p className="eyebrow"><span /> Nuestra especialidad</p>
              <h2>Ventanas y<br />termopaneles.</h2>
              <p>Instalamos y renovamos ventanas para proyectos nuevos y viviendas existentes. Te ayudamos a elegir el tipo de apertura y la solución de vidrio adecuada para cada espacio.</p>
              <ul className="specialty-list">
                <li>Termopaneles para mejorar la aislación térmica</li>
                <li>Ventanas corredizas y soluciones a medida</li>
                <li>Instalación de cerramientos y fachadas de vidrio</li>
              </ul>
              <QuoteButton className="button button-dark">Cotizar ventanas</QuoteButton>
            </div>
          </div>
        </section>

        <section id="servicios" className="services section-space">
          <div className="shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow"><span /> Nuestros servicios</p>
                <h2>De la obra gruesa<br />al último detalle.</h2>
              </div>
              <p>Podemos tomar tu proyecto completo o encargarnos de la etapa que necesitas.</p>
            </div>
            <div className="service-grid">
              {services.map(({ title, photo, alt, description }) => (
                <article className="service-card" key={photo}>
                  <div className="service-photo">
                    <Photo name={photo} alt={alt} sizes="(max-width: 540px) 90vw, (max-width: 900px) 46vw, 31vw" />
                  </div>
                  <div className="service-copy">
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contacto" className="contact section-space">
          <div className="shell contact-layout">
            <div>
              <p className="eyebrow"><span /> Contacto</p>
              <h2>Hablemos de<br />tu proyecto.</h2>
              <p>Cuéntanos qué quieres construir, remodelar o instalar y conversemos sobre el alcance de tu proyecto.</p>
            </div>
            <address>
              <div className="contact-detail"><span>Teléfono</span><a href={phoneHref}>{contact.phone}</a></div>
              <div className="contact-detail"><span>Dirección</span><p>{contact.address}</p></div>
              <div className="contact-detail"><span>Correo electrónico</span><a href={`mailto:${contact.email}`}>{contact.email}</a></div>
              <QuoteButton className="button button-accent">Cotizar mi proyecto</QuoteButton>
            </address>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <Brand />
          <p>Valparaíso, Chile</p>
          <a href="#inicio">Volver arriba</a>
        </div>
      </footer>
      <a className="whatsapp-button" href={whatsappHref} target="_blank" rel="noopener noreferrer">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M21 11.5a9 9 0 0 1-13.2 8L3 21l1.4-4.7A9 9 0 1 1 21 11.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M8 6.8c.4-.1.7 0 .8.3l.9 2c.1.3 0 .5-.2.8l-.5.6c.7 1.3 1.8 2.4 3.2 3l.6-.7c.2-.3.4-.3.7-.2l1.9.9c.3.1.4.4.3.7-.2 1-1.1 1.7-2.1 1.6-3.6-.4-6.6-3.2-7.1-6.8-.1-1 .5-1.9 1.5-2.2Z" fill="currentColor" />
        </svg>
        WhatsApp
      </a>
      <QuoteForm />
    </>
  );
}
