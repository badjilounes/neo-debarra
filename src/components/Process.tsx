import { PhoneCall, ClipboardList, Truck, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: PhoneCall,
    title: "Prise de contact",
    description: "Appelez-nous ou remplissez le formulaire. Nous échangeons sur vos besoins et contraintes.",
    step: "01",
  },
  {
    icon: ClipboardList,
    title: "Devis gratuit",
    description: "Nous évaluons le volume et la nature des objets. Devis détaillé, transparent et sans engagement.",
    step: "02",
  },
  {
    icon: Truck,
    title: "Intervention",
    description: "Notre équipe intervient à la date convenue. Débarras, tri, chargement et évacuation.",
    step: "03",
  },
  {
    icon: CheckCircle,
    title: "Nettoyage & recyclage",
    description: "Nettoyage des lieux après intervention. Les objets sont triés, recyclés ou donnés.",
    step: "04",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Notre méthode
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900">
            Un processus{" "}
            <span className="text-primary">simple et efficace</span>
          </h2>
          <p className="mt-4 text-lg text-gray-500">
            De votre premier appel jusqu&apos;à la remise des clés, nous vous
            accompagnons à chaque étape.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={step.title} className="relative">
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-primary/30 to-primary/5" />
              )}
              <div className="relative bg-gray-light rounded-2xl p-8 text-center hover:bg-accent transition-colors group">
                <div className="text-5xl font-bold text-primary/10 absolute top-4 right-6 group-hover:text-primary/20 transition-colors">
                  {step.step}
                </div>
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                  <step.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
