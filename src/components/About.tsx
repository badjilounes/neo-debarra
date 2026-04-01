import { Leaf, Users, Award, Clock } from "lucide-react";

const values = [
  {
    icon: Leaf,
    title: "Éco-responsable",
    description: "Tri sélectif, recyclage et valorisation des objets. Nous minimisons notre impact environnemental.",
  },
  {
    icon: Users,
    title: "Entreprise familiale",
    description: "Une équipe soudée et dévouée qui traite chaque client comme un membre de la famille.",
  },
  {
    icon: Award,
    title: "Professionnalisme",
    description: "Un travail soigné, dans les délais, avec une garantie de satisfaction à 100%.",
  },
  {
    icon: Clock,
    title: "Réactivité",
    description: "Intervention rapide sous 24 à 48h. Devis gratuit et sans engagement.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-gray-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              À propos de nous
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900">
              Une entreprise{" "}
              <span className="text-primary">familiale et engagée</span>
            </h2>
            <p className="mt-6 text-lg text-gray-600 leading-relaxed">
              Chez Néo Débarras, nous croyons que chaque espace mérite une
              seconde chance. Notre mission est de vous aider à libérer vos
              espaces tout en respectant l&apos;environnement et les personnes.
            </p>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">
              Nous combinons professionnalisme, efficacité et respect de
              l&apos;environnement pour créer des espaces clairs, organisés et
              harmonieux, tout en offrant un service de qualité exceptionnelle à
              des prix abordables.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">500+</div>
                <div className="text-sm text-gray-500 mt-1">Missions</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">100%</div>
                <div className="text-sm text-gray-500 mt-1">Satisfaction</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">24h</div>
                <div className="text-sm text-gray-500 mt-1">Réactivité</div>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {values.map((value) => (
              <div
                key={value.title}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
