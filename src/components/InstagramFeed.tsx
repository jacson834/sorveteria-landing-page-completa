
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Instagram, Heart, MessageCircle, ExternalLink } from "lucide-react";

interface InstagramPost {
  id: string;
  image: string;
  caption: string;
  likes: number;
  comments: number;
  date: string;
}

// Simulação de posts do Instagram com fotos reais
const mockPosts: InstagramPost[] = [
  {
    id: "1",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=400&fit=crop&crop=center",
    caption: "Morango fresquinho direto da fazenda! Quem mais ama esse sabor clássico? ❤️ #SorvetePessoa #MorangoFresh",
    likes: 156,
    comments: 23,
    date: "2h"
  },
  {
    id: "2",
    image: "https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?w=400&h=400&fit=crop&crop=center",
    caption: "Chocolate belga derretendo na boca... Pura felicidade! 😋 #ChocolateBelga #SorvetePremium",
    likes: 234,
    comments: 45,
    date: "4h"
  },
  {
    id: "3",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop&crop=center",
    caption: "Pistache siciliano: o sabor mais sofisticado da casa! Já experimentaram? 🤤 #PistacheSiciliano",
    likes: 187,
    comments: 31,
    date: "6h"
  },
  {
    id: "4",
    image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=400&h=400&fit=crop&crop=center",
    caption: "Doce de leite argentino... Impossível resistir! Quem concorda? 🙋‍♀️ #DoceDeLeite",
    likes: 298,
    comments: 52,
    date: "8h"
  },
  {
    id: "5",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&h=400&fit=crop&crop=center",
    caption: "Coco queimado: tradicional e irresistível! Nossos clientes adoram ❤️ #CocoQueimado",
    likes: 167,
    comments: 28,
    date: "1d"
  },
  {
    id: "6",
    image: "https://images.unsplash.com/photo-1488900128323-21503983a07e?w=400&h=400&fit=crop&crop=center",
    caption: "Frutas vermelhas: o sabor do verão! 🇧🇷 #FrutasVermelhas #SaborNatural",
    likes: 201,
    comments: 36,
    date: "1d"
  }
];

// Stories de clientes com fotos reais
const clientStories = [
  { 
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=faces", 
    name: "Ana", 
    text: "Melhor sorvete da cidade!",
    iceCreamImage: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=100&h=100&fit=crop&crop=center"
  },
  { 
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=faces", 
    name: "Carlos", 
    text: "Viciado no chocolate belga",
    iceCreamImage: "https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?w=100&h=100&fit=crop&crop=center"
  },
  { 
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=faces", 
    name: "Maria", 
    text: "Meu filho adora morango",
    iceCreamImage: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=100&h=100&fit=crop&crop=center"
  },
  { 
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=faces", 
    name: "João", 
    text: "Pistache é sensacional",
    iceCreamImage: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=100&h=100&fit=crop&crop=center"
  },
  { 
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=faces", 
    name: "Paula", 
    text: "Doce de leite perfeito",
    iceCreamImage: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=100&h=100&fit=crop&crop=center"
  }
];

export const InstagramFeed = () => {
  const [posts] = useState(mockPosts);

  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Instagram className="h-8 w-8 text-pink-500" />
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
              @sorvetepessoa
            </h2>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Acompanhe nossos momentos especiais e veja como nossos clientes aproveitam nossos sorvetes!
          </p>
          <Button 
            variant="outline" 
            className="mt-6 border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white"
            onClick={() => window.open('https://instagram.com/sorvetepessoa', '_blank')}
          >
            <Instagram className="h-4 w-4 mr-2" />
            Seguir no Instagram
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, index) => (
            <Card 
              key={post.id} 
              className="group hover:shadow-xl transition-all duration-500 hover:scale-105 bg-card/50 backdrop-blur-sm cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => window.open(`https://instagram.com/p/${post.id}`, '_blank')}
            >
              <CardContent className="p-0">
                <div className="aspect-square overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={post.caption}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {post.caption}
                  </p>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <Heart className="h-4 w-4 text-red-500" />
                        <span>{post.likes}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MessageCircle className="h-4 w-4" />
                        <span>{post.comments}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <span>{post.date}</span>
                      <ExternalLink className="h-3 w-3" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stories Section com fotos reais dos clientes */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-center mb-8">
            Stories dos Nossos Clientes
          </h3>
          <div className="flex gap-4 overflow-x-auto pb-4">
            {clientStories.map((story, index) => (
              <Card 
                key={index} 
                className="min-w-[220px] bg-gradient-to-br from-primary/20 to-orange-500/20 border-primary/30 cursor-pointer hover:scale-105 transition-transform"
              >
                <CardContent className="p-4 text-center">
                  <div className="flex items-center justify-center gap-2 mb-3">
                    <img 
                      src={story.image} 
                      alt={story.name}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <img 
                      src={story.iceCreamImage} 
                      alt="Sorvete"
                      className="w-8 h-8 rounded-full object-cover"
                    />
                  </div>
                  <div className="font-semibold text-primary mb-1">{story.name}</div>
                  <div className="text-sm text-muted-foreground">"{story.text}"</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
