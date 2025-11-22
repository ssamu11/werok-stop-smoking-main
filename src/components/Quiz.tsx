import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { CheckCircle2, XCircle } from "lucide-react";

interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

const questions: Question[] = [
  {
    id: 1,
    question: "Apa penyebab utama kanker paru-paru?",
    options: [
      "Polusi udara",
      "Merokok",
      "Genetik",
      "Kurang olahraga"
    ],
    correct: 1,
    explanation: "Sekitar 85% kasus kanker paru-paru disebabkan oleh merokok. Zat karsinogenik dalam rokok merusak sel-sel paru-paru."
  },
  {
    id: 2,
    question: "Manakah yang BUKAN termasuk faktor internal penyebab merokok?",
    options: [
      "Faktor genetik",
      "Stres dan kecemasan",
      "Pengaruh teman sebaya",
      "Ketergantungan nikotin"
    ],
    correct: 2,
    explanation: "Pengaruh teman sebaya adalah faktor eksternal. Faktor internal meliputi genetik, psikologis, dan ketergantungan fisiologis."
  },
  {
    id: 3,
    question: "PPOK adalah singkatan dari:",
    options: [
      "Penyakit Paru Obat Keras",
      "Penyakit Paru Obstruktif Kronik",
      "Pneumonia Paru Obat Kompleks",
      "Penyakit Pernafasan Obstruktif Konstan"
    ],
    correct: 1,
    explanation: "PPOK (Penyakit Paru Obstruktif Kronik) adalah penyakit progresif yang menyebabkan kesulitan bernapas dan kerusakan permanen pada paru-paru."
  },
  {
    id: 4,
    question: "Berapa kali lebih tinggi risiko perokok pasif terkena kanker paru?",
    options: [
      "5-10%",
      "10-15%",
      "20-30%",
      "50-60%"
    ],
    correct: 2,
    explanation: "Perokok pasif memiliki risiko 20-30% lebih tinggi terkena kanker paru dibandingkan orang yang tidak terpapar asap rokok sama sekali."
  },
  {
    id: 5,
    question: "Apa dampak merokok terhadap sistem kardiovaskular?",
    options: [
      "Meningkatkan aliran darah",
      "Menurunkan tekanan darah",
      "Menyebabkan penyumbatan arteri",
      "Memperkuat jantung"
    ],
    correct: 2,
    explanation: "Nikotin dan zat kimia dalam rokok merusak dinding pembuluh darah, menyebabkan aterosklerosis (penyumbatan arteri) yang dapat memicu serangan jantung dan stroke."
  }
];

const Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);

  const handleAnswer = () => {
    if (selectedAnswer === null) return;

    const newAnswers = [...answers, selectedAnswer];
    setAnswers(newAnswers);

    if (selectedAnswer === questions[currentQuestion].correct) {
      setScore(score + 1);
    }

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setAnswers([]);
  };

  const getMotivationalMessage = () => {
    const percentage = (score / questions.length) * 100;
    if (percentage === 100) {
      return "🎉 Sempurna! Kamu benar-benar memahami bahaya merokok!";
    } else if (percentage >= 80) {
      return "👏 Sangat baik! Pengetahuanmu tentang bahaya merokok sudah bagus!";
    } else if (percentage >= 60) {
      return "👍 Cukup baik! Terus belajar untuk memahami lebih dalam tentang bahaya merokok.";
    } else {
      return "💪 Jangan menyerah! Pelajari lagi materi tentang bahaya merokok untuk pengetahuan yang lebih baik.";
    }
  };

  if (showResult) {
    return (
      <Card className="max-w-3xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl mb-2">Hasil Kuis</CardTitle>
          <CardDescription className="text-lg">
            Kamu menjawab {score} dari {questions.length} pertanyaan dengan benar
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center p-6 bg-primary/10 rounded-lg">
            <div className="text-5xl font-bold text-primary mb-2">
              {Math.round((score / questions.length) * 100)}%
            </div>
            <p className="text-xl text-muted-foreground">
              {getMotivationalMessage()}
            </p>
          </div>

          {/* Review Answers */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">Review Jawaban:</h3>
            {questions.map((q, index) => {
              const isCorrect = answers[index] === q.correct;
              return (
                <Card key={q.id} className={isCorrect ? "border-green-500" : "border-red-500"}>
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-3 mb-3">
                      {isCorrect ? (
                        <CheckCircle2 className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                      ) : (
                        <XCircle className="h-6 w-6 text-red-500 flex-shrink-0 mt-1" />
                      )}
                      <div className="flex-1">
                        <p className="font-semibold mb-2">{q.question}</p>
                        <p className="text-sm text-muted-foreground">
                          <strong>Jawaban kamu:</strong> {q.options[answers[index]]}
                        </p>
                        {!isCorrect && (
                          <p className="text-sm text-green-600 mt-1">
                            <strong>Jawaban benar:</strong> {q.options[q.correct]}
                          </p>
                        )}
                        <p className="text-sm text-muted-foreground mt-2 italic">
                          {q.explanation}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="flex justify-center">
            <Button onClick={resetQuiz} size="lg">
              Coba Lagi
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="max-w-3xl mx-auto">
      <CardHeader>
        <div className="flex items-center justify-between mb-2">
          <CardTitle className="text-2xl">Kuis Edukasi Bahaya Merokok</CardTitle>
          <span className="text-sm font-medium text-muted-foreground">
            Pertanyaan {currentQuestion + 1} dari {questions.length}
          </span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
          />
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="text-xl font-semibold mb-4">
            {questions[currentQuestion].question}
          </h3>
          <RadioGroup value={selectedAnswer?.toString()} onValueChange={(value) => setSelectedAnswer(parseInt(value))}>
            {questions[currentQuestion].options.map((option, index) => (
              <div key={index} className="flex items-center space-x-3 p-4 rounded-lg border border-border hover:bg-muted transition-colors">
                <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                  {option}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        <Button
          onClick={handleAnswer}
          disabled={selectedAnswer === null}
          size="lg"
          className="w-full"
        >
          {currentQuestion === questions.length - 1 ? "Lihat Hasil" : "Lanjut"}
        </Button>
      </CardContent>
    </Card>
  );
};

export default Quiz;
