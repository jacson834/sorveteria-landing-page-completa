
import { Button } from "@/components/ui/button";
import { ArrowRight, Star, Truck, Award } from "lucide-react";

export const Hero = () => {
  const scrollToProducts = () => {
    const element = document.getElementById("catalog");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background/95 to-muted/30">
      {/* Background com imagem real de sorvete */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=1920&h=1080&fit=crop&crop=center&auto=format&q=80"
          alt="Sorvetes artesanais"
          className="w-full h-full object-cover opacity-10 dark:opacity-5"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background/80 via-background/60 to-background/90 dark:from-background/90 dark:via-background/80 dark:to-background/95" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge de qualidade */}
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-8 animate-fade-in border border-primary/20">
            <Award className="h-4 w-4" />
            <span>Sorvetes Artesanais Premium</span>
          </div>

          {/* Título principal */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 animate-fade-in-up">
            <span className="bg-gradient-to-r from-primary via-orange-500 to-accent-foreground bg-clip-text text-transparent">
              Sorveteria
            </span>
            <br />
            <span className="text-foreground">Pessoa</span>
          </h1>

          {/* Subtítulo */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-fade-in-up leading-relaxed" style={{ animationDelay: "0.2s" }}>
            Sorvetes artesanais feitos com amor, ingredientes premium e receitas familiares tradicionais
          </p>

          {/* Avaliações */}
          <div className="flex items-center justify-center gap-2 mb-8 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="text-muted-foreground">4.9/5 • Mais de 1.000 clientes satisfeitos</span>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
            <Button 
              size="lg" 
              onClick={scrollToProducts}
              className="text-lg px-8 py-6 bg-primary hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              Ver Cardápio
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => window.open('https://wa.me/5511999999999?text=Olá! Gostaria de fazer um pedido na Sorveteria Pessoa!', '_blank')}
              className="text-lg px-8 py-6 border-2 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              <Truck className="mr-2 h-5 w-5" />
              Peça Agora
            </Button>
          </div>

          {/* Características principais */}
          <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
            <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 border shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=100&h=100&fit=crop&crop=center"
                  alt="Ingredientes naturais"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-card-foreground mb-2">100% Natural</h3>
              <p className="text-muted-foreground">Ingredientes selecionados e sem conservantes artificiais</p>
            </div>

            <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 border shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?w=100&h=100&fit=crop&crop=center"
                  alt="Receitas artesanais"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-card-foreground mb-2">Receitas Artesanais</h3>
              <p className="text-muted-foreground">Feitos à mão com técnicas tradicionais familiares</p>
            </div>

            <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 border shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=100&h=100&fit=crop&crop=center"
                  alt="Entrega rápida"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-card-foreground mb-2">Entrega Expressa</h3>
              <p className="text-muted-foreground">Levamos até você em até 30 minutos</p>
            </div>
          </div>
        </div>
      </div>

      {/* Elementos decorativos animados */}
      <div className="absolute top-20 left-10 w-20 h-20 rounded-full bg-primary/10 animate-bounce-gentle" />
      <div className="absolute bottom-32 right-16 w-16 h-16 rounded-full bg-orange-500/10 animate-bounce-gentle" style={{ animationDelay: "1s" }} />
      <div className="absolute top-1/2 left-20 w-12 h-12 rounded-full bg-accent/10 animate-bounce-gentle" style={{ animationDelay: "2s" }} />
    </section>
  );
};
