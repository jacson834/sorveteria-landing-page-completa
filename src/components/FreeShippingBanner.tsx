
import { Truck, Gift } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export const FreeShippingBanner = () => {
  return (
    <section className="py-6 bg-gradient-to-r from-green-500/20 to-emerald-500/20 border-y border-green-500/30">
      <div className="container mx-auto px-4">
        <Card className="bg-green-500/10 border-green-500/30 max-w-4xl mx-auto">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-center md:text-left">
              <div className="flex items-center gap-3">
                <div className="bg-green-500 p-3 rounded-full">
                  <Truck className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-green-600 dark:text-green-400">
                    Frete Grátis
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Em pedidos acima de R$ 60
                  </p>
                </div>
              </div>

              <div className="hidden md:block w-px h-12 bg-border"></div>

              <div className="flex items-center gap-3">
                <div className="bg-primary p-3 rounded-full">
                  <Gift className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-primary">
                    Entrega Rápida
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Em até 2 horas na região
                  </p>
                </div>
              </div>

              <div className="hidden md:block w-px h-12 bg-border"></div>

              <div className="text-center">
                <div className="text-2xl font-bold text-primary">
                  Apenas R$ 5,90
                </div>
                <div className="text-sm text-muted-foreground">
                  em pedidos menores
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
