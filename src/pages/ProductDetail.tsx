import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ShoppingCart, Leaf, Clock, BarChart3, Cpu, Shield, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import Product3DViewer from "@/components/Product3DViewer";
import Footer from "@/components/Footer";
import { products, climateLabels, problemLabels, soilLabels } from "@/data/products";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const { addItem } = useCart();

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto flex min-h-[60vh] items-center justify-center px-6 pt-28">
          <div className="text-center">
            <h1 className="mb-4 text-2xl font-bold">Produto não encontrado</h1>
            <Link to="/catalogo" className="text-primary hover:underline">Voltar ao catálogo</Link>
          </div>
        </div>
      </div>
    );
  }

  const specs = [
    { icon: Clock, label: "Ciclo", value: product.cycle },
    { icon: BarChart3, label: "Produtividade", value: product.productivity },
    { icon: Cpu, label: "Tecnologia", value: product.technology },
    { icon: MapPin, label: "Regiões", value: product.regions.join(", ") },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-6 pt-28 pb-16">
        <Link
          to="/catalogo"
          className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" /> Voltar ao catálogo
        </Link>

        <div className="grid gap-10 lg:grid-cols-2">
          {/* 3D Product Viewer */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Product3DViewer
              image={product.image}
              name={product.name}
              highlights={[
                { label: "Produtividade", value: product.productivity },
                { label: "Ciclo", value: product.cycle },
                { label: "Tecnologia", value: product.technology },
              ]}
            />
          </motion.div>

          {/* Info */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <span className="mb-3 inline-block rounded-full bg-gradient-neon px-3 py-1 text-xs font-semibold text-primary-foreground">
              {product.tag}
            </span>
            <h1 className="mb-2 text-3xl font-bold sm:text-4xl">{product.name}</h1>
            <p className="mb-6 text-muted-foreground leading-relaxed">{product.description}</p>

            {/* Price + CTA */}
            <div className="mb-8 flex items-center gap-4">
              <div>
                <span className="text-3xl font-bold text-gradient-neon">{product.price}</span>
                <span className="text-sm text-muted-foreground">{product.unit}</span>
              </div>
              <button
                onClick={() => {
                  addItem(product);
                  toast.success(`${product.name} adicionado ao carrinho`);
                }}
                className="flex items-center gap-2 rounded-lg bg-gradient-neon px-6 py-3 text-sm font-semibold text-primary-foreground transition-shadow hover:glow-green"
              >
                <ShoppingCart className="h-4 w-4" /> Adicionar ao Carrinho
              </button>
            </div>

            {/* Specs */}
            <div className="mb-8 grid grid-cols-2 gap-4">
              {specs.map(({ icon: Icon, label, value }) => (
                <div key={label} className="rounded-lg border border-border bg-card p-4">
                  <div className="mb-1 flex items-center gap-2 text-xs text-muted-foreground">
                    <Icon className="h-3.5 w-3.5 text-primary" /> {label}
                  </div>
                  <p className="text-sm font-semibold text-foreground">{value}</p>
                </div>
              ))}
            </div>

            {/* Traits */}
            <div className="mb-6">
              <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
                <Leaf className="h-4 w-4 text-primary" /> Características
              </h3>
              <div className="flex flex-wrap gap-2">
                {product.traits.map((t) => (
                  <span key={t} className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Resistances */}
            <div className="mb-6">
              <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
                <Shield className="h-4 w-4 text-secondary" /> Resistências
              </h3>
              <div className="flex flex-wrap gap-2">
                {product.resistances.map((r) => (
                  <span key={r} className="rounded-full border border-secondary/20 bg-secondary/5 px-3 py-1 text-xs font-medium text-secondary">
                    {problemLabels[r]}
                  </span>
                ))}
              </div>
            </div>

            {/* Climate & Soil */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Climas</h4>
                <div className="flex flex-wrap gap-1.5">
                  {product.climates.map((c) => (
                    <span key={c} className="rounded border border-border bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                      {climateLabels[c]}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Solos</h4>
                <div className="flex flex-wrap gap-1.5">
                  {product.soils.map((s) => (
                    <span key={s} className="rounded border border-border bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                      {soilLabels[s]}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ProductDetail;
