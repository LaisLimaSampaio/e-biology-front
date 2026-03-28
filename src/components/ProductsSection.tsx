import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { products } from "@/data/products";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";

const ProductsSection = () => {
  const { addItem } = useCart();
  const featured = products.slice(0, 3);

  return (
    <section id="catálogo" className="relative py-24">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-secondary/5 blur-[100px]" />
      </div>

      <div className="container relative mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-secondary">
            Catálogo
          </p>
          <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
            Sementes em <span className="text-gradient-neon">destaque</span>
          </h2>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-3">
          {featured.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="group overflow-hidden rounded-xl border border-border bg-card transition-all hover:border-primary/30"
            >
              <Link to={`/produto/${product.id}`}>
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    width={640}
                    height={640}
                    className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute right-3 top-3 rounded-full bg-gradient-neon px-3 py-1 text-xs font-semibold text-primary-foreground">
                    {product.tag}
                  </span>
                </div>
              </Link>

              <div className="p-5">
                <Link to={`/produto/${product.id}`}>
                  <h3 className="mb-3 text-lg font-bold text-foreground hover:text-primary transition-colors">{product.name}</h3>
                </Link>
                <div className="mb-4 flex flex-wrap gap-2">
                  {product.traits.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-border bg-muted px-2.5 py-0.5 text-xs text-muted-foreground"
                    >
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

        <div className="mt-10 text-center">
          <Link
            to="/catalogo"
            className="inline-block rounded-lg border border-border px-6 py-2.5 text-sm font-medium text-muted-foreground transition-all hover:border-primary/30 hover:text-foreground"
          >
            Ver Catálogo Completo →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
