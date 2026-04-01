import { ArrowRight, Phone, Shield, Recycle } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-primary to-primary-light" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDE0djJoLTJ2LTJoMnptMCAyMHYyaC0ydi0yaDJ6bS0yMC0yMHYyaC0ydi0yaDJ6bTAgMjB2MmgtMnYtMmgyem0xMC0xMHYyaC0ydi0yaDJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-30" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white/90 px-4 py-2 rounded-full text-sm mb-8 animate-fade-in">
              <Recycle className="w-4 h-4" />
              Entreprise familiale & éco-responsable
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight animate-fade-in-up">
              Libérez vos espaces,
              <span className="block text-secondary-light mt-2">
                simplifiez votre vie
              </span>
            </h1>

            <p className="mt-6 text-lg text-white/80 max-w-xl leading-relaxed animate-fade-in-up animation-delay-200">
              Spécialistes du débarras et du déménagement, nous vous accompagnons
              avec professionnalisme et respect de l&apos;environnement. Solutions
              sur mesure pour particuliers et professionnels.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 animate-fade-in-up animation-delay-400">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 bg-secondary text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-secondary-light transition-all hover:shadow-xl hover:shadow-secondary/30 hover:-translate-y-0.5"
              >
                Demander un devis gratuit
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="tel:+33600000000"
                className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/20 transition-all border border-white/20"
              >
                <Phone className="w-5 h-5" />
                Nous appeler
              </a>
            </div>
          </div>

          <div className="hidden lg:grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10 animate-fade-in-up animation-delay-200">
                <div className="text-4xl font-bold text-white">500+</div>
                <div className="text-white/70 mt-1">Interventions réalisées</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10 animate-fade-in-up animation-delay-600">
                <div className="text-4xl font-bold text-white">100%</div>
                <div className="text-white/70 mt-1">Clients satisfaits</div>
              </div>
            </div>
            <div className="space-y-4 mt-8">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10 animate-fade-in-up animation-delay-400">
                <div className="text-4xl font-bold text-secondary-light">24h</div>
                <div className="text-white/70 mt-1">Délai d&apos;intervention</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10 animate-fade-in-up animation-delay-800">
                <Shield className="w-10 h-10 text-secondary-light mb-2" />
                <div className="text-white font-semibold">Assuré & certifié</div>
                <div className="text-white/70 text-sm mt-1">
                  Garantie de satisfaction
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
