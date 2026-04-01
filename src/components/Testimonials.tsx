import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Marie L.",
    role: "Débarras d'appartement",
    content:
      "Service impeccable ! L'équipe est arrivée à l'heure, a travaillé efficacement et a laissé l'appartement parfaitement propre. Je recommande à 100%.",
    rating: 5,
  },
  {
    name: "Pierre D.",
    role: "Succession",
    content:
      "Dans un moment difficile suite au décès de mon père, l'équipe de Néo Débarras a fait preuve d'une grande humanité et d'un professionnalisme remarquable. Merci infiniment.",
    rating: 5,
  },
  {
    name: "Sophie M.",
    role: "Déménagement",
    content:
      "Équipe efficace et résultats impressionnants. Tout a été parfaitement organisé, du début à la fin. Les prix sont très compétitifs pour un service de cette qualité.",
    rating: 5,
  },
  {
    name: "Jean-Marc B.",
    role: "Débarras cave & grenier",
    content:
      "Ils ont vidé ma cave et mon grenier en une journée. Tri impeccable entre ce qui pouvait être recyclé, donné ou jeté. Un vrai travail de professionnels.",
    rating: 5,
  },
  {
    name: "Catherine R.",
    role: "Locaux commerciaux",
    content:
      "Intervention rapide pour vider nos anciens bureaux. Ponctualité, efficacité et rapport qualité-prix excellent. L'entreprise que je recommande sans hésiter.",
    rating: 5,
  },
  {
    name: "Laurent F.",
    role: "Débarras maison",
    content:
      "L'approche éco-responsable m'a convaincu. Ils ont pris le temps de trier et valoriser un maximum d'objets. C'est rare et très appréciable. Bravo !",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-primary-dark relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDE0djJoLTJ2LTJoMnptMCAyMHYyaC0ydi0yaDJ6bS0yMC0yMHYyaC0ydi0yaDJ6bTAgMjB2MmgtMnYtMmgyem0xMC0xMHYyaC0ydi0yaDJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-30" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-secondary-light font-semibold text-sm uppercase tracking-wider">
            Témoignages
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">
            Ce que disent{" "}
            <span className="text-secondary-light">nos clients</span>
          </h2>
          <p className="mt-4 text-lg text-white/60">
            La satisfaction de nos clients est notre plus grande fierté.
            Découvrez leurs retours d&apos;expérience.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all"
            >
              <Quote className="w-8 h-8 text-secondary/30 mb-4" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 text-secondary fill-secondary"
                  />
                ))}
              </div>
              <p className="text-white/80 leading-relaxed mb-6">
                &ldquo;{testimonial.content}&rdquo;
              </p>
              <div className="border-t border-white/10 pt-4">
                <div className="font-semibold text-white">
                  {testimonial.name}
                </div>
                <div className="text-sm text-white/50">{testimonial.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
