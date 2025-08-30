
import { IceCream } from "lucide-react";

export const Logo = () => {
  return (
    <div className="flex items-center gap-3">
      <div className="relative">
        <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent-foreground rounded-full flex items-center justify-center shadow-lg">
          <IceCream className="h-7 w-7 text-primary-foreground" />
        </div>
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-primary/60 rounded-full animate-pulse"></div>
      </div>
      <div className="flex flex-col">
        <span className="text-2xl font-bold bg-gradient-to-r from-primary to-accent-foreground bg-clip-text text-transparent">
          Sorveteria
        </span>
        <span className="text-lg font-semibold text-primary -mt-1">
          Pessoa
        </span>
      </div>
    </div>
  );
};
