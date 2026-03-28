import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import heroImage from "@/assets/hero-seed.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen overflow-hidden pt-20">
      {/* Background glow effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-primary/5 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-secondary/5 blur-[120px]" />
      </div>

      <div className="container relative mx-auto flex min-h-[calc(100vh-5rem)] flex-col items-center justify-center gap-12 px-6 lg:flex-row">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 text-center lg:text-left"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-medium text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            Biotecnologia de ponta
          </div>

          <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Sementes de{" "}
            <span className="text-gradient-neon">Alta Performance</span>{" "}
            Genética
          </h1>

          <p className="mb-8 max-w-lg text-lg text-muted-foreground">
            Tecnologia genética avançada para maximizar sua produtividade.
            Sementes melhoradas com resistência, vigor e rendimento superiores.
          </p>

          <div className="flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
            <button className="group flex items-center gap-2 rounded-lg bg-gradient-neon px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:glow-green">
              Explorar Catálogo
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button className="rounded-lg border border-border px-7 py-3.5 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary">
              Saiba Mais
            </button>
          </div>

          <div className="mt-10 flex items-center justify-center gap-8 lg:justify-start">
            {[
              { value: "98%", label: "Germinação" },
              { value: "+40%", label: "Produtividade" },
              { value: "150+", label: "Variedades" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-bold text-gradient-neon">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1"
        >
          <div className="relative mx-auto max-w-md lg:max-w-lg">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-neon opacity-20 blur-xl" />
            <img
              src={heroImage}
              alt="Semente geneticamente melhorada germinando"
              width={1280}
              height={720}
              className="relative rounded-2xl border border-border object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
