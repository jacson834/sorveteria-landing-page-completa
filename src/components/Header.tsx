
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/Logo";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 w-full bg-background/95 backdrop-blur-sm z-50 shadow-sm border-b border-border/50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="cursor-pointer" onClick={() => scrollToSection("hero")}>
            <Logo />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection("about")} className="text-foreground hover:text-primary transition-colors">
              Sobre
            </button>
            <button onClick={() => scrollToSection("flavors")} className="text-foreground hover:text-primary transition-colors">
              Sabores
            </button>
            <button onClick={() => scrollToSection("catalog")} className="text-foreground hover:text-primary transition-colors">
              Catálogo
            </button>
            <button onClick={() => scrollToSection("testimonials")} className="text-foreground hover:text-primary transition-colors">
              Depoimentos
            </button>
            <button onClick={() => scrollToSection("location")} className="text-foreground hover:text-primary transition-colors">
              Localização
            </button>
            <button onClick={() => scrollToSection("contact")} className="text-foreground hover:text-primary transition-colors">
              Contato
            </button>
            <Button 
              onClick={() => scrollToSection("catalog")}
              className="bg-gradient-to-r from-primary to-orange-500 hover:from-primary/90 hover:to-orange-500/90"
            >
              Peça Agora
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t pt-4">
            <div className="flex flex-col gap-4">
              <button onClick={() => scrollToSection("about")} className="text-left text-foreground hover:text-primary">
                Sobre
              </button>
              <button onClick={() => scrollToSection("flavors")} className="text-left text-foreground hover:text-primary">
                Sabores
              </button>
              <button onClick={() => scrollToSection("catalog")} className="text-left text-foreground hover:text-primary">
                Catálogo
              </button>
              <button onClick={() => scrollToSection("testimonials")} className="text-left text-foreground hover:text-primary">
                Depoimentos
              </button>
              <button onClick={() => scrollToSection("location")} className="text-left text-foreground hover:text-primary">
                Localização
              </button>
              <button onClick={() => scrollToSection("contact")} className="text-left text-foreground hover:text-primary">
                Contato
              </button>
              <Button 
                onClick={() => scrollToSection("catalog")}
                className="bg-gradient-to-r from-primary to-orange-500 hover:from-primary/90 hover:to-orange-500/90 w-fit"
              >
                Peça Agora
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};
