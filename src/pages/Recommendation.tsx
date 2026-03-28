import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, Leaf, CloudSun, Bug, Layers, ShoppingCart, Sparkles, ArrowRight, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  products,
  cultureLabels,
  climateLabels,
  problemLabels,
  soilLabels,
  type Culture,
  type Climate,
  type Problem,
  type SoilType,
  type Product,
} from "@/data/products";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";

interface RecommendationResult {
  product: Product;
  score: number;
  reasons: string[];
}

function getRecommendations(
  culture: Culture | "",
  climate: Climate | "",
  problem: Problem | "",
  soil: SoilType | ""
): RecommendationResult[] {
  return products
    .map((p) => {
      let score = 0;
      const reasons: string[] = [];

      if (culture && p.culture === culture) {
        score += 30;
        reasons.push(`Cultura: ${cultureLabels[culture]}`);
      }
      if (climate && p.climates.includes(climate)) {
        score += 25;
        reasons.push(`Adaptado ao clima ${climateLabels[climate].toLowerCase()}`);
      }
      if (problem && p.resistances.includes(problem)) {
        score += 30;
        reasons.push(`Resistência a ${problemLabels[problem].toLowerCase()}`);
      }
      if (soil && p.soils.includes(soil)) {
        score += 15;
        reasons.push(`Compatível com solo ${soilLabels[soil].toLowerCase()}`);
      }

      return { product: p, score, reasons };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);
}

const chipOptions = <T extends string>(
  items: Record<T, string>,
  value: T | "",
  onChange: (v: T | "") => void,
  icon: React.ReactNode
) => (
  <div className="flex flex-wrap gap-2">
    {(Object.entries(items) as [T, string][]).map(([key, label]) => (
      <button
        key={key}
        onClick={() => onChange(value === key ? "" : key)}
        className={`flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-medium transition-all ${
          value === key
            ? "bg-gradient-neon text-primary-foreground glow-green"
            : "border border-border bg-card text-muted-foreground hover:border-primary/30 hover:text-foreground"
        }`}
      >
        {value === key && icon}
        {label}
      </button>
    ))}
  </div>
);

const Recommendation = () => {
  const [culture, setCulture] = useState<Culture | "">("");
  const [climate, setClimate] = useState<Climate | "">("");
  const [problem, setProblem] = useState<Problem | "">("");
  const [soil, setSoil] = useState<SoilType | "">("");
  const [results, setResults] = useState<RecommendationResult[]>([]);
  const [showResults, setShowResults] = useState(false);
  const { addItem } = useCart();

  const handleRecommend = () => {
    if (!culture && !climate && !problem) {
      toast.error("Selecione pelo menos uma cultura, clima ou problema.");
      return;
    }
    const recs = getRecommendations(culture, climate, problem, soil);
    setResults(recs);
    setShowResults(true);
  };

  const handleReset = () => {
    setCulture("");
    setClimate("");
    setProblem("");
    setSoil("");
    setResults([]);
    setShowResults(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-6 pt-28 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-neon-subtle">
            <Brain className="h-7 w-7 text-primary" />
          </div>
          <h1 className="mb-3 text-3xl font-bold sm:text-4xl">
            Recomendação <span className="text-gradient-neon">Inteligente</span>
          </h1>
          <p className="text-muted-foreground">
            Informe as condições da sua lavoura e receba sugestões personalizadas de sementes
            com as melhores características genéticas para o seu cenário.
          </p>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mx-auto mb-12 max-w-2xl space-y-8 rounded-2xl border border-border bg-card p-6 sm:p-8"
        >
          <div>
            <label className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
              <Leaf className="h-4 w-4 text-primary" /> Cultura
            </label>
            {chipOptions(cultureLabels, culture, setCulture, <Leaf className="h-3.5 w-3.5" />)}
          </div>

          <div>
            <label className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
              <CloudSun className="h-4 w-4 text-secondary" /> Clima da Região
            </label>
            {chipOptions(climateLabels, climate, setClimate, <CloudSun className="h-3.5 w-3.5" />)}
          </div>

          <div>
            <label className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
              <Bug className="h-4 w-4 text-destructive" /> Problema Principal
            </label>
            {chipOptions(problemLabels, problem, setProblem, <Bug className="h-3.5 w-3.5" />)}
          </div>

          <div>
            <label className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
              <Layers className="h-4 w-4 text-muted-foreground" /> Tipo de Solo{" "}
              <span className="text-xs text-muted-foreground">(opcional)</span>
            </label>
            {chipOptions(soilLabels, soil, setSoil, <Layers className="h-3.5 w-3.5" />)}
          </div>

          <div className="flex gap-3 pt-2">
            <button
              onClick={handleRecommend}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-gradient-neon px-6 py-3 text-sm font-semibold text-primary-foreground transition-shadow hover:glow-green"
            >
              <Sparkles className="h-4 w-4" /> Recomendar Sementes
            </button>
            {showResults && (
              <button
                onClick={handleReset}
                className="rounded-lg border border-border px-4 py-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Limpar
              </button>
            )}
          </div>
        </motion.div>

        {/* Results */}
        <AnimatePresence>
          {showResults && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mx-auto max-w-4xl"
            >
              <h2 className="mb-6 text-center text-xl font-bold">
                {results.length > 0 ? (
                  <>
                    <Sparkles className="mr-2 inline h-5 w-5 text-primary" />
                    {results.length} semente{results.length > 1 && "s"} recomendada{results.length > 1 && "s"}
                  </>
                ) : (
                  "Nenhuma semente encontrada para os critérios selecionados"
                )}
              </h2>

              <div className="grid gap-6 md:grid-cols-2">
                {results.map(({ product, score, reasons }, i) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="relative overflow-hidden rounded-xl border border-primary/20 bg-card"
                  >
                    {/* Score badge */}
                    <div className="absolute right-3 top-3 z-10 rounded-full bg-gradient-neon px-2.5 py-0.5 text-xs font-bold text-primary-foreground">
                      {score}% match
                    </div>

                    <div className="flex gap-4 p-5">
                      <Link to={`/produto/${product.id}`} className="shrink-0">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-24 w-24 rounded-lg object-cover"
                        />
                      </Link>
                      <div className="min-w-0 flex-1">
                        <Link to={`/produto/${product.id}`}>
                          <h3 className="mb-1 text-base font-bold text-foreground hover:text-primary transition-colors">
                            {product.name}
                          </h3>
                        </Link>
                        <p className="mb-2 text-xs text-muted-foreground">{product.technology} · {product.cycle}</p>
                        <span className="text-lg font-bold text-gradient-neon">{product.price}</span>
                        <span className="text-xs text-muted-foreground">{product.unit}</span>
                      </div>
                    </div>

                    {/* Reasons */}
                    <div className="border-t border-border px-5 py-3">
                      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Por que recomendamos
                      </p>
                      <ul className="space-y-1">
                        {reasons.map((r) => (
                          <li key={r} className="flex items-center gap-1.5 text-xs text-foreground">
                            <ChevronRight className="h-3 w-3 text-primary" /> {r}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Actions */}
                    <div className="flex border-t border-border">
                      <Link
                        to={`/produto/${product.id}`}
                        className="flex flex-1 items-center justify-center gap-1.5 py-3 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                      >
                        Ver Detalhes <ArrowRight className="h-3 w-3" />
                      </Link>
                      <button
                        onClick={() => {
                          addItem(product);
                          toast.success(`${product.name} adicionado ao carrinho`);
                        }}
                        className="flex flex-1 items-center justify-center gap-1.5 border-l border-border py-3 text-xs font-medium text-primary transition-colors hover:bg-primary/5"
                      >
                        <ShoppingCart className="h-3 w-3" /> Adicionar
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <Footer />
    </div>
  );
};

export default Recommendation;
