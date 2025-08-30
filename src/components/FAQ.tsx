
import { Card, CardContent } from "@/components/ui/card";
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";
import { useState } from "react";

export const FAQ = () => {
  const [openItem, setOpenItem] = useState<number | null>(null);

  const faqs = [
    {
      question: "Quais são os ingredientes dos sorvetes?",
      answer: "Utilizamos apenas ingredientes naturais e premium: leite fresco, creme de leite, açúcar cristal, frutas selecionadas e ingredientes importados como chocolate belga e pistache siciliano. Não utilizamos conservantes artificiais."
    },
    {
      question: "Vocês fazem delivery?",
      answer: "Sim! Fazemos entregas em toda a região metropolitana. O prazo de entrega é de 30-45 minutos e mantemos a temperatura ideal com embalagens térmicas especiais."
    },
    {
      question: "É possível encomendar sorvetes para festas?",
      answer: "Claro! Oferecemos serviços para eventos com cardápios personalizados, diferentes tamanhos de embalagens e até mesmo um carrinho de sorvetes para sua festa. Entre em contato para orçamentos especiais."
    },
    {
      question: "Vocês têm opções sem lactose ou veganas?",
      answer: "Sim! Temos uma linha especial de sorvetes sem lactose feitos com leite de coco e amêndoas. Também oferecemos opções veganas com bases vegetais e frutas naturais."
    },
    {
      question: "Como são armazenados os sorvetes?",
      answer: "Nossos sorvetes são armazenados em freezers profissionais a -18°C para manter a textura cremosa e os sabores intensos. Utilizamos embalagens herméticas que preservam a qualidade por até 6 meses."
    },
    {
      question: "Qual a validade dos sorvetes?",
      answer: "Nossos sorvetes artesanais têm validade de 6 meses quando mantidos adequadamente congelados. Recomendamos consumir em até 30 dias após aberto para melhor experiência de sabor."
    }
  ];

  const toggleItem = (index: number) => {
    setOpenItem(openItem === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-gradient-to-br from-background to-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <div className="flex items-center justify-center gap-2 mb-4">
            <HelpCircle className="h-6 w-6 text-primary" />
            <span className="text-primary font-medium uppercase tracking-wider text-sm">Dúvidas Frequentes</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mt-2 mb-6">
            Perguntas <span className="bg-gradient-to-r from-primary to-accent-foreground bg-clip-text text-transparent">Frequentes</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Tire suas dúvidas sobre nossos sorvetes artesanais e serviços.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <Card key={index} className="border shadow-md hover:shadow-lg transition-all duration-300 bg-card/80 backdrop-blur-sm">
              <CardContent className="p-0">
                <button
                  onClick={() => toggleItem(index)}
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-muted/50 transition-colors duration-200 rounded-lg"
                >
                  <h3 className="text-lg font-semibold text-card-foreground pr-4">
                    {faq.question}
                  </h3>
                  <div className="flex-shrink-0 transition-transform duration-200">
                    {openItem === index ? (
                      <ChevronUp className="h-5 w-5 text-primary" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-primary" />
                    )}
                  </div>
                </button>
                
                <div className={`overflow-hidden transition-all duration-300 ${
                  openItem === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                  <div className="px-6 pb-6 text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
