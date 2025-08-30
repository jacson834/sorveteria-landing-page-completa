
import { Award, Heart, Leaf, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export const About = () => {
  const features = [
    {
      icon: Heart,
      title: "Receitas Familiares",
      description: "Tradições passadas de geração em geração, com o toque especial que faz a diferença."
    },
    {
      icon: Leaf,
      title: "Ingredientes Naturais",
      description: "Selecionamos apenas os melhores ingredientes, sem conservantes artificiais."
    },
    {
      icon: Award,
      title: "Qualidade Premium",
      description: "Padrão internacional de qualidade, reconhecido pelos melhores chefs do país."
    },
    {
      icon: Users,
      title: "Experiência Única",
      description: "Cada cliente é especial. Criamos momentos inesquecíveis através dos sabores."
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-muted/30 to-accent/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <span className="text-primary font-medium uppercase tracking-wider text-sm">Nossa História</span>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mt-2 mb-6">
            Paixão por <span className="bg-gradient-to-r from-primary to-accent-foreground bg-clip-text text-transparent">Sorvetes</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Há mais de 20 anos a Sorveteria Pessoa cria sorvetes artesanais que despertam sorrisos e criam memórias afetivas. 
            Nossa missão é transformar cada momento em uma experiência doce e especial.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <Card key={index} className="border shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-card">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent-foreground rounded-full flex items-center justify-center mx-auto mb-6">
                  <feature.icon className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold text-card-foreground mb-4">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-gradient-to-r from-primary via-primary to-accent-foreground rounded-3xl p-12 text-center text-primary-foreground">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl lg:text-4xl font-bold mb-6">Nossa Promessa</h3>
            <p className="text-xl leading-relaxed opacity-95">
              "Cada sorvete que produzimos carrega todo nosso amor pela arte da confeitaria gelada. 
              Utilizamos técnicas tradicionais combinadas com inovação para criar sabores únicos que 
              tocam o coração e despertam a alegria em cada pessoa."
            </p>
            <div className="mt-8 text-lg font-medium">
              — Maria Pessoa, Fundadora & Chef Confeiteira
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
