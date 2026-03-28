import { motion } from "framer-motion";
import { Dna, Shield, Zap, Droplets, BarChart3, Leaf } from "lucide-react";

const features = [
  {
    icon: Dna,
    title: "Engenharia Genética",
    description: "Sementes desenvolvidas com as mais avançadas técnicas de melhoramento genético.",
  },
  {
    icon: Shield,
    title: "Resistência a Pragas",
    description: "Proteção natural contra as principais pragas e doenças que afetam lavouras.",
  },
  {
    icon: Zap,
    title: "Vigor Superior",
    description: "Germinação rápida e uniforme, garantindo estande ideal desde o início.",
  },
  {
    icon: Droplets,
    title: "Tolerância à Seca",
    description: "Variedades adaptadas para produzir mesmo em condições de estresse hídrico.",
  },
  {
    icon: BarChart3,
    title: "Máximo Rendimento",
    description: "Potencial genético otimizado para entregar a maior produtividade por hectare.",
  },
  {
    icon: Leaf,
    title: "Sustentabilidade",
    description: "Menos defensivos, mais eficiência e menor impacto ambiental na sua lavoura.",
  },
];

const FeaturesSection = () => {
  return (
    <section id="tecnologia" className="relative py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">
            Tecnologia
          </p>
          <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
            Ciência a serviço do <span className="text-gradient-neon">campo</span>
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Cada semente carrega anos de pesquisa e inovação genética para transformar sua produção.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:bg-gradient-neon-subtle"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary transition-shadow group-hover:glow-green">
                <feature.icon className="h-5 w-5" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
