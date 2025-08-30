
import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

export const Testimonials = () => {
  const testimonials = [
    {
      name: "Ana Carolina Silva",
      role: "Chef Confeiteira",
      content: "Os sorvetes da Sorveteria Pessoa são simplesmente excepcionais! A cremosidade e os sabores únicos fazem toda a diferença. Uso sempre em meus eventos especiais.",
      rating: 5,
      avatar: "👩‍🍳"
    },
    {
      name: "Ricardo Mendes",
      role: "Proprietário de Restaurante",
      content: "Trabalho com a Sorveteria Pessoa há 3 anos e a qualidade nunca decepciona. Meus clientes sempre elogiam a sobremesa e pedem mais. Parceria excepcional!",
      rating: 5,
      avatar: "👨‍💼"
    },
    {
      name: "Camila Rodrigues",
      role: "Mãe e Food Blogger",
      content: "Meus filhos são viciados nos sorvetes! O sabor de chocolate belga é incrível, e eu fico tranquila sabendo que são feitos com ingredientes naturais.",
      rating: 5,
      avatar: "👩‍💻"
    },
    {
      name: "João Pedro Santos",
      role: "Event Planner",
      content: "Para casamentos e eventos corporativos, sempre escolho a Sorveteria Pessoa. A apresentação é impecável e o sabor surpreende todos os convidados.",
      rating: 5,
      avatar: "🤵"
    },
    {
      name: "Luciana Costa",
      role: "Nutricionista",
      content: "Finalmente encontrei sorvetes gourmet que posso recomendar! Ingredientes de qualidade, sem excessos de conservantes. Deliciosos e mais saudáveis.",
      rating: 5,
      avatar: "👩‍⚕️"
    },
    {
      name: "Felipe Oliveira",
      role: "Sommelier",
      content: "A harmonia de sabores é perfeita! Cada sorvete tem uma complexidade que lembra os melhores vinhos. Uma experiência gastronômica única.",
      rating: 5,
      avatar: "🍷"
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-muted/20 to-accent/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <span className="text-primary font-medium uppercase tracking-wider text-sm">Depoimentos</span>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mt-2 mb-6">
            O que nossos <span className="bg-gradient-to-r from-primary to-accent-foreground bg-clip-text text-transparent">clientes</span> dizem
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A satisfação dos nossos clientes é nossa maior recompensa. Veja o que eles falam sobre nossos sorvetes.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-card">
              <CardContent className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <Quote className="h-8 w-8 text-primary/60" />
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
                
                <p className="text-muted-foreground leading-relaxed mb-6 italic">
                  "{testimonial.content}"
                </p>
                
                <div className="flex items-center gap-4">
                  <div className="text-3xl">{testimonial.avatar}</div>
                  <div>
                    <h4 className="font-bold text-card-foreground">{testimonial.name}</h4>
                    <p className="text-sm text-primary">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center bg-gradient-to-r from-primary via-primary to-accent-foreground rounded-3xl p-12 text-primary-foreground">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl lg:text-4xl font-bold mb-6">Mais de 10.000 clientes satisfeitos</h3>
            <div className="grid md:grid-cols-3 gap-8 mt-8">
              <div>
                <div className="text-4xl font-bold mb-2">4.9★</div>
                <div className="text-lg opacity-90">Avaliação Média</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">10.000+</div>
                <div className="text-lg opacity-90">Clientes Felizes</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">20+</div>
                <div className="text-lg opacity-90">Anos de Tradição</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
