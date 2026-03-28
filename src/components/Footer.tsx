import { Dna } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border py-10">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <div className="flex items-center gap-2">
          <Dna className="h-5 w-5 text-primary" />
          <span className="font-bold text-gradient-neon">GenSeed</span>
        </div>
        <p className="text-xs text-muted-foreground">
          © 2026 GenSeed. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
