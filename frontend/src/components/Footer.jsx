import "../styles/footer.css";

const INSTAGRAM_URL = "https://www.instagram.com/vivacebeauty.ofc/";
const INSTAGRAM_HANDLE = "@vivacebeauty.ofc";

const content = {
  pt: {
    brand: "Vivace Beauty",
    brandText:
      "Cabeleireiro e estética em Peniche com serviços de unhas de gel, pestanas, cabelo e tratamentos de beleza.",

    igTitle: "Segue-nos no Instagram",
    igText:
      "Acompanha as novidades, os trabalhos mais recentes, as promoções e as vagas na agenda.",
    igButton: "Seguir",

    contactsTitle: "Contactos",
    address: "R. do Lapadusso 28, 2520-369 Peniche",
    phone: "+351 964 326 339",

    navTitle: "Navegação",
    navHome: "Início",
    navAbout: "Sobre",
    navServices: "Serviços",
    navContact: "Contacto",

    socialsTitle: "Redes Sociais",

    seoText:
      "Salão de beleza em Peniche especializado em cabeleireiro, unhas de gel, pestanas e estética profissional. Atendimento personalizado com foco na qualidade e satisfação do cliente.",

    rights: "Todos os direitos reservados",
  },

  en: {
    brand: "Vivace Beauty",
    brandText:
      "Hair and beauty salon in Peniche offering gel nails, eyelashes, hair and beauty treatments.",

    igTitle: "Follow us on Instagram",
    igText:
      "Keep up with our news, latest work, promotions and available appointments.",
    igButton: "Follow",

    contactsTitle: "Contact",
    address: "R. do Lapadusso 28, 2520-369 Peniche",
    phone: "+351 964 326 339",

    navTitle: "Navigation",
    navHome: "Home",
    navAbout: "About",
    navServices: "Services",
    navContact: "Contact",

    socialsTitle: "Social Media",

    seoText:
      "Beauty salon in Peniche specialising in hairdressing, gel nails, eyelashes and professional aesthetics. Personalised service focused on quality and client satisfaction.",

    rights: "All rights reserved",
  },
};

function InstagramIcon({ size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function Footer({ language }) {
  const text = content[language];
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      {/* CTA INSTAGRAM */}
      <div className="section-container footer-ig">
        <div className="footer-ig-icon">
          <InstagramIcon size={28} />
        </div>
        <div className="footer-ig-text">
          <h3>{text.igTitle}</h3>
          <p>{text.igText}</p>
        </div>
        <a
          className="footer-ig-btn"
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          <InstagramIcon size={18} />
          {text.igButton} {INSTAGRAM_HANDLE}
        </a>
      </div>

      <div className="section-container footer-container">
        {/* COLUNA 1 */}
        <div className="footer-col">
          <h3>{text.brand}</h3>
          <p>{text.brandText}</p>
        </div>

        {/* COLUNA 2 */}
        <div className="footer-col">
          <h4>{text.contactsTitle}</h4>
          <p>📍 {text.address}</p>
          <p>📞 {text.phone}</p>
        </div>

        {/* COLUNA 3 */}
        <div className="footer-col">
          <h4>{text.navTitle}</h4>
          <a href="#inicio">{text.navHome}</a>
          <a href="#sobre">{text.navAbout}</a>
          <a href="#servicos">{text.navServices}</a>
          <a href="#contacto">{text.navContact}</a>
        </div>

        {/* COLUNA 4 */}
        <div className="footer-col">
          <h4>{text.socialsTitle}</h4>
          <div className="socials">
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              <InstagramIcon size={18} /> {INSTAGRAM_HANDLE}
            </a>
          </div>
        </div>
      </div>

      {/* EXTRA SEO */}
      <div className="section-container footer-seo">
        <p>{text.seoText}</p>
      </div>

      {/* COPYRIGHT */}
      <div className="footer-bottom">
        <p>
          © {year} {text.brand} — {text.rights}
        </p>
      </div>
    </footer>
  );
}

export default Footer;
