
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Sparkles, RefreshCw } from "lucide-react";

interface Question {
  id: number;
  question: string;
  options: { text: string; flavor: string }[];
}

const questions: Question[] = [
  {
    id: 1,
    question: "Qual é o seu sabor preferido?",
    options: [
      { text: "Doce e cremoso", flavor: "chocolate" },
      { text: "Frutado e refrescante", flavor: "frutas" },
      { text: "Exótico e diferente", flavor: "especiais" },
      { text: "Clássico e tradicional", flavor: "tradicionais" }
    ]
  },
  {
    id: 2,
    question: "Em que momento você mais consome sorvete?",
    options: [
      { text: "Sobremesa após o almoço", flavor: "chocolate" },
      { text: "Lanche da tarde", flavor: "frutas" },
      { text: "Noite assistindo filme", flavor: "especiais" },
      { text: "Qualquer hora do dia", flavor: "tradicionais" }
    ]
  },
  {
    id: 3,
    question: "Qual textura você prefere?",
    options: [
      { text: "Cremoso e denso", flavor: "chocolate" },
      { text: "Leve e aerado", flavor: "frutas" },
      { text: "Com pedaços e surpresas", flavor: "especiais" },
      { text: "Consistência clássica", flavor: "tradicionais" }
    ]
  }
];

const recommendations = {
  chocolate: {
    title: "Chocolate Belga Premium",
    description: "Perfeito para quem ama sabores intensos e cremosos!",
    emoji: "🍫"
  },
  frutas: {
    title: "Morango com Chantilly",
    description: "Ideal para quem busca frescor e leveza!",
    emoji: "🍓"
  },
  especiais: {
    title: "Pistache Siciliano",
    description: "Para paladares sofisticados que adoram exclusividade!",
    emoji: "🥜"
  },
  tradicionais: {
    title: "Doce de Leite Argentino",
    description: "Clássico irresistível que nunca sai de moda!",
    emoji: "🍮"
  }
};

export const FlavorQuiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [recommendation, setRecommendation] = useState<string>("");

  const handleAnswer = (flavor: string) => {
    const newAnswers = [...answers, flavor];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Calcular recomendação baseada nas respostas
      const flavorCount = newAnswers.reduce((acc, curr) => {
        acc[curr] = (acc[curr] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);
      
      const mostVoted = Object.entries(flavorCount).reduce((a, b) => 
        flavorCount[a[0]] > flavorCount[b[0]] ? a : b
      )[0];
      
      setRecommendation(mostVoted);
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResult(false);
    setRecommendation("");
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  if (showResult) {
    const result = recommendations[recommendation as keyof typeof recommendations];
    return (
      <section id="quiz" className="py-20 bg-gradient-to-b from-muted/20 to-background">
        <div className="container mx-auto px-4">
          <Card className="max-w-2xl mx-auto bg-gradient-to-br from-primary/10 to-orange-500/10 border-primary/30">
            <CardHeader className="text-center">
              <div className="text-6xl mb-4">{result.emoji}</div>
              <CardTitle className="text-3xl mb-2 text-primary">
                Sua Recomendação Perfeita!
              </CardTitle>
              <h3 className="text-2xl font-bold mb-2">{result.title}</h3>
              <p className="text-muted-foreground text-lg">{result.description}</p>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <div className="flex items-center justify-center gap-2 text-green-500 font-semibold">
                <Sparkles className="h-5 w-5" />
                <span>Desconto especial de 15% no seu primeiro pedido!</span>
                <Sparkles className="h-5 w-5" />
              </div>
              <div className="flex gap-4 justify-center">
                <Button 
                  onClick={() => document.getElementById('catalog')?.scrollIntoView({behavior: 'smooth'})}
                  className="bg-primary hover:bg-primary/90"
                >
                  Peça Agora
                </Button>
                <Button variant="outline" onClick={resetQuiz}>
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Refazer Quiz
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <section id="quiz" className="py-20 bg-gradient-to-b from-muted/20 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-orange-500 bg-clip-text text-transparent">
            Descubra Seu Sorvete Ideal
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Responda 3 perguntas rápidas e receba uma recomendação personalizada + desconto especial!
          </p>
        </div>

        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm font-medium text-muted-foreground">
                Pergunta {currentQuestion + 1} de {questions.length}
              </span>
              <span className="text-sm font-medium text-primary">
                {Math.round(progress)}%
              </span>
            </div>
            <Progress value={progress} className="mb-6" />
            <CardTitle className="text-2xl text-center">
              {questions[currentQuestion].question}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              {questions[currentQuestion].options.map((option, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="p-6 h-auto text-left justify-start hover:bg-primary/10 hover:border-primary transition-all duration-300"
                  onClick={() => handleAnswer(option.flavor)}
                >
                  {option.text}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
