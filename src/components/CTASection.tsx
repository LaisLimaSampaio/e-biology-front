import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const CTASection = () => {
  return (
    <section id="contato" className="relative py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-neon-subtle p-12 text-center sm:p-16"
        >
          <div className="pointer-events-none absolute -left-20 -top-20 h-60 w-60 rounded-full bg-primary/10 blur-[80px]" />
          <div className="pointer-events-none absolute -bottom-20 -right-20 h-60 w-60 rounded-full bg-secondary/10 blur-[80px]" />

          <div className="relative">
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
              Pronto para <span className="text-gradient-neon">revolucionar</span> sua lavoura?
            </h2>
            <p className="mx-auto mb-8 max-w-xl text-muted-foreground">
              Fale com nossos especialistas e descubra a semente ideal para o seu solo, clima e objetivos de produção.
            </p>
            <button className="group inline-flex items-center gap-2 rounded-lg bg-gradient-neon px-8 py-4 text-sm font-semibold text-primary-foreground transition-all hover:glow-green">
              Falar com Especialista
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
