import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Minus, ShoppingCart, Star, Truck, Gift } from "lucide-react";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  featured?: boolean;
}

interface CartItem extends Product {
  quantity: number;
}

const products: Product[] = [
  {
    id: "1",
    name: "Chocolate Belga Premium",
    description: "Sorvete cremoso com chocolate belga 70% cacau",
    price: 15.90,
    image: "🍫",
    category: "Premium",
    rating: 5,
    featured: true
  },
  {
    id: "2",
    name: "Morango com Chantilly",
    description: "Sorvete de morango natural com chantilly artesanal",
    price: 12.90,
    image: "🍓",
    category: "Frutas",
    rating: 4.8
  },
  {
    id: "3",
    name: "Pistache Siciliano",
    description: "Sorvete de pistache importado da Sicília",
    price: 18.90,
    image: "🥜",
    category: "Premium",
    rating: 4.9,
    featured: true
  },
  {
    id: "4",
    name: "Coco Queimado",
    description: "Sorvete de coco com caramelo queimado",
    price: 13.90,
    image: "🥥",
    category: "Tradicionais",
    rating: 4.7
  },
  {
    id: "5",
    name: "Maracujá do Cerrado",
    description: "Sorvete de maracujá natural do cerrado brasileiro",
    price: 14.90,
    image: "🧡",
    category: "Frutas",
    rating: 4.6
  },
  {
    id: "6",
    name: "Doce de Leite Argentino",
    description: "Sorvete com doce de leite argentino cremoso",
    price: 16.90,
    image: "🍮",
    category: "Premium",
    rating: 4.8
  }
];

export const ProductCatalog = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos");

  const categories = ["Todos", "Premium", "Frutas", "Tradicionais"];

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === productId);
      if (existing && existing.quantity > 1) {
        return prev.map(item =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        );
      }
      return prev.filter(item => item.id !== productId);
    });
  };

  const getCartQuantity = (productId: string) => {
    const item = cart.find(item => item.id === productId);
    return item ? item.quantity : 0;
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const getShippingStatus = () => {
    const total = getTotalPrice();
    const freeShippingThreshold = 60;
    if (total >= freeShippingThreshold) {
      return { isFree: true, remaining: 0 };
    }
    return { isFree: false, remaining: freeShippingThreshold - total };
  };

  const sendToWhatsApp = () => {
    if (cart.length === 0) return;

    const phoneNumber = "5511999999999";
    const total = getTotalPrice();
    const shippingStatus = getShippingStatus();
    
    let message = "🍦 *Pedido Sorveteria Pessoa* 🍦\n\n";
    
    cart.forEach(item => {
      message += `• ${item.name}\n`;
      message += `  Quantidade: ${item.quantity}\n`;
      message += `  Preço: R$ ${(item.price * item.quantity).toFixed(2)}\n\n`;
    });
    
    message += `💰 *Subtotal: R$ ${total.toFixed(2)}*\n`;
    
    if (shippingStatus.isFree) {
      message += `🚚 *Frete: GRÁTIS* ✅\n`;
    } else {
      message += `🚚 *Frete: R$ 5,90*\n`;
      message += `💡 *Faltam apenas R$ ${shippingStatus.remaining.toFixed(2)} para frete grátis!*\n`;
    }
    
    const finalTotal = shippingStatus.isFree ? total : total + 5.90;
    message += `\n🏆 *TOTAL FINAL: R$ ${finalTotal.toFixed(2)}*\n\n`;
    message += "Gostaria de finalizar este pedido! 😋";

    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const filteredProducts = selectedCategory === "Todos" 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  const shippingStatus = getShippingStatus();

  return (
    <section id="catalog" className="py-20 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-orange-500 bg-clip-text text-transparent">
            Nosso Catálogo
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Descubra nossa seleção de sorvetes artesanais premium, feitos com ingredientes selecionados
          </p>
        </div>

        {/* Shipping Banner */}
        {cart.length > 0 && (
          <Card className={`mb-8 ${shippingStatus.isFree ? 'bg-green-500/10 border-green-500/30' : 'bg-blue-500/10 border-blue-500/30'}`}>
            <CardContent className="p-4">
              <div className="flex items-center justify-center gap-3">
                {shippingStatus.isFree ? (
                  <>
                    <Truck className="h-5 w-5 text-green-500" />
                    <span className="font-semibold text-green-600 dark:text-green-400">
                      🎉 Você ganhou frete grátis!
                    </span>
                  </>
                ) : (
                  <>
                    <Gift className="h-5 w-5 text-blue-500" />
                    <span className="font-semibold text-blue-600 dark:text-blue-400">
                      Faltam apenas R$ {shippingStatus.remaining.toFixed(2)} para frete grátis!
                    </span>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className="transition-all duration-300 hover:scale-105"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {filteredProducts.map((product, index) => (
            <Card 
              key={product.id} 
              className="group hover:shadow-2xl transition-all duration-500 hover:scale-105 bg-card/50 backdrop-blur-sm border-border/50"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader className="text-center">
                <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {product.image}
                </div>
                <div className="flex items-center justify-between mb-2">
                  <CardTitle className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {product.name}
                  </CardTitle>
                  {product.featured && (
                    <Badge className="bg-primary/20 text-primary border-primary/30">
                      Featured
                    </Badge>
                  )}
                </div>
                <div className="flex items-center justify-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`h-4 w-4 ${
                        i < Math.floor(product.rating) 
                          ? 'fill-yellow-400 text-yellow-400' 
                          : 'text-gray-600'
                      }`} 
                    />
                  ))}
                  <span className="text-sm text-muted-foreground ml-1">
                    ({product.rating})
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center mb-4 min-h-[48px]">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary">
                    R$ {product.price.toFixed(2)}
                  </span>
                  <div className="flex items-center gap-2">
                    {getCartQuantity(product.id) > 0 && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => removeFromCart(product.id)}
                        className="h-8 w-8 p-0"
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                    )}
                    {getCartQuantity(product.id) > 0 && (
                      <span className="min-w-[2rem] text-center font-bold">
                        {getCartQuantity(product.id)}
                      </span>
                    )}
                    <Button
                      size="sm"
                      onClick={() => addToCart(product)}
                      className="h-8 w-8 p-0 bg-primary hover:bg-primary/90"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Cart Summary */}
        {cart.length > 0 && (
          <div className="max-w-md mx-auto">
            <Card className="bg-primary/10 border-primary/30">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <ShoppingCart className="h-5 w-5" />
                    Seu Pedido ({getTotalItems()} {getTotalItems() === 1 ? 'item' : 'itens'})
                  </h3>
                  <span className="text-2xl font-bold text-primary">
                    R$ {getTotalPrice().toFixed(2)}
                  </span>
                </div>
                <div className="space-y-2 mb-4">
                  {cart.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span>{item.name} x{item.quantity}</span>
                      <span>R$ {(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t pt-4 mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span>Subtotal:</span>
                    <span>R$ {getTotalPrice().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Frete:</span>
                    <span className={shippingStatus.isFree ? 'text-green-500 font-semibold' : ''}>
                      {shippingStatus.isFree ? 'GRÁTIS' : 'R$ 5,90'}
                    </span>
                  </div>
                  <div className="flex justify-between font-bold text-lg pt-2 border-t">
                    <span>Total:</span>
                    <span className="text-primary">
                      R$ {(shippingStatus.isFree ? getTotalPrice() : getTotalPrice() + 5.90).toFixed(2)}
                    </span>
                  </div>
                </div>
                <Button 
                  onClick={sendToWhatsApp}
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3"
                >
                  Finalizar Pedido no WhatsApp
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </section>
  );
};
