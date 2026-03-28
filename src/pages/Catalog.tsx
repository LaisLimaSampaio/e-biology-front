import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, Filter, Search } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { products, cultureLabels, type Culture } from "@/data/products";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";

const Catalog = () => {
  const [search, setSearch] = useState("");
  const [cultureFilter, setCultureFilter] = useState<Culture | "all">("all");
  const { addItem } = useCart();

  const filtered = products.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.traits.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    const matchCulture = cultureFilter === "all" || p.culture === cultureFilter;
    return matchSearch && matchCulture;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-6 pt-28 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-secondary">
            Catálogo Completo
          </p>
          <h1 className="mb-4 text-3xl font-bold sm:text-4xl">
            Nossas <span className="text-gradient-neon">Sementes</span>
          </h1>
        </motion.div>

        {/* Filters */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Buscar sementes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-border bg-card py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            {(["all", "soja", "milho", "trigo"] as const).map((c) => (
              <button
                key={c}
                onClick={() => setCultureFilter(c)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                  cultureFilter === c
                    ? "bg-gradient-neon text-primary-foreground"
                    : "border border-border bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                {c === "all" ? "Todas" : cultureLabels[c]}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="group overflow-hidden rounded-xl border border-border bg-card transition-all hover:border-primary/30"
            >
              <Link to={`/produto/${product.id}`}>
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute right-3 top-3 rounded-full bg-gradient-neon px-3 py-1 text-xs font-semibold text-primary-foreground">
                    {product.tag}
                  </span>
                </div>
              </Link>
              <div className="p-5">
                <Link to={`/produto/${product.id}`}>
                  <h3 className="mb-1 text-lg font-bold text-foreground hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                </Link>
                <p className="mb-3 text-xs text-muted-foreground">{product.technology} · {product.cycle}</p>
                <div className="mb-4 flex flex-wrap gap-2">
                  {product.traits.map((t) => (
                    <span key={t} className="rounded-full border border-border bg-muted px-2.5 py-0.5 text-xs text-muted-foreground">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex items-end justify-between">
                  <div>
                    <span className="text-2xl font-bold text-gradient-neon">{product.price}</span>
                    <span className="text-xs text-muted-foreground">{product.unit}</span>
                  </div>
                  <button
                    onClick={() => {
                      addItem(product);
                      toast.success(`${product.name} adicionado ao carrinho`);
                    }}
                    className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-all hover:bg-primary hover:text-primary-foreground hover:glow-green"
                  >
                    <ShoppingCart className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-12 text-center text-muted-foreground">
            Nenhuma semente encontrada com os filtros selecionados.
          </p>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default Catalog;
