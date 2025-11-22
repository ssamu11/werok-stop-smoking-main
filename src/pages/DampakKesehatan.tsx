import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Wind, Heart, Apple, Shield, Brain, Users, AlertTriangle } from "lucide-react";
import Tooltip from "@/components/Tooltip";
import respiratoryImage from "@/assets/sistem-tubuh/respiratory-system.png";
import heartImage from "@/assets/sistem-tubuh/heart-system.jpg";
import mentalImage from "@/assets/faktor-internal/stress-mental2.png";
import passiveSmokingImage from "@/assets/passive-smoking.jpg";

const DampakKesehatan = () => {
  return (
    <div className="min-h-screen py-12 md:py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Dampak Merokok terhadap Kesehatan
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Memahami konsekuensi serius merokok terhadap berbagai sistem tubuh
          </p>
        </div>

        {/* Health Impact Timeline */}
        <div className="max-w-5xl mx-auto space-y-12">
          {/* Respiratory System */}
          <div className="animate-fade-in-up">
            <Card className="overflow-hidden">
              <div className="grid md:grid-cols-2 gap-0">
                <div className="p-6 md:p-8 space-y-4">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <Wind className="h-6 w-6 text-primary" />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                      Sistem Pernapasan
                    </h2>
                  </div>
                  <div className="space-y-3 text-muted-foreground">
                    <p>
                      <strong className="text-foreground">Kanker Paru-paru:</strong> Rokok adalah penyebab utama kanker paru. Sekitar 85% kasus kanker paru-paru terkait dengan merokok.
                    </p>
                    <p>
                      <strong className="text-foreground"><Tooltip term="PPOK" definition="Penyakit Paru Obstruktif Kronik - penyakit progresif yang menyebabkan kesulitan bernapas" />:</strong> Penyakit paru obstruktif kronik yang menyebabkan kesulitan bernapas dan kerusakan permanen pada paru-paru.
                    </p>
                    <p>
                      <strong className="text-foreground">Asma:</strong> Merokok memperburuk gejala asma dan meningkatkan frekuensi serangan.
                    </p>
                    <p>
                      <strong className="text-foreground">Infeksi Saluran Napas:</strong> Perokok lebih rentan terhadap bronkitis, pneumonia, dan infeksi pernapasan lainnya.
                    </p>
                  </div>
                </div>
                <div className="relative h-64 md:h-auto">
                  <img
                    src={respiratoryImage}
                    alt="Sistem pernapasan manusia"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
              </div>
            </Card>
          </div>

          {/* Cardiovascular System */}
          <div className="animate-fade-in-up">
            <Card className="overflow-hidden">
              <div className="grid md:grid-cols-2 gap-0">
                <div className="relative h-64 md:h-auto order-2 md:order-1">
                  <img
                    src={heartImage}
                    alt="Sistem kardiovaskular - jantung dan pembuluh darah"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 md:p-8 space-y-4 order-1 md:order-2">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <Heart className="h-6 w-6 text-primary" />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                      Sistem Kardiovaskular
                    </h2>
                  </div>
                  <div className="space-y-3 text-muted-foreground">
                    <p>
                      <strong className="text-foreground">Penyakit Jantung Koroner:</strong> Nikotin dan zat kimia dalam rokok merusak dinding pembuluh darah, menyebabkan penyempitan dan penyumbatan arteri.
                    </p>
                    <p>
                      <strong className="text-foreground">Stroke:</strong> Merokok meningkatkan risiko stroke hingga 2-4 kali lipat karena pembentukan gumpalan darah.
                    </p>
                    <p>
                      <strong className="text-foreground"><Tooltip term="Aterosklerosis" definition="Penumpukan plak di dinding arteri yang menyebabkan penyempitan dan kekakuan pembuluh darah" />:</strong> Penumpukan plak di arteri yang dapat menyebabkan serangan jantung.
                    </p>
                    <p>
                      <strong className="text-foreground">Aneurisma:</strong> Pembengkakan abnormal pada dinding pembuluh darah yang berisiko pecah.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Digestive System */}
          <div className="animate-fade-in-up">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Apple className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-2xl md:text-3xl">
                    Sistem Pencernaan
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 text-muted-foreground">
                <p>
                  <strong className="text-foreground">Kanker Mulut dan Tenggorokan:</strong> Zat karsinogenik dalam rokok meningkatkan risiko kanker di area mulut, lidah, tenggorokan, dan kerongkongan.
                </p>
                <p>
                  <strong className="text-foreground">Tukak Lambung:</strong> Merokok meningkatkan produksi asam lambung dan memperlambat penyembuhan luka pada lambung.
                </p>
                <p>
                  <strong className="text-foreground">Kanker Pankreas:</strong> Perokok memiliki risiko 2-3 kali lebih tinggi terkena kanker pankreas.
                </p>
                <p>
                  <strong className="text-foreground">Refluks Asam:</strong> Merokok melemahkan katup antara kerongkongan dan lambung, menyebabkan naiknya asam lambung.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Immune System & Physical Appearance */}
          <div className="animate-fade-in-up">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Shield className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-2xl md:text-3xl">
                    Sistem Imun & Penampilan Fisik
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4 text-muted-foreground">
                <div>
                  <p className="mb-3">
                    <strong className="text-foreground">Sistem Imun Menurun:</strong> Merokok melemahkan <Tooltip term="respons imun" definition="Kemampuan tubuh untuk melawan infeksi dan penyakit" /> tubuh, membuat perokok lebih rentan terhadap infeksi dan penyakit.
                  </p>
                  <p>
                    <strong className="text-foreground">Penyembuhan Luka Lambat:</strong> Sirkulasi darah yang buruk akibat merokok memperlambat proses penyembuhan luka dan pemulihan pasca operasi.
                  </p>
                </div>
                <div className="p-4 bg-warning-light rounded-lg">
                  <p className="font-semibold text-foreground mb-2">Dampak pada Penampilan:</p>
                  <ul className="list-disc list-inside space-y-1 ml-2">
                    <li><strong>Kulit:</strong> Penuaan dini, keriput, dan kulit kusam</li>
                    <li><strong>Rambut:</strong> Rambut rontok dan beruban lebih cepat</li>
                    <li><strong>Gigi:</strong> Perubahan warna gigi menjadi kuning atau coklat</li>
                    <li><strong>Kuku:</strong> Perubahan warna dan tekstur kuku</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Mental Health */}
          <div className="animate-fade-in-up">
            <Card className="overflow-hidden">
              <div className="grid md:grid-cols-2 gap-0">
                <div className="p-6 md:p-8 space-y-4">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <Brain className="h-6 w-6 text-primary" />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                      Kesehatan Mental
                    </h2>
                  </div>
                  <div className="space-y-3 text-muted-foreground">
                    <p>
                      <strong className="text-foreground">Stres dan Kecemasan:</strong> Meskipun perokok sering merasa rokok membantu mengurangi stres, ketergantungan nikotin justru meningkatkan tingkat stres dan kecemasan jangka panjang.
                    </p>
                    <p>
                      <strong className="text-foreground">Depresi:</strong> Ada hubungan dua arah antara merokok dan depresi - perokok lebih berisiko mengalami depresi, dan orang dengan depresi cenderung lebih sulit berhenti merokok.
                    </p>
                    <p>
                      <strong className="text-foreground">Fungsi Kognitif:</strong> Merokok dalam jangka panjang dapat mempercepat penurunan fungsi kognitif dan meningkatkan risiko demensia.
                    </p>
                  </div>
                </div>
                <div className="relative h-64 md:h-auto">
                  <img
                    src={mentalImage}
                    alt="Kesehatan mental - stres dan kecemasan"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
              </div>
            </Card>
          </div>

          {/* Passive Smoking */}
          <div className="animate-fade-in-up">
            <Card className="overflow-hidden border-2 border-primary/20">
              <div className="grid md:grid-cols-2 gap-0">
                <div className="relative h-64 md:h-auto order-2 md:order-1">
                  <img
                    src={passiveSmokingImage}
                    alt="Perokok pasif - bahaya asap rokok bagi orang lain"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 md:p-8 space-y-4 order-1 md:order-2">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <Users className="h-6 w-6 text-primary" />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                      Bahaya Perokok Pasif
                    </h2>
                  </div>
                  <div className="space-y-3 text-muted-foreground">
                    <p className="text-primary font-semibold">
                      Asap rokok tidak hanya berbahaya bagi perokok, tetapi juga bagi orang di sekitarnya!
                    </p>
                    <p>
                      <strong className="text-foreground">Kanker Paru:</strong> Perokok pasif memiliki risiko 20-30% lebih tinggi terkena kanker paru.
                    </p>
                    <p>
                      <strong className="text-foreground">Penyakit Jantung:</strong> Paparan asap rokok meningkatkan risiko penyakit jantung sebesar 25-30%.
                    </p>
                    <p>
                      <strong className="text-foreground">Dampak pada Anak:</strong> Anak-anak yang terpapar asap rokok berisiko mengalami infeksi saluran napas, asma, dan <Tooltip term="SIDS" definition="Sudden Infant Death Syndrome - kematian mendadak pada bayi tanpa sebab yang jelas" />.
                    </p>
                    <p>
                      <strong className="text-foreground">Risiko Kehamilan:</strong> Ibu hamil yang terpapar asap rokok berisiko melahirkan bayi dengan berat badan rendah atau prematur.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Warning Banner */}
          <div className="animate-fade-in-up">
            <Card className="bg-gradient-to-r from-primary/90 to-primary text-primary-foreground">
              <CardContent className="py-8 text-center">
                <AlertTriangle className="h-12 w-12 mx-auto mb-4" />
                <h3 className="text-2xl md:text-3xl font-bold mb-3">
                  Merokok Membunuhmu
                </h3>
                <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
                  Berhenti sekarang lebih baik daripada nanti. Tidak ada kata terlambat untuk memulai hidup yang lebih sehat.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Myths vs Facts */}
          <div className="animate-fade-in-up">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl md:text-3xl text-center">
                  Mitos vs Fakta tentang Merokok
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger className="text-left">
                      <span className="font-semibold">Mitos: "Rokok filter lebih aman"</span>
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      <strong className="text-foreground">Fakta:</strong> Filter tidak menghilangkan semua zat berbahaya dalam rokok. Perokok rokok filter tetap terpapar tar, nikotin, dan lebih dari 7.000 zat kimia berbahaya lainnya.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2">
                    <AccordionTrigger className="text-left">
                      <span className="font-semibold">Mitos: "Merokok membantu menurunkan berat badan"</span>
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      <strong className="text-foreground">Fakta:</strong> Meskipun nikotin dapat menekan nafsu makan, merokok membawa risiko kesehatan yang jauh lebih serius daripada manfaat penurunan berat badan yang minimal dan sementara.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-3">
                    <AccordionTrigger className="text-left">
                      <span className="font-semibold">Mitos: "Vaping atau rokok elektrik lebih aman"</span>
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      <strong className="text-foreground">Fakta:</strong> Rokok elektrik tetap mengandung nikotin dan zat kimia berbahaya lainnya. Meskipun mungkin mengandung lebih sedikit racun daripada rokok konvensional, vaping tetap tidak aman dan dapat menyebabkan kerusakan paru-paru.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-4">
                    <AccordionTrigger className="text-left">
                      <span className="font-semibold">Mitos: "Saya bisa berhenti kapan saja"</span>
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      <strong className="text-foreground">Fakta:</strong> Nikotin adalah zat yang sangat adiktif. Sebagian besar perokok mengalami kesulitan berhenti karena ketergantungan fisik dan psikologis yang kuat. Bantuan profesional seringkali diperlukan.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DampakKesehatan;
