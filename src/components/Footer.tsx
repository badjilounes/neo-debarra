import { Leaf, Phone, Mail, MapPin } from "lucide-react";

const footerLinks = {
  services: [
    { label: "Débarras complet", href: "#services" },
    { label: "Déménagement", href: "#services" },
    { label: "Succession & Décès", href: "#services" },
    { label: "Syndrome de Diogène", href: "#services" },
    { label: "Végétaux & Gravats", href: "#services" },
    { label: "Locaux professionnels", href: "#services" },
  ],
  company: [
    { label: "À propos", href: "#about" },
    { label: "Notre méthode", href: "#process" },
    { label: "Avis clients", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold text-white">Néo</span>
                <span className="text-xl font-bold text-secondary">
                  {" "}
                  Débarras
                </span>
              </div>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Entreprise familiale et éco-responsable spécialisée dans le
              débarras et le déménagement. Nous simplifions votre vie avec des
              solutions sur mesure.
            </p>
            <div className="space-y-3">
              <a
                href="tel:+33600000000"
                className="flex items-center gap-3 text-gray-400 hover:text-white text-sm transition-colors"
              >
                <Phone className="w-4 h-4" />
                06 00 00 00 00
              </a>
              <a
                href="mailto:contact@neo-debarras.com"
                className="flex items-center gap-3 text-gray-400 hover:text-white text-sm transition-colors"
              >
                <Mail className="w-4 h-4" />
                contact@neo-debarras.com
              </a>
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <MapPin className="w-4 h-4" />
                Île-de-France & alentours
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-6">Nos services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-6">L&apos;entreprise</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-6">Devis gratuit</h4>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Obtenez un devis personnalisé pour votre projet de débarras ou de
              déménagement. Réponse sous 24h garantie.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center justify-center bg-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary-light transition-all text-sm"
            >
              Demander un devis
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Néo Débarras. Tous droits
            réservés.
          </p>
          <div className="flex items-center gap-6 text-sm">
            <a
              href="#"
              className="text-gray-500 hover:text-white transition-colors"
            >
              Mentions légales
            </a>
            <a
              href="#"
              className="text-gray-500 hover:text-white transition-colors"
            >
              Politique de confidentialité
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
