import { useCallback, useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiCode, FiLayers, FiZap } from "react-icons/fi";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import brandLogo from "@/assets/logo.png";
import MediaModal from "@/components/MediaModal";
import "../App.css";

const WHATSAPP = "https://wa.me/573244233288";
const INSTAGRAM = "https://www.instagram.com/axzsoftwaresolutions/";

const byName = (mods) =>
  Object.keys(mods)
    .sort()
    .map((k) => mods[k]);
const prestamosImgs = byName(import.meta.glob("/src/assets/apps/prestamos-*.webp", { eager: true, import: "default" }));
const commerceImgs = byName(import.meta.glob("/src/assets/apps/commerce-*.webp", { eager: true, import: "default" }));

const PRODUCTS = [
  {
    id: "axz-prestamos",
    eyebrow: "Gestión de cartera y recaudos",
    name: "AXZ Préstamos",
    description:
      "Clientes, préstamos, cuotas y abonos en un solo lugar. Los cobradores registran pagos en ruta y el negocio ve reportes y el cuadre diario al instante.",
    features: ["Cobros del día: por cobrar, atrasados y al día", "Plan de cuotas y registro de abonos", "Reportes, cuadre diario y cobradores en ruta"],
    video: "/media/axz-prestamos.mp4",
    poster: "/media/axz-prestamos-poster.jpg",
    images: prestamosImgs,
  },
  {
    id: "axz-commerce",
    eyebrow: "Pedidos en línea para restaurantes",
    name: "AXZ Commerce",
    description:
      "Menú digital, carrito y pedidos con datos de entrega. El negocio gestiona pedidos, productos, ventas y catálogos desde un solo panel.",
    features: ["Menú digital con fotos y precios", "Pedidos pendientes, entregados o cancelados", "Panel de ventas, productos y catálogos"],
    video: "/media/axz-commerce.mp4",
    poster: "/media/axz-commerce-poster.jpg",
    images: commerceImgs,
  },
];

const SERVICES = [
  { icon: FiCode, name: "Desarrollo web y móvil", detail: "Aplicaciones a la medida para hacer crecer tu negocio." },
  { icon: FiLayers, name: "Productos digitales", detail: "Experiencias claras y fáciles de usar, pensadas para tus clientes." },
  { icon: FiZap, name: "Automatización", detail: "Procesos más simples para que tu equipo trabaje mejor." },
];

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([en]) => {
        if (en.isIntersecting) {
          el.classList.add("is-visible");
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

/** teléfono con el video de la app; solo se reproduce cuando está en pantalla */
function PhoneVideo({ src, poster, onClick, label, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(([en]) => (en.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.2 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <button type="button" className={`phone ${className}`} onClick={onClick} aria-label={label}>
      <video ref={ref} src={src} poster={poster} muted loop playsInline preload="metadata" />
      <span className="phone__play">▶ Ver con sonido</span>
    </button>
  );
}

function Product({ p, index, open }) {
  const ref = useReveal();
  const openVideo = () => open({ type: "video", src: p.video, poster: p.poster, title: p.name });
  return (
    <article className={`product reveal ${index % 2 ? "is-reverse" : ""}`} id={p.id} ref={ref}>
      <div className="product__stage">
        <PhoneVideo src={p.video} poster={p.poster} onClick={openVideo} label={`Ver el video de ${p.name}`} />
      </div>
      <div className="product__text">
        <span className="eyebrow">{p.eyebrow}</span>
        <h3>{p.name}</h3>
        <p>{p.description}</p>
        <ul>
          {p.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <div className="actions">
          <button type="button" className="btn-solid" onClick={openVideo}>
            Ver video
          </button>
          <button type="button" className="btn-ghost" onClick={() => open({ type: "gallery", images: p.images, index: 0, title: p.name })}>
            Ver imágenes ({p.images.length})
          </button>
        </div>
      </div>
    </article>
  );
}

function Home() {
  const [media, setMedia] = useState(null);
  const close = useCallback(() => setMedia(null), []);
  const servicesRef = useReveal();

  return (
    <main className="site-shell" id="inicio">
      <header className="site-header page-container">
        <a className="brand" href="#inicio" aria-label="AXZ Software Solutions, inicio">
          <img src={brandLogo} alt="AXZ Software Solutions" />
        </a>
        <div className="header-actions">
          <a href={INSTAGRAM} target="_blank" rel="noreferrer" aria-label="Instagram" className="icon-link">
            <FaInstagram />
          </a>
          <a className="btn-ghost btn-sm" href={WHATSAPP} target="_blank" rel="noreferrer">
            Hablemos <FiArrowUpRight />
          </a>
        </div>
      </header>

      <section className="hero">
        <div className="page-container hero__grid">
          <div className="hero__text">
            <p className="eyebrow">AXZ Software Solutions</p>
            <h1>
              Ideas claras.
              <br />
              <span>Soluciones reales.</span>
            </h1>
            <p className="lead">Diseñamos y desarrollamos software para hacer crecer tu negocio. Estos son nuestros productos.</p>

            <div className="hero-apps">
              {PRODUCTS.map((p) => (
                <a key={p.id} href={`#${p.id}`} className="hero-app">
                  <span className="hero-app__name">{p.name}</span>
                  <span className="hero-app__text">{p.eyebrow}</span>
                  <span className="hero-app__arrow" aria-hidden="true">
                    →
                  </span>
                </a>
              ))}
            </div>

            <div className="actions">
              <a href="#productos" className="btn-solid">
                Ver productos
              </a>
              <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn-ghost">
                <FaWhatsapp /> Cuéntanos tu idea
              </a>
            </div>
          </div>

          <div className="hero__phones" aria-hidden="true">
            <PhoneVideo src={PRODUCTS[1].video} poster={PRODUCTS[1].poster} className="phone--back" label="" onClick={() => setMedia({ type: "video", src: PRODUCTS[1].video, poster: PRODUCTS[1].poster, title: PRODUCTS[1].name })} />
            <PhoneVideo src={PRODUCTS[0].video} poster={PRODUCTS[0].poster} className="phone--front" label="" onClick={() => setMedia({ type: "video", src: PRODUCTS[0].video, poster: PRODUCTS[0].poster, title: PRODUCTS[0].name })} />
          </div>
        </div>
      </section>

      <section className="products" id="productos">
        <div className="page-container">
          <div className="section-head">
            <span className="eyebrow">Productos</span>
            <h2>Software propio, listo para tu negocio</h2>
          </div>
          {PRODUCTS.map((p, i) => (
            <Product key={p.id} p={p} index={i} open={setMedia} />
          ))}
        </div>
      </section>

      <section className="services" id="servicios">
        <div className="page-container reveal" ref={servicesRef}>
          <div className="section-head">
            <span className="eyebrow">Servicios</span>
            <h2>También construimos el tuyo</h2>
          </div>
          <div className="service-list">
            {SERVICES.map(({ icon: Icon, name, detail }) => (
              <a className="service-item" href={WHATSAPP} target="_blank" rel="noreferrer" key={name}>
                <Icon className="service-icon" />
                <span className="service-name">{name}</span>
                <p>{detail}</p>
                <FiArrowUpRight className="service-arrow" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="site-footer" id="contacto">
        <div className="page-container">
          <div className="footer-cta">
            <span className="eyebrow">¿Tienes un proyecto?</span>
            <a href={WHATSAPP} target="_blank" rel="noreferrer">
              Hablemos <FiArrowUpRight />
            </a>
          </div>
          <div className="footer-bottom">
            <img src={brandLogo} alt="AXZ" className="footer-logo" />
            <span>© {new Date().getFullYear()} AXZ Software Solutions</span>
            <a href={INSTAGRAM} target="_blank" rel="noreferrer" aria-label="Instagram" className="icon-link">
              <FaInstagram />
            </a>
          </div>
        </div>
      </footer>

      <MediaModal media={media} onClose={close} />
    </main>
  );
}

export default Home;
