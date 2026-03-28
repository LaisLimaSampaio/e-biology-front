import { motion } from "framer-motion";
import { Dna, FlaskConical, Scissors, Sprout, Shield, TrendingUp, Zap, Leaf, Bug, Droplets } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface Technology {
  icon: React.ElementType;
  name: string;
  tagline: string;
  description: string;
  howItWorks: string;
  benefits: { icon: React.ElementType; text: string }[];
  color: "primary" | "secondary" | "accent";
}

const technologies: Technology[] = [
  {
    icon: Sprout,
    name: "Híbrido",
    tagline: "Cruzamento seletivo de alto desempenho",
    description:
      "A hibridização é uma técnica clássica de melhoramento genético que cruza duas linhagens parentais com características desejáveis para gerar uma progênie superior — o chamado vigor híbrido (heterose).",
    howItWorks:
      "Duas linhagens puras e geneticamente distintas são cruzadas de forma controlada. A primeira geração (F1) apresenta vigor híbrido, resultando em plantas mais produtivas, uniformes e adaptadas do que qualquer um dos pais isoladamente.",
    benefits: [
      { icon: TrendingUp, text: "Aumento de até 30% na produtividade" },
      { icon: Shield, text: "Maior uniformidade no campo" },
      { icon: Zap, text: "Melhor adaptação a diferentes ambientes" },
      { icon: Leaf, text: "Ciclo de desenvolvimento mais previsível" },
    ],
    color: "primary",
  },
  {
    icon: FlaskConical,
    name: "OGM (Organismo Geneticamente Modificado)",
    tagline: "Engenharia genética com genes de outras espécies",
    description:
      "Os OGMs são organismos cujo material genético foi alterado pela inserção de genes de outras espécies, conferindo características que não seriam possíveis por cruzamentos naturais, como resistência a herbicidas ou produção de proteínas inseticidas.",
    howItWorks:
      "Genes específicos de bactérias, vírus ou outros organismos são isolados e inseridos no DNA da planta por meio de técnicas como biobalística ou Agrobacterium. A planta modificada expressa a nova proteína, adquirindo a característica desejada.",
    benefits: [
      { icon: Bug, text: "Resistência a insetos (tecnologia Bt)" },
      { icon: Droplets, text: "Tolerância a herbicidas (RR, Liberty)" },
      { icon: TrendingUp, text: "Redução de custos com defensivos" },
      { icon: Shield, text: "Proteção contínua contra pragas" },
    ],
    color: "secondary",
  },
  {
    icon: Scissors,
    name: "CRISPR-Cas9",
    tagline: "Edição genômica de precisão",
    description:
      "CRISPR-Cas9 é a mais avançada ferramenta de edição genética disponível. Ela permite modificar genes específicos da própria planta com altíssima precisão, sem necessidade de inserir DNA de outras espécies — acelerando drasticamente o melhoramento vegetal.",
    howItWorks:
      "Uma molécula-guia de RNA direciona a enzima Cas9 até o ponto exato do DNA que se deseja editar. A enzima corta a dupla fita e o mecanismo natural de reparo da célula introduz a alteração desejada — como desativar um gene que causa suscetibilidade a doenças.",
    benefits: [
      { icon: Dna, text: "Precisão absoluta na edição de genes" },
      { icon: Zap, text: "Desenvolvimento 5x mais rápido que métodos tradicionais" },
      { icon: Leaf, text: "Sem inserção de DNA externo (não-transgênico)" },
      { icon: Shield, text: "Resistência a doenças e estresse hídrico" },
    ],
    color: "primary",
  },
];

const colorMap = {
  primary: {
    border: "border-primary/20",
    bg: "bg-primary/5",
    text: "text-primary",
    glow: "glow-green",
    iconBg: "bg-primary/10",
    badgeBg: "bg-primary/10",
    badgeText: "text-primary",
  },
  secondary: {
    border: "border-secondary/20",
    bg: "bg-secondary/5",
    text: "text-secondary",
    glow: "glow-blue",
    iconBg: "bg-secondary/10",
    badgeBg: "bg-secondary/10",
    badgeText: "text-secondary",
  },
  accent: {
    border: "border-accent/20",
    bg: "bg-accent/5",
    text: "text-accent",
    glow: "glow-blue",
    iconBg: "bg-accent/10",
    badgeBg: "bg-accent/10",
    badgeText: "text-accent",
  },
};

const Technologies = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="container mx-auto px-6 pt-28 pb-12 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="mb-4 inline-block rounded-full bg-gradient-neon px-4 py-1.5 text-xs font-semibold text-primary-foreground">
            Base de Conhecimento
          </span>
          <h1 className="mb-4 text-4xl font-bold sm:text-5xl">
            <span className="text-gradient-neon">Tecnologias</span> Genéticas
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground leading-relaxed">
            Entenda as diferentes abordagens de engenharia genética aplicadas às sementes e como cada uma pode
            beneficiar a sua lavoura.
          </p>
        </motion.div>
      </section>

      {/* Tech Cards */}
      <section className="container mx-auto px-6 pb-20">
        <div className="flex flex-col gap-12">
          {technologies.map((tech, i) => {
            const c = colorMap[tech.color];
            const Icon = tech.icon;
            return (
              <motion.article
                key={tech.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`group rounded-2xl border ${c.border} ${c.bg} p-8 transition-shadow duration-300 hover:${c.glow} md:p-10`}
              >
                {/* Header */}
                <div className="mb-6 flex items-start gap-4">
                  <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl ${c.iconBg}`}>
                    <Icon className={`h-7 w-7 ${c.text}`} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-foreground">{tech.name}</h2>
                    <p className={`text-sm font-medium ${c.text}`}>{tech.tagline}</p>
                  </div>
                </div>

                {/* Body */}
                <div className="grid gap-8 lg:grid-cols-2">
                  <div>
                    <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                      O que é
                    </h3>
                    <p className="mb-6 leading-relaxed text-muted-foreground">{tech.description}</p>

                    <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                      Como funciona
                    </h3>
                    <p className="leading-relaxed text-muted-foreground">{tech.howItWorks}</p>
                  </div>

                  {/* Benefits */}
                  <div>
                    <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                      Principais Benefícios
                    </h3>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {tech.benefits.map(({ icon: BIcon, text }) => (
                        <div
                          key={text}
                          className="flex items-start gap-3 rounded-lg border border-border bg-card p-4 transition-colors group-hover:border-primary/10"
                        >
                          <BIcon className={`mt-0.5 h-5 w-5 shrink-0 ${c.text}`} />
                          <span className="text-sm text-foreground">{text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border bg-card py-16">
        <div className="container mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="mb-4 text-2xl font-bold">
              Pronto para escolher a <span className="text-gradient-neon">melhor semente</span>?
            </h2>
            <p className="mx-auto mb-8 max-w-lg text-muted-foreground">
              Use nosso sistema de recomendação inteligente para encontrar sementes compatíveis com o seu ambiente.
            </p>
            <a
              href="/recomendacao"
              className="inline-block rounded-lg bg-gradient-neon px-8 py-3 text-sm font-semibold text-primary-foreground transition-shadow hover:glow-green"
            >
              Receber Recomendação
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Technologies;
