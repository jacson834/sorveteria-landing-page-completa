
import { useState, useEffect } from "react";
import { Clock, Users, Gift } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export const PromotionTimer = () => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 45,
    seconds: 30
  });
  const [customerCount, setCustomerCount] = useState(1247);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    // Simular incremento de clientes
    const customerTimer = setInterval(() => {
      setCustomerCount(prev => prev + Math.floor(Math.random() * 3) + 1);
    }, 30000);

    return () => {
      clearInterval(timer);
      clearInterval(customerTimer);
    };
  }, []);

  return (
    <section className="py-6 bg-gradient-to-r from-primary/20 to-orange-500/20 border-y border-primary/30">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Promoção */}
          <div className="flex items-center gap-4">
            <Gift className="h-8 w-8 text-primary animate-bounce-gentle" />
            <div>
              <h3 className="text-xl font-bold text-primary">Oferta Especial!</h3>
              <p className="text-muted-foreground">20% OFF em pedidos acima de R$ 50</p>
            </div>
          </div>

          {/* Timer */}
          <Card className="bg-primary/10 border-primary/30">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">Oferta termina em:</span>
              </div>
              <div className="flex gap-2">
                <div className="bg-primary text-primary-foreground px-3 py-1 rounded text-lg font-bold">
                  {String(timeLeft.hours).padStart(2, '0')}
                </div>
                <span className="text-primary font-bold">:</span>
                <div className="bg-primary text-primary-foreground px-3 py-1 rounded text-lg font-bold">
                  {String(timeLeft.minutes).padStart(2, '0')}
                </div>
                <span className="text-primary font-bold">:</span>
                <div className="bg-primary text-primary-foreground px-3 py-1 rounded text-lg font-bold">
                  {String(timeLeft.seconds).padStart(2, '0')}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contador de Clientes */}
          <div className="flex items-center gap-2">
            <Users className="h-6 w-6 text-primary" />
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{customerCount.toLocaleString()}</div>
              <div className="text-sm text-muted-foreground">clientes satisfeitos</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
