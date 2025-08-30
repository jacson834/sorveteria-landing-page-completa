
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, Zap } from "lucide-react";

export const Flavors = () => {
  const flavors = [
    {
      name: "Chocolate Belga Premium",
      description: "Chocolate 70% cacau importado da Bélgica com pedaços de chocolate meio amargo",
      emoji: "🍫",
      popular: true,
      gradient: "from-amber-700 to-accent-foreground"
    },
    {
      name: "Morango com Chantilly",
      description: "Morangos frescos da serra com chantilly artesanal batido na hora",
      emoji: "🍓",
      popular: false,
      gradient: "from-primary/80 to-primary"
    },
    {
      name: "Pistache Siciliano",
      description: "Pistaches importados da Sicília com toque de mel de flores silvestres",
      emoji: "🥜",
      popular: true,
      gradient: "from-green-500 to-primary"
    },
    {
      name: "Coco Queimado",
      description: "Coco fresco ralado e caramelizado com baunilha de Madagascar",
      emoji: "🥥",
      popular: false,
      gradient: "from-yellow-500 to-accent-foreground"
    },
    {
      name: "Doce de Leite Argentino",
      description: "Doce de leite cremoso importado da Argentina com flor de sal",
      emoji: "🍮",
      popular: true,
      gradient: "from-orange-500 to-primary"
    },
    {
      name: "Frutas Vermelhas",
      description: "Mix de framboesas, amoras e mirtilos com calda de frutas vermelhas",
      emoji: "🫐",
      popular: false,
      gradient: "from-primary to-accent-foreground"
    }
  ];

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="flavors" className="py-20 bg-gradient-to-br from-accent/20 via-muted/20 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <span className="text-primary font-medium uppercase tracking-wider text-sm">Nossos Sabores</span>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mt-2 mb-6">
            Sabores <span className="bg-gradient-to-r from-primary to-accent-foreground bg-clip-text text-transparent">Exclusivos</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Cada sabor é uma obra de arte criada com ingredientes premium e técnicas artesanais únicas.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {flavors.map((flavor, index) => (
            <Card key={index} className="group border shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 bg-card overflow-hidden">
              <CardContent className="p-0">
                <div className={`h-24 bg-gradient-to-r ${flavor.gradient} relative overflow-hidden`}>
                  {flavor.popular && (
                    <div className="absolute top-3 right-3 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                      <Star className="h-3 w-3 fill-current" />
                      Popular
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/10" />
                </div>
                
                <div className="p-8 relative">
                  <div className="text-6xl mb-4 text-center transform group-hover:scale-110 transition-transform duration-300">
                    {flavor.emoji}
                  </div>
                  
                  <h3 className="text-2xl font-bold text-card-foreground mb-3 text-center">
                    {flavor.name}
                  </h3>
                  
                  <p className="text-muted-foreground text-center leading-relaxed mb-6">
                    {flavor.description}
                  </p>

                  <div className="flex justify-center">
                    <Button 
                      onClick={scrollToContact}
                      className="group-hover:scale-105 transition-all duration-300"
                    >
                      <Zap className="h-4 w-4 mr-2" />
                      Experimentar
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center bg-card rounded-3xl p-12 shadow-xl border">
          <h3 className="text-3xl font-bold text-card-foreground mb-4">Sabores Sazonais</h3>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Criamos sabores especiais durante o ano inspirados nas estações e festividades. 
            Não perca nossas edições limitadas!
          </p>
          <Button 
            size="lg" 
            onClick={scrollToContact}
            className="text-lg px-8 py-6"
          >
            Receber Novidades
          </Button>
        </div>
      </div>
    </section>
  );
};
