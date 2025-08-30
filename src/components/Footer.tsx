
import { Heart, Instagram, Facebook, MessageCircle, Mail } from "lucide-react";
import { Logo } from "@/components/Logo";

export const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-background border-t">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="transform scale-90">
              <Logo />
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Criando momentos doces e especiais há mais de 20 anos com sorvetes artesanais de qualidade premium.
            </p>
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center hover:bg-primary/80 transition-colors cursor-pointer">
                <Instagram className="h-5 w-5 text-primary-foreground" />
              </div>
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors cursor-pointer">
                <Facebook className="h-5 w-5 text-white" />
              </div>
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors cursor-pointer">
                <MessageCircle className="h-5 w-5 text-white" />
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-foreground">Navegação</h3>
            <ul className="space-y-2">
              <li>
                <button onClick={() => scrollToSection("hero")} className="text-muted-foreground hover:text-foreground transition-colors">
                  Início
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("about")} className="text-muted-foreground hover:text-foreground transition-colors">
                  Sobre Nós
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("flavors")} className="text-muted-foreground hover:text-foreground transition-colors">
                  Nossos Sabores
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("testimonials")} className="text-muted-foreground hover:text-foreground transition-colors">
                  Depoimentos
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("contact")} className="text-muted-foreground hover:text-foreground transition-colors">
                  Contato
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-foreground">Nossos Serviços</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>Sorvetes Artesanais</li>
              <li>Eventos Corporativos</li>
              <li>Casamentos e Festas</li>
              <li>Delivery Premium</li>
              <li>Encomendas Especiais</li>
              <li>Sabores Personalizados</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-foreground">Contato</h3>
            <div className="space-y-3 text-muted-foreground">
              <p>📍 Rua dos Sabores, 123<br />Vila Gourmet - São Paulo, SP</p>
              <p>📞 (11) 3456-7890</p>
              <p>📱 (11) 98765-4321</p>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>contato@sorveteriapessoa.com.br</span>
              </div>
              <p className="text-sm">
                <strong className="text-foreground">Horário:</strong><br />
                Seg a Sex: 9h às 18h<br />
                Sáb: 9h às 16h
              </p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <span>© 2024 Sorveteria Pessoa. Todos os direitos reservados.</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <span>Feito com</span>
              <Heart className="h-4 w-4 text-primary fill-current" />
              <span>para você</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
