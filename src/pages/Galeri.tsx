import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle } from "lucide-react";
import Quiz from "@/components/Quiz";
import heroImage from "@/assets/hero-smoking.jpg";
import respiratoryImage from "@/assets/sistem-tubuh/respiratory-system.png";
import heartImage from "@/assets/sistem-tubuh/heart-system.jpg";
import stressImage from "@/assets/faktor-internal/stress-mental.jpg";
import peerPressureImage from "@/assets/peer-pressure.jpg";
import passiveSmokingImage from "@/assets/passive-smoking.jpg";

interface GalleryItem {
  image: string;
  caption: string;
  category: string;
}

const galleryItems: GalleryItem[] = [
  {
    image: heroImage,
    caption: "Asap rokok mengandung lebih dari 7.000 zat kimia berbahaya, ratusan di antaranya beracun dan sekitar 70 di antaranya dapat menyebabkan kanker.",
    category: "Bahaya Umum"
  },
  {
    image: respiratoryImage,
    caption: "Sistem pernapasan perokok mengalami kerusakan bertahap. PPOK dan kanker paru adalah konsekuensi serius dari kebiasaan merokok.",
    category: "Dampak Kesehatan"
  },
  {
    image: heartImage,
    caption: "Merokok merusak sistem kardiovaskular, meningkatkan risiko serangan jantung dan stroke hingga 2-4 kali lipat.",
    category: "Dampak Kesehatan"
  },
  {
    image: stressImage,
    caption: "Meskipun sering dianggap sebagai pereda stres, ketergantungan nikotin justru meningkatkan tingkat stres dan kecemasan jangka panjang.",
    category: "Kesehatan Mental"
  },
  {
    image: peerPressureImage,
    caption: "Tekanan dari teman sebaya adalah salah satu faktor eksternal terbesar yang mendorong remaja untuk mulai merokok.",
    category: "Faktor Eksternal"
  },
  {
    image: passiveSmokingImage,
    caption: "Perokok pasif memiliki risiko 20-30% lebih tinggi terkena kanker paru. Lindungi orang-orang di sekitarmu dari asap rokok.",
    category: "Perokok Pasif"
  }
];

const Galeri = () => {
  return (
    <div className="min-h-screen py-12 md:py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Galeri & Infografis
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Visualisasi dan dokumentasi edukatif tentang bahaya merokok
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryItems.map((item, index) => (
              <Card key={index} className="overflow-hidden hover-lift group">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.caption}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <CardContent className="pt-4">
                  <div className="inline-block px-3 py-1 bg-primary/10 rounded-full text-xs font-semibold text-primary mb-3">
                    {item.category}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.caption}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Warning Banner */}
        <div className="max-w-5xl mx-auto mb-16 animate-fade-in-up">
          <Card className="bg-gradient-to-r from-primary/90 to-primary text-primary-foreground border-0">
            <CardContent className="py-12 text-center">
              <AlertTriangle className="h-16 w-16 mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Merokok Membunuhmu
              </h2>
              <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto mb-6">
                Berhenti sekarang lebih baik daripada nanti
              </p>
              <div className="grid md:grid-cols-3 gap-6 mt-8 text-left">
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
                  <div className="text-3xl font-bold mb-2">8 juta</div>
                  <p className="text-sm opacity-90">Kematian per tahun akibat rokok di seluruh dunia</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
                  <div className="text-3xl font-bold mb-2">1,2 juta</div>
                  <p className="text-sm opacity-90">Kematian perokok pasif per tahun</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
                  <div className="text-3xl font-bold mb-2">7.000+</div>
                  <p className="text-sm opacity-90">Zat kimia berbahaya dalam satu batang rokok</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Interactive Quiz Section */}
        <div className="max-w-5xl mx-auto animate-fade-in-up">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Uji Pemahamanmu
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Seberapa baik kamu memahami bahaya merokok? Ikuti kuis interaktif ini untuk menguji pengetahuanmu
            </p>
          </div>
          <Quiz />
        </div>

        {/* Call to Action */}
        <div className="max-w-3xl mx-auto mt-16 text-center animate-fade-in-up">
          <Card className="bg-gradient-to-br from-accent/20 to-primary/10">
            <CardContent className="py-12">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                Bagikan Pengetahuan Ini
              </h3>
              <p className="text-lg text-muted-foreground mb-6">
                Bantu sebarkan kesadaran tentang bahaya merokok kepada teman dan keluargamu. Setiap orang yang kamu edukasi adalah satu langkah menuju generasi yang lebih sehat.
              </p>
              <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  Edukasi Dini
                </span>
                <span className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  Pencegahan Aktif
                </span>
                <span className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  Generasi Sehat
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Galeri;
