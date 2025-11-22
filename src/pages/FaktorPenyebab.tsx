import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Brain, Users, DollarSign, Home, TrendingUp, Scale } from "lucide-react";
import Tooltip from "@/components/Tooltip";
import stressImage from "@/assets/faktor-internal/stress-mental3.png";
import peerPressureImage from "@/assets/peer-pressure.jpg";

const FaktorPenyebab = () => {
  const [activeTab, setActiveTab] = useState("internal");

  return (
    <div className="min-h-screen py-12 md:py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Faktor Penyebab Perilaku Merokok
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Memahami akar penyebab mengapa seseorang mulai dan terus merokok
          </p>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="max-w-6xl mx-auto">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="internal" className="text-base">
              <Brain className="h-4 w-4 mr-2" />
              Faktor Internal
            </TabsTrigger>
            <TabsTrigger value="external" className="text-base">
              <Users className="h-4 w-4 mr-2" />
              Faktor Eksternal
            </TabsTrigger>
          </TabsList>

          {/* Internal Factors */}
          <TabsContent value="internal" className="space-y-8 animate-fade-in-up">
            <div className="grid md:grid-cols-2 gap-8 items-start">
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Brain className="h-5 w-5 text-primary" />
                      Genetik & Biologis
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-muted-foreground">
                    <p>
                      Faktor keturunan dapat mempengaruhi kecenderungan seseorang untuk merokok. Beberapa penelitian menunjukkan bahwa <Tooltip term="gen tertentu" definition="Gen yang mengatur reseptor nikotin di otak dapat membuat seseorang lebih rentan terhadap kecanduan nikotin" /> dapat membuat individu lebih rentan terhadap ketergantungan nikotin.
                    </p>
                    <p>
                      Struktur kimia otak dan sistem reward yang berbeda-beda pada setiap orang juga mempengaruhi seberapa kuat efek nikotin yang dirasakan.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Brain className="h-5 w-5 text-primary" />
                      Faktor Psikologis
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-muted-foreground">
                    <p>
                      <strong className="text-foreground">Stres dan Kecemasan:</strong> Banyak orang merokok sebagai cara untuk mengatasi stres, tekanan, atau kecemasan. Nikotin memberikan efek relaksasi sementara yang membuat perokok merasa lebih tenang.
                    </p>
                    <p>
                      <strong className="text-foreground">Depresi:</strong> Individu dengan riwayat depresi cenderung lebih mudah merokok sebagai bentuk <Tooltip term="self-medication" definition="Upaya mengobati diri sendiri dengan zat tertentu untuk mengurangi gejala psikologis" />.
                    </p>
                    <p>
                      <strong className="text-foreground">Rendahnya Harga Diri:</strong> Merokok sering dikaitkan dengan upaya untuk meningkatkan kepercayaan diri atau citra diri, terutama di kalangan remaja.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Kurang Pengetahuan tentang Risiko</CardTitle>
                  </CardHeader>
                  <CardContent className="text-muted-foreground">
                    <p>
                      Banyak orang, terutama remaja, tidak sepenuhnya memahami bahaya jangka panjang dari merokok. Minimnya informasi atau edukasi yang efektif membuat mereka menganggap remeh risiko kesehatan.
                    </p>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <img
                  src={stressImage}
                  alt="Seseorang yang mengalami stres dan kecemasan"
                  className="w-full rounded-xl shadow-lg"
                />

                <Card>
                  <CardHeader>
                    <CardTitle>Persepsi Manfaat yang Salah</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-muted-foreground">
                    <p>
                      Beberapa perokok percaya bahwa merokok dapat:
                    </p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>Meningkatkan konsentrasi dan fokus</li>
                      <li>Mengendalikan berat badan</li>
                      <li>Membantu bersosialisasi</li>
                      <li>Memberikan kenikmatan atau relaksasi</li>
                    </ul>
                    <p className="text-sm bg-warning-light p-4 rounded-lg">
                      <strong className="text-foreground">Catatan:</strong> Persepsi ini sebagian besar keliru dan tidak sebanding dengan risiko kesehatan yang sebenarnya.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Ketergantungan Fisiologis</CardTitle>
                  </CardHeader>
                  <CardContent className="text-muted-foreground">
                    <p>
                      Nikotin dalam rokok bersifat sangat adiktif. Sekali tubuh terpapar, <Tooltip term="sistem reward otak" definition="Bagian otak yang mengatur perasaan senang dan puas, yang diaktifkan oleh nikotin" /> akan terus menginginkan nikotin untuk menghindari gejala <Tooltip term="withdrawal" definition="Gejala tidak nyaman seperti gelisah, mudah marah, dan sulit konsentrasi yang muncul saat berhenti merokok" /> seperti gelisah, mudah marah, dan sulit konsentrasi.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Reflection Box */}
            <Card className="bg-accent-foreground/5 border-accent">
              <CardContent className="pt-6">
                <h3 className="text-xl font-semibold text-foreground mb-3 flex items-center gap-2">
                  💭 Refleksi Singkat
                </h3>
                <p className="text-muted-foreground text-lg italic">
                  "Dari faktor-faktor internal di atas, apakah ada yang pernah kamu rasakan atau lihat pada dirimu sendiri atau orang terdekatmu?"
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          {/* External Factors */}
          <TabsContent value="external" className="space-y-8 animate-fade-in-up">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Home className="h-5 w-5 text-primary" />
                      Pengaruh Keluarga
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-muted-foreground">
                    <p>
                      <strong className="text-foreground">Role Model Keluarga:</strong> Anak-anak yang tumbuh di lingkungan di mana orang tua atau anggota keluarga merokok cenderung meniru perilaku tersebut.
                    </p>
                    <p>
                      <strong className="text-foreground">Pola Asuh:</strong> Kurangnya pengawasan orang tua dan komunikasi terbuka tentang bahaya merokok dapat meningkatkan risiko anak mulai merokok.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-primary" />
                      Pengaruh Teman Sebaya
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-muted-foreground">
                    <p className="mb-3">
                      <strong className="text-foreground">Tekanan Sosial:</strong> Remaja sering merasa perlu merokok agar diterima dalam kelompok pertemanan. Takut dikucilkan atau dianggap "tidak gaul" menjadi motivasi kuat.
                    </p>
                    <p>
                      <strong className="text-foreground">Normalisasi Perilaku:</strong> Jika sebagian besar teman merokok, perilaku ini menjadi normal dan dapat mempengaruhi individu untuk ikut merokok.
                    </p>
                  </CardContent>
                </Card>

                <img
                  src={peerPressureImage}
                  alt="Sekelompok remaja, menggambarkan pengaruh teman sebaya"
                  className="w-full rounded-xl shadow-lg"
                />
              </div>

              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-primary" />
                      Iklan dan Media
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-muted-foreground">
                    <p>
                      Meskipun ada regulasi, industri rokok tetap menemukan cara untuk mempromosikan produknya melalui iklan terselubung, sponsorship acara, dan media sosial. Citra "keren", "maskulin", atau "dewasa" sering dikaitkan dengan merokok.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <DollarSign className="h-5 w-5 text-primary" />
                      Kondisi Sosial Ekonomi
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-muted-foreground">
                    <p>
                      <strong className="text-foreground">Stres Ekonomi:</strong> Individu dari latar belakang ekonomi rendah mungkin menggunakan rokok sebagai pelarian dari masalah finansial atau stres hidup.
                    </p>
                    <p>
                      <strong className="text-foreground">Akses Mudah:</strong> Di banyak tempat, rokok dijual dengan harga terjangkau dan mudah didapatkan, bahkan oleh anak-anak.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Akses dan Ketersediaan Rokok</CardTitle>
                  </CardHeader>
                  <CardContent className="text-muted-foreground">
                    <p>
                      <strong className="text-foreground">Penjualan Eceran:</strong> Penjualan rokok batangan memudahkan anak-anak untuk membeli dengan uang saku yang terbatas.
                    </p>
                    <p className="mt-3">
                      <strong className="text-foreground">Warung dan Minimarket:</strong> Rokok tersedia hampir di setiap sudut, membuat akses sangat mudah.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Scale className="h-5 w-5 text-primary" />
                      Kebijakan dan Regulasi
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-muted-foreground">
                    <p>
                      Lemahnya penegakan hukum terkait larangan penjualan rokok kepada anak di bawah umur dan kurangnya kawasan bebas rokok membuat perilaku merokok semakin mudah berkembang.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Reflection Box */}
            <Card className="bg-accent-foreground/5 border-accent">
              <CardContent className="pt-6">
                <h3 className="text-xl font-semibold text-foreground mb-3 flex items-center gap-2">
                  💭 Refleksi Singkat
                </h3>
                <p className="text-muted-foreground text-lg italic">
                  "Dari faktor-faktor eksternal di atas, mana yang paling sering kamu lihat di sekelilingmu? Bagaimana hal itu mempengaruhi perilaku orang-orang di sekitarmu?"
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default FaktorPenyebab;
