
import { MessageCircle, Phone, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export const WhatsAppFloat = () => {
  const [isOpen, setIsOpen] = useState(false);

  const phoneNumber = "5511999999999"; // Número do WhatsApp da sorveteria
  const message = "Olá! Gostaria de saber mais sobre os sorvetes da Sorveteria Pessoa! 🍦";

  const openWhatsApp = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const callPhone = () => {
    window.open(`tel:${phoneNumber}`, '_self');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Menu expandido */}
      <div className={`absolute bottom-16 right-0 transition-all duration-300 ${
        isOpen ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4 pointer-events-none'
      }`}>
        <div className="bg-card rounded-2xl shadow-2xl p-4 border min-w-[280px]">
          <div className="mb-4">
            <h3 className="font-bold text-card-foreground mb-1">Entre em contato!</h3>
            <p className="text-sm text-muted-foreground">Como podemos te ajudar hoje?</p>
          </div>
          
          <div className="space-y-2">
            <Button 
              onClick={openWhatsApp}
              className="w-full bg-green-500 hover:bg-green-600 text-white flex items-center gap-3 justify-start p-3 h-auto"
            >
              <MessageCircle className="h-5 w-5" />
              <div className="text-left">
                <div className="font-medium">WhatsApp</div>
                <div className="text-xs text-green-100">Resposta rápida</div>
              </div>
            </Button>
            
            <Button 
              onClick={callPhone}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white flex items-center gap-3 justify-start p-3 h-auto"
            >
              <Phone className="h-5 w-5" />
              <div className="text-left">
                <div className="font-medium">Ligar agora</div>
                <div className="text-xs text-blue-100">Atendimento direto</div>
              </div>
            </Button>
          </div>
        </div>
      </div>

      {/* Botão principal */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        className={`h-14 w-14 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 ${
          isOpen 
            ? 'bg-muted hover:bg-muted/80' 
            : 'bg-gradient-to-r from-primary to-accent-foreground hover:from-primary/80 hover:to-accent-foreground/80 animate-pulse-glow'
        }`}
      >
        {isOpen ? (
          <X className="h-6 w-6 text-foreground" />
        ) : (
          <MessageCircle className="h-6 w-6 text-primary-foreground" />
        )}
      </Button>

      {/* Indicador de mensagem */}
      {!isOpen && (
        <div className="absolute -top-1 -right-1 h-4 w-4 bg-green-500 rounded-full border-2 border-background animate-bounce-gentle">
          <div className="h-full w-full bg-green-400 rounded-full animate-ping"></div>
        </div>
      )}
    </div>
  );
};
