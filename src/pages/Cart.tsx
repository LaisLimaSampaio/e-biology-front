import { motion } from "framer-motion";
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/contexts/CartContext";

const Cart = () => {
  const { items, removeItem, updateQuantity, totalPrice, clearCart } = useCart();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-6 pt-28 pb-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Link
            to="/catalogo"
            className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" /> Continuar comprando
          </Link>

          <h1 className="mb-8 text-3xl font-bold">
            <ShoppingBag className="mr-2 inline h-7 w-7 text-primary" />
            Carrinho
          </h1>

          {items.length === 0 ? (
            <div className="flex min-h-[40vh] flex-col items-center justify-center text-center">
              <ShoppingBag className="mb-4 h-16 w-16 text-muted-foreground/30" />
              <p className="mb-4 text-lg text-muted-foreground">Seu carrinho está vazio</p>
              <Link
                to="/catalogo"
                className="rounded-lg bg-gradient-neon px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:glow-green"
              >
                Explorar Catálogo
              </Link>
            </div>
          ) : (
            <div className="grid gap-8 lg:grid-cols-3">
              <div className="lg:col-span-2 space-y-4">
                {items.map(({ product, quantity }) => (
                  <motion.div
                    key={product.id}
                    layout
                    className="flex gap-4 rounded-xl border border-border bg-card p-4"
                  >
                    <Link to={`/produto/${product.id}`} className="shrink-0">
                      <img src={product.image} alt={product.name} className="h-20 w-20 rounded-lg object-cover" />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <Link to={`/produto/${product.id}`}>
                        <h3 className="font-semibold text-foreground hover:text-primary transition-colors">
                          {product.name}
                        </h3>
                      </Link>
                      <p className="text-xs text-muted-foreground">{product.technology}</p>
                      <p className="mt-1 text-sm font-bold text-gradient-neon">{product.price}{product.unit}</p>
                    </div>
                    <div className="flex flex-col items-end justify-between">
                      <button
                        onClick={() => removeItem(product.id)}
                        className="text-muted-foreground transition-colors hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                      <div className="flex items-center gap-2 rounded-lg border border-border bg-muted">
                        <button
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          className="px-2 py-1 text-muted-foreground hover:text-foreground"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-[1.5rem] text-center text-sm font-medium">{quantity}</span>
                        <button
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          className="px-2 py-1 text-muted-foreground hover:text-foreground"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Summary */}
              <div className="rounded-xl border border-border bg-card p-6">
                <h3 className="mb-4 text-lg font-bold">Resumo</h3>
                <div className="space-y-3 border-b border-border pb-4">
                  {items.map(({ product, quantity }) => (
                    <div key={product.id} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        {product.name} × {quantity}
                      </span>
                      <span className="text-foreground">
                        R$ {(product.priceValue * quantity).toLocaleString("pt-BR")}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between py-4">
                  <span className="text-base font-bold">Total</span>
                  <span className="text-xl font-bold text-gradient-neon">
                    R$ {totalPrice.toLocaleString("pt-BR")}
                  </span>
                </div>
                <button className="w-full rounded-lg bg-gradient-neon py-3 text-sm font-semibold text-primary-foreground transition-shadow hover:glow-green">
                  Finalizar Pedido
                </button>
                <button
                  onClick={clearCart}
                  className="mt-3 w-full rounded-lg border border-border py-2.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
                >
                  Limpar Carrinho
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
      <Footer />
    </div>
  );
};

export default Cart;
