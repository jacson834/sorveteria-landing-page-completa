
import { Card, CardContent } from "@/components/ui/card";
import { Camera, Heart, Star } from "lucide-react";

export const Gallery = () => {
  const galleryItems = [
    {
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800&h=600&fit=crop&crop=center",
      title: "Morango Fresh",
      description: "Morangos frescos da serra",
      gradient: "from-red-400 to-pink-500"
    },
    {
      image: "https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?w=800&h=600&fit=crop&crop=center",
      title: "Chocolate Belga",
      description: "70% cacau premium",
      gradient: "from-amber-700 to-red-600"
    },
    {
      image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&h=600&fit=crop&crop=center",
      title: "Coco Tropical",
      description: "Coco fresco ralado",
      gradient: "from-yellow-400 to-orange-500"
    },
    {
      image: "https://images.unsplash.com/photo-1488900128323-21503983a07e?w=800&h=600&fit=crop&crop=center",
      title: "Frutas Vermelhas",
      description: "Mix de berries silvestres",
      gradient: "from-purple-500 to-red-500"
    },
    {
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop&crop=center",
      title: "Pistache Siciliano",
      description: "Importado da Sicília",
      gradient: "from-green-400 to-red-400"
    },
    {
      image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=800&h=600&fit=crop&crop=center",
      title: "Doce de Leite",
      description: "Argentino cremoso",
      gradient: "from-orange-400 to-red-500"
    }
  ];

  return (
    <section id="gallery" className="py-20 bg-gradient-to-br from-muted/20 to-accent/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Camera className="h-6 w-6 text-primary" />
            <span className="text-primary font-medium uppercase tracking-wider text-sm">Galeria Visual</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mt-2 mb-6">
            Nossos <span className="bg-gradient-to-r from-primary to-accent-foreground bg-clip-text text-transparent">Sorvetes</span> em Ação
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Veja a beleza e cremosidade dos nossos sorvetes artesanais.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryItems.map((item, index) => (
            <Card key={index} className="group border shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 bg-card overflow-hidden animate-scale-in" style={{ animationDelay: `${index * 100}ms` }}>
              <CardContent className="p-0 relative">
                <div className="h-64 relative overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-300" />
                  <div className="absolute top-4 right-4 flex gap-1">
                    <Heart className="h-4 w-4 text-white/80 fill-white/60" />
                    <Star className="h-4 w-4 text-yellow-300 fill-yellow-300" />
                  </div>
                  
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                    <h3 className="text-2xl font-bold text-white mb-1">
                      {item.title}
                    </h3>
                    <p className="text-white/90 text-sm">
                      {item.description}
                    </p>
                  </div>
                </div>
                
                <div className="p-6 bg-card">
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      ⭐ 4.9/5.0
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-card/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl inline-block border">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-full overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=100&h=100&fit=crop&crop=faces" 
                  alt="Cliente feliz"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-card-foreground">Compartilhe sua experiência!</h3>
                <p className="text-muted-foreground">Marque @sorveteriapessoa nas suas fotos</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
