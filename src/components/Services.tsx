import {
  Trash2,
  Truck,
  Home,
  Heart,
  TreePine,
  Building2,
} from "lucide-react";

const services = [
  {
    icon: Trash2,
    title: "Débarras complet",
    description:
      "Débarras de meubles, encombrants, électroménager et objets divers. Nous vidons appartements, maisons, caves, greniers et garages.",
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    icon: Truck,
    title: "Déménagement",
    description:
      "Service de déménagement professionnel pour particuliers et entreprises. Prise en charge complète de A à Z, en toute sérénité.",
    color: "bg-orange-50 text-orange-600",
  },
  {
    icon: Heart,
    title: "Succession & Décès",
    description:
      "Accompagnement respectueux lors des moments difficiles. Nous gérons le débarras lié aux successions, héritages et décès avec discrétion.",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: Home,
    title: "Syndrome de Diogène",
    description:
      "Intervention spécialisée et bienveillante pour les personnes atteintes du syndrome de Diogène. Nettoyage complet et remise en état.",
    color: "bg-purple-50 text-purple-600",
  },
  {
    icon: TreePine,
    title: "Débarras végétaux & gravats",
    description:
      "Évacuation de déchets verts, végétaux, gravats et matériaux de chantier. Nous prenons en charge le tri et le recyclage.",
    color: "bg-green-50 text-green-600",
  },
  {
    icon: Building2,
    title: "Locaux professionnels",
    description:
      "Débarras de bureaux, locaux commerciaux, entrepôts et espaces professionnels. Solutions adaptées aux entreprises.",
    color: "bg-amber-50 text-amber-600",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Nos services
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900">
            Des solutions adaptées à{" "}
            <span className="text-primary">chaque situation</span>
          </h2>
          <p className="mt-4 text-lg text-gray-500">
            Que ce soit pour un débarras, un déménagement ou une situation
            particulière, notre équipe expérimentée vous accompagne avec
            professionnalisme.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="group relative bg-white rounded-2xl p-8 border border-gray-100 hover:border-primary/20 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1"
            >
              <div
                className={`w-14 h-14 rounded-xl ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
              >
                <service.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-500 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
