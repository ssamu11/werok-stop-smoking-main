import { Link } from "react-router-dom";
import { Brain, Users, Heart, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import ModuleCard from "@/components/ModuleCard";
import heroImage from "@/assets/hero-smoking.png";

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Column - Text Content */}
            <div className="space-y-6 animate-fade-in-up">
              <div className="inline-block px-4 py-1.5 bg-primary/10 rounded-full text-sm font-semibold text-primary">
                WEROK
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Kenali Bahaya Merokok Sejak Dini
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                Website edukasi interaktif yang membantu kamu memahami faktor penyebab dan dampak berbahaya dari merokok. Mari bersama-sama menciptakan generasi yang lebih sehat!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button asChild size="lg" className="text-base">
                  <Link to="/faktor-penyebab">
                    Mulai dari Faktor Penyebab
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="text-base">
                  <Link to="/dampak-kesehatan">
                    Lihat Dampak Kesehatan
                  </Link>
                </Button>
              </div>
            </div>

            {/* Right Column - Image */}
            <div className="relative animate-float">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={heroImage}
                  alt="Bahaya merokok - asap rokok berbahaya"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What You'll Learn Section */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Apa yang akan kamu pelajari?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Jelajahi modul-modul edukasi yang dirancang khusus untuk memberikan pemahaman mendalam tentang bahaya merokok
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <ModuleCard
              title="Faktor Internal"
              description="Pelajari tentang genetik, psikologis, dan ketergantungan nikotin yang mempengaruhi perilaku merokok."
              icon={Brain}
              link="/faktor-penyebab"
              iconColor="text-primary"
            />
            <ModuleCard
              title="Faktor Eksternal"
              description="Pahami pengaruh keluarga, teman sebaya, iklan, dan faktor sosial ekonomi terhadap kebiasaan merokok."
              icon={Users}
              link="/faktor-penyebab"
              iconColor="text-primary"
            />
            <ModuleCard
              title="Dampak Kesehatan"
              description="Kenali dampak serius merokok terhadap sistem pernapasan, jantung, pencernaan, dan kesehatan mental."
              icon={Heart}
              link="/dampak-kesehatan"
              iconColor="text-primary"
            />
          </div>
        </div>
      </section>

      {/* Why This Matters Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-start gap-4 mb-8">
              <div className="p-3 bg-warning-light rounded-lg">
                <AlertTriangle className="h-8 w-8 text-warning" />
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Kenapa ini penting?
                </h2>
                <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <p>
                      <strong className="text-foreground">Tingginya Angka Perokok Muda:</strong> Menurut data kesehatan, banyak remaja mulai merokok di usia sekolah. Edukasi dini sangat penting untuk mencegah kebiasaan ini.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <p>
                      <strong className="text-foreground">Dampak Perokok Pasif:</strong> Tidak hanya perokok aktif, orang di sekitar perokok juga berisiko terkena penyakit serius akibat asap rokok.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <p>
                      <strong className="text-foreground">Aksesibilitas Rokok:</strong> Rokok masih mudah diakses oleh anak-anak dan remaja meskipun ada regulasi. Pemahaman yang baik dapat membantu mereka membuat keputusan yang lebih bijak.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="mt-12 p-8 bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl text-center">
              <h3 className="text-2xl font-bold text-foreground mb-3">
                Siap untuk belajar lebih dalam?
              </h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Mulai perjalanan edukasimu sekarang dan bantu sebarkan kesadaran tentang bahaya merokok
              </p>
              <Button asChild size="lg" className="text-base">
                <Link to="/faktor-penyebab">
                  Mulai Belajar Sekarang
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
