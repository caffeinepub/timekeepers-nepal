import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  AlertCircle,
  Award,
  CheckCircle,
  ChevronDown,
  Clock,
  Loader2,
  Menu,
  Shield,
  Smartphone,
  Star,
  Truck,
  Wallet,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { SiFacebook, SiInstagram } from "react-icons/si";
import type { Product } from "./backend";
import { useActor } from "./hooks/useActor";

// ── Helpers ──────────────────────────────────────────────────────────────────

function formatNPR(price: bigint): string {
  return `NPR ${Number(price).toLocaleString("en-IN")}`;
}

function getCategoryLabel(cat: string): string {
  switch (cat) {
    case "swiss":
      return "Luxury Swiss";
    case "minimalist":
      return "Minimalist";
    case "smart":
      return "Smartwatch";
    default:
      return cat;
  }
}

// ── Watch Image Placeholder ───────────────────────────────────────────────────

function WatchImagePlaceholder({
  size = "md",
  animate: doAnimate = true,
}: { size?: "sm" | "md" | "lg"; animate?: boolean }) {
  const sizeClasses = {
    sm: "h-48",
    md: "h-64",
    lg: "h-80 md:h-full",
  };
  return (
    <div
      className={`relative ${sizeClasses[size]} w-full watch-card-gradient flex items-center justify-center overflow-hidden`}
    >
      {/* Decorative rings */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-32 h-32 rounded-full border border-gold/20 absolute" />
        <div className="w-48 h-48 rounded-full border border-gold/10 absolute" />
        <div className="w-64 h-64 rounded-full border border-gold/5 absolute" />
      </div>
      {/* Watch face SVG */}
      <motion.div
        animate={doAnimate ? { rotate: 360 } : undefined}
        transition={{
          duration: 60,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
        className="relative z-10"
      >
        <svg
          width="80"
          height="80"
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Watch face"
          role="img"
        >
          <title>Watch face</title>
          <circle
            cx="40"
            cy="40"
            r="36"
            stroke="oklch(0.72 0.12 75)"
            strokeWidth="2"
            fill="none"
          />
          <circle
            cx="40"
            cy="40"
            r="30"
            stroke="oklch(0.72 0.12 75 / 0.5)"
            strokeWidth="1"
            fill="none"
          />
          {/* Hour markers */}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(
            (deg, i) => (
              <line
                key={deg}
                x1="40"
                y1={i % 3 === 0 ? "8" : "10"}
                x2="40"
                y2={i % 3 === 0 ? "14" : "12"}
                stroke="oklch(0.72 0.12 75)"
                strokeWidth={i % 3 === 0 ? "2" : "1"}
                transform={`rotate(${deg} 40 40)`}
              />
            ),
          )}
          {/* Hour hand */}
          <line
            x1="40"
            y1="40"
            x2="40"
            y2="20"
            stroke="oklch(0.72 0.12 75)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Minute hand */}
          <line
            x1="40"
            y1="40"
            x2="55"
            y2="40"
            stroke="oklch(0.85 0.09 78)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* Center dot */}
          <circle cx="40" cy="40" r="2.5" fill="oklch(0.72 0.12 75)" />
        </svg>
      </motion.div>
      {/* Gold shimmer overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-gold/5 to-transparent pointer-events-none" />
    </div>
  );
}

// ── Product Card ──────────────────────────────────────────────────────────────

function ProductCard({
  product,
  onClick,
  index,
  featured = false,
}: {
  product: Product;
  onClick: (p: Product) => void;
  index: number;
  featured?: boolean;
}) {
  const ocid = featured
    ? `featured.item.${index + 1}`
    : `collection.item.${index + 1}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      className="group cursor-pointer"
      data-ocid={ocid}
      onClick={() => onClick(product)}
    >
      <div className="bg-card border border-border overflow-hidden luxury-shadow transition-all duration-300 group-hover:border-gold/40 group-hover:gold-glow">
        <WatchImagePlaceholder size="sm" />
        <div className="p-5">
          <div className="flex items-start justify-between gap-2 mb-2">
            <Badge
              variant="outline"
              className="text-gold border-gold/40 text-[10px] font-sans uppercase tracking-wider"
            >
              {getCategoryLabel(product.category)}
            </Badge>
            {!product.inStock && (
              <Badge variant="secondary" className="text-[10px] font-sans">
                Out of Stock
              </Badge>
            )}
          </div>
          <h3 className="font-serif text-base font-semibold text-foreground mb-1 line-clamp-1 group-hover:text-gold transition-colors">
            {product.name}
          </h3>
          <p className="text-muted-foreground text-xs font-sans line-clamp-2 mb-3 leading-relaxed">
            {product.description}
          </p>
          <div className="flex items-center justify-between">
            <span className="font-serif text-gold font-bold text-sm">
              {formatNPR(product.priceNPR)}
            </span>
            <span className="text-xs text-muted-foreground font-sans group-hover:text-gold transition-colors">
              View Details →
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ── Product Skeleton ──────────────────────────────────────────────────────────

function ProductSkeleton() {
  return (
    <div className="bg-card border border-border overflow-hidden">
      <Skeleton className="h-48 w-full" />
      <div className="p-5 space-y-3">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-2/3" />
        <div className="flex justify-between pt-1">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-4 w-16" />
        </div>
      </div>
    </div>
  );
}

// ── Product Detail Modal ──────────────────────────────────────────────────────

function ProductModal({
  product,
  open,
  onClose,
}: {
  product: Product | null;
  open: boolean;
  onClose: () => void;
}) {
  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        className="max-w-4xl p-0 overflow-hidden bg-card border-border"
        data-ocid="product.dialog"
      >
        <button
          type="button"
          onClick={onClose}
          data-ocid="product.close_button"
          className="absolute top-4 right-4 z-50 w-8 h-8 flex items-center justify-center rounded-full bg-charcoal/80 text-ivory hover:bg-gold hover:text-charcoal transition-colors"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        {product && (
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Left: Image */}
            <WatchImagePlaceholder size="lg" animate />

            {/* Right: Details */}
            <div className="p-6 md:p-8 overflow-y-auto max-h-[80vh]">
              <DialogHeader className="mb-4 text-left">
                <div className="flex items-center gap-2 mb-2">
                  <Badge
                    variant="outline"
                    className="text-gold border-gold/40 text-[10px] font-sans uppercase tracking-wider"
                  >
                    {getCategoryLabel(product.category)}
                  </Badge>
                  {product.featured && (
                    <Badge className="bg-gold text-charcoal text-[10px] font-sans uppercase tracking-wider">
                      Featured
                    </Badge>
                  )}
                </div>
                <DialogTitle className="font-serif text-2xl font-bold text-foreground leading-tight">
                  {product.name}
                </DialogTitle>
                <p className="text-2xl font-serif text-gold font-bold mt-2">
                  {formatNPR(product.priceNPR)}
                </p>
              </DialogHeader>

              <p className="text-muted-foreground text-sm font-sans leading-relaxed mb-5">
                {product.description}
              </p>

              {/* Warranty Badge */}
              <div className="flex items-center gap-3 p-3 bg-muted border border-gold/20 mb-5">
                <Shield className="w-6 h-6 text-gold flex-shrink-0" />
                <div>
                  <p className="text-xs font-sans font-semibold text-foreground uppercase tracking-wide">
                    Warranty & Authenticity Guaranteed
                  </p>
                  <p className="text-xs text-muted-foreground font-sans">
                    3-year international warranty · 100% authentic timepiece
                  </p>
                </div>
              </div>

              {/* Specs Table */}
              <div className="mb-6">
                <h4 className="font-sans text-xs uppercase tracking-widest text-muted-foreground mb-3">
                  Technical Specifications
                </h4>
                <div className="border border-border divide-y divide-border">
                  {[
                    { label: "Movement", value: product.movement },
                    { label: "Glass Type", value: product.glassType },
                    { label: "Case Size", value: product.caseSize },
                    { label: "Strap Material", value: product.strapMaterial },
                    {
                      label: "Water Resistance",
                      value: product.waterResistance,
                    },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex text-sm">
                      <div className="w-40 py-2.5 px-3 bg-muted text-muted-foreground font-sans text-xs uppercase tracking-wide flex-shrink-0">
                        {label}
                      </div>
                      <div className="py-2.5 px-3 text-foreground font-sans text-sm flex-1">
                        {value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Availability */}
              <div className="flex items-center gap-2 mb-5 text-sm font-sans">
                {product.inStock ? (
                  <>
                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                    <span className="text-emerald-700 font-medium">
                      In Stock — Ready to Ship
                    </span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-4 h-4 text-muted-foreground" />
                    <span className="text-muted-foreground">
                      Currently Out of Stock
                    </span>
                  </>
                )}
              </div>

              <Button
                data-ocid="product.primary_button"
                className="w-full bg-gold text-charcoal hover:bg-gold-light font-sans font-semibold uppercase tracking-widest text-sm py-3 h-auto transition-all duration-200"
                disabled={!product.inStock}
              >
                {product.inStock ? "Add to Cart" : "Notify Me"}
              </Button>

              <p className="text-xs text-muted-foreground text-center mt-3 font-sans">
                Free delivery across Nepal · Cash on Delivery available
              </p>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

// ── Navigation ────────────────────────────────────────────────────────────────

function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Collections", href: "#collections" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-charcoal/95 backdrop-blur-md shadow-luxury border-b border-gold/10"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex flex-col leading-none">
          <span className="font-serif text-xl font-bold text-gold tracking-[0.15em] uppercase">
            Timekeepers
          </span>
          <span className="font-sans text-[9px] uppercase tracking-[0.4em] text-ivory/60">
            Nepal
          </span>
        </a>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                data-ocid="nav.link"
                className="font-sans text-sm uppercase tracking-widest text-ivory/70 hover:text-gold transition-colors duration-200"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className="md:hidden text-ivory/70 hover:text-gold transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-charcoal/98 border-t border-gold/10"
          >
            <ul className="px-6 py-4 space-y-4">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    data-ocid="nav.link"
                    className="block font-sans text-sm uppercase tracking-widest text-ivory/70 hover:text-gold transition-colors py-1"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ── Hero Section ──────────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-watch.dim_1600x900.jpg')",
        }}
      />
      {/* Dark overlay with gold tint */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-charcoal/70 to-charcoal/90" />
      {/* Subtle gold vignette */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold/5 to-transparent" />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Pre-headline */}
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.2em" }}
          animate={{ opacity: 1, letterSpacing: "0.5em" }}
          transition={{ duration: 1, delay: 0.3 }}
          className="font-sans text-xs uppercase text-gold/80 tracking-[0.5em] mb-6"
        >
          Est. Kathmandu, Nepal
        </motion.p>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-ivory leading-[1.05] mb-4"
        >
          Timeless <span className="text-gold italic">Elegance</span>
        </motion.h1>

        {/* Divider */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "4rem" }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="h-px bg-gold mx-auto mb-6"
        />

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1 }}
          className="font-sans text-base md:text-lg text-ivory/70 max-w-lg mx-auto mb-10 leading-relaxed"
        >
          Discover Nepal's finest curated watch collection — from Swiss
          mechanical masterpieces to modern smartwatches.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.2 }}
          className="flex flex-col sm:flex-row items-center gap-4 justify-center"
        >
          <a href="#collections">
            <Button
              data-ocid="hero.primary_button"
              className="bg-gold text-charcoal hover:bg-gold-light font-sans font-semibold uppercase tracking-[0.2em] text-sm px-10 py-4 h-auto transition-all duration-200 hover:shadow-gold-glow"
            >
              Explore Collection
            </Button>
          </a>
          <a href="#about">
            <Button
              variant="outline"
              className="border-ivory/30 text-ivory hover:bg-ivory/10 hover:border-gold font-sans font-medium uppercase tracking-wider text-sm px-8 py-4 h-auto"
            >
              Our Story
            </Button>
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          >
            <ChevronDown className="w-6 h-6 text-gold/60" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// ── Featured Section ──────────────────────────────────────────────────────────

function FeaturedSection({
  onProductClick,
}: { onProductClick: (p: Product) => void }) {
  const { actor, isFetching } = useActor();
  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ["featured-products"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getFeaturedProducts();
    },
    enabled: !!actor && !isFetching,
  });

  const loading = isLoading || isFetching || !actor;

  return (
    <section className="py-24 px-6 bg-ivory-warm">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-sans text-xs uppercase tracking-[0.4em] text-gold mb-3"
          >
            Handpicked Selection
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl font-bold text-foreground"
          >
            Featured Timepieces
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "3rem" }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="h-px bg-gold mx-auto mt-4"
          />
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: skeleton placeholders have no stable id
                <ProductSkeleton key={i} />
              ))
            : (products ?? [])
                .slice(0, 6)
                .map((product, i) => (
                  <ProductCard
                    key={product.id.toString()}
                    product={product}
                    onClick={onProductClick}
                    index={i}
                    featured
                  />
                ))}
        </div>
      </div>
    </section>
  );
}

// ── Collections Section ───────────────────────────────────────────────────────

function CollectionTab({
  category,
  image,
  label,
  onProductClick,
}: {
  category: string;
  image: string;
  label: string;
  onProductClick: (p: Product) => void;
}) {
  const { actor, isFetching } = useActor();
  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ["products-category", category],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getProductsByCategory(category);
    },
    enabled: !!actor && !isFetching,
  });

  const loading = isLoading || isFetching || !actor;

  return (
    <div className="space-y-8">
      {/* Category Banner */}
      <div className="relative h-64 md:h-72 overflow-hidden">
        <img
          src={image}
          alt={label}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/30 to-transparent" />
        <div className="absolute bottom-6 left-8">
          <p className="font-sans text-xs uppercase tracking-[0.4em] text-gold/80 mb-1">
            Collection
          </p>
          <h3 className="font-serif text-3xl font-bold text-ivory">{label}</h3>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          Array.from({ length: 3 }).map((_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: skeleton placeholders have no stable id
            <ProductSkeleton key={i} />
          ))
        ) : (products ?? []).length === 0 ? (
          <div
            data-ocid="collection.empty_state"
            className="col-span-3 text-center py-16 text-muted-foreground font-sans"
          >
            No watches in this collection yet.
          </div>
        ) : (
          (products ?? []).map((product, i) => (
            <ProductCard
              key={product.id.toString()}
              product={product}
              onClick={onProductClick}
              index={i}
            />
          ))
        )}
      </div>
    </div>
  );
}

function CollectionsSection({
  onProductClick,
}: { onProductClick: (p: Product) => void }) {
  return (
    <section id="collections" className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-sans text-xs uppercase tracking-[0.4em] text-gold mb-3"
          >
            Explore By Style
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-serif text-4xl md:text-5xl font-bold text-foreground"
          >
            Our Collections
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "3rem" }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-px bg-gold mx-auto mt-4"
          />
        </div>

        <Tabs defaultValue="swiss" className="w-full">
          <TabsList className="flex w-full md:w-auto mx-auto mb-10 bg-muted p-1 h-auto rounded-none border border-border">
            {[
              { value: "swiss", label: "Luxury Swiss" },
              { value: "minimalist", label: "Everyday Minimalist" },
              { value: "smart", label: "Smartwatches" },
            ].map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                data-ocid="collections.tab"
                className="font-sans text-xs uppercase tracking-widest px-6 py-3 rounded-none data-[state=active]:bg-gold data-[state=active]:text-charcoal data-[state=active]:shadow-none transition-all"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="swiss" className="mt-0">
            <CollectionTab
              category="swiss"
              image="/assets/generated/category-swiss.dim_800x600.jpg"
              label="Luxury Swiss"
              onProductClick={onProductClick}
            />
          </TabsContent>
          <TabsContent value="minimalist" className="mt-0">
            <CollectionTab
              category="minimalist"
              image="/assets/generated/category-minimalist.dim_800x600.jpg"
              label="Everyday Minimalist"
              onProductClick={onProductClick}
            />
          </TabsContent>
          <TabsContent value="smart" className="mt-0">
            <CollectionTab
              category="smart"
              image="/assets/generated/category-smart.dim_800x600.jpg"
              label="Smartwatches"
              onProductClick={onProductClick}
            />
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}

// ── Payment Methods Section ───────────────────────────────────────────────────

function PaymentSection() {
  const payments = [
    {
      name: "eSewa",
      desc: "Nepal's most trusted mobile payment platform — instant digital transfers, secure checkout.",
      icon: <Smartphone className="w-8 h-8" />,
      accent: "bg-emerald-50 border-emerald-200",
      iconColor: "text-emerald-600",
      badge: "bg-emerald-100 text-emerald-700",
    },
    {
      name: "Khalti",
      desc: "Fast, secure wallet payments with rewards — pay in seconds from your phone.",
      icon: <Wallet className="w-8 h-8" />,
      accent: "bg-violet-50 border-violet-200",
      iconColor: "text-violet-600",
      badge: "bg-violet-100 text-violet-700",
    },
    {
      name: "Cash on Delivery",
      desc: "Pay when your timepiece arrives — perfect for those who prefer traditional payment.",
      icon: <Truck className="w-8 h-8" />,
      accent: "bg-muted border-border",
      iconColor: "text-charcoal-light",
      badge: "bg-secondary/20 text-foreground",
    },
  ];

  return (
    <section className="py-24 px-6 bg-charcoal">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-sans text-xs uppercase tracking-[0.4em] text-gold mb-3"
          >
            Convenient & Secure
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-5xl font-bold text-ivory"
          >
            Seamless Local Payments
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "3rem" }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-px bg-gold mx-auto mt-4"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {payments.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className={`p-8 border ${p.accent} flex flex-col items-start gap-4`}
            >
              <div className={`${p.iconColor}`}>{p.icon}</div>
              <div>
                <span
                  className={`inline-block text-xs font-sans font-semibold uppercase tracking-wider px-3 py-1 mb-3 ${p.badge}`}
                >
                  {p.name}
                </span>
                <p className="font-sans text-sm leading-relaxed text-foreground/80">
                  {p.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── About Section ─────────────────────────────────────────────────────────────

function AboutSection() {
  const stats = [
    {
      value: "500+",
      label: "Watches Sold",
      icon: <Star className="w-5 h-5" />,
    },
    { value: "3 Year", label: "Warranty", icon: <Award className="w-5 h-5" /> },
    { value: "100%", label: "Authentic", icon: <Shield className="w-5 h-5" /> },
    { value: "15+", label: "Brands", icon: <Clock className="w-5 h-5" /> },
  ];

  return (
    <section id="about" className="py-24 px-6 bg-ivory-warm">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="font-sans text-xs uppercase tracking-[0.4em] text-gold mb-4">
              Since 2018 · Thamel, Kathmandu
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              Our Story
            </h2>
            <div className="w-12 h-px bg-gold mb-8" />
            <div className="space-y-4 font-sans text-muted-foreground leading-relaxed">
              <p>
                Founded in the heart of Thamel, Timekeepers Nepal was born from
                a deep passion for horology and a conviction that Nepal's watch
                enthusiasts deserve access to the world's finest timepieces —
                without compromise.
              </p>
              <p>
                Every watch in our collection is hand-selected by our team of
                certified horologists. We travel across Switzerland, Japan, and
                Germany to source pieces that represent the pinnacle of
                watchmaking craftsmanship — from Swiss automatic movements to
                precision quartz smartwatches.
              </p>
              <p>
                We believe a watch is more than an instrument of time. It is an
                heirloom, a milestone, and an expression of identity. That's why
                every purchase at Timekeepers comes with a 3-year warranty,
                certificate of authenticity, and lifelong after-sales service
                from our Kathmandu boutique.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-10">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex flex-col items-center text-center border border-border p-4"
                >
                  <div className="text-gold mb-2">{stat.icon}</div>
                  <p className="font-serif text-2xl font-bold text-gold">
                    {stat.value}
                  </p>
                  <p className="font-sans text-xs text-muted-foreground uppercase tracking-wide mt-1">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Decorative */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative hidden lg:block"
          >
            {/* Large watch placeholder */}
            <div className="relative watch-card-gradient aspect-square max-w-md mx-auto luxury-shadow">
              <WatchImagePlaceholder size="lg" />
            </div>
            {/* Decorative badge */}
            <div className="absolute -bottom-6 -right-6 bg-gold p-6 text-charcoal text-center">
              <p className="font-serif text-3xl font-bold">6+</p>
              <p className="font-sans text-xs uppercase tracking-wider mt-1">
                Years of
                <br />
                Excellence
              </p>
            </div>
            {/* Corner accent */}
            <div className="absolute -top-4 -left-4 w-16 h-16 border-t-2 border-l-2 border-gold" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ── Footer ────────────────────────────────────────────────────────────────────

function Footer() {
  const { actor } = useActor();

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  // Contact form state
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactStatus, setContactStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const newsletterMutation = useMutation({
    mutationFn: async (email: string) => {
      if (!actor) throw new Error("Not connected");
      return actor.subscribeNewsletter(email);
    },
    onSuccess: (ok) => {
      setNewsletterStatus(ok ? "success" : "error");
      if (ok) setNewsletterEmail("");
    },
    onError: () => setNewsletterStatus("error"),
  });

  const contactMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      return actor.submitContactMessage(
        contactName,
        contactEmail,
        contactPhone,
        contactMessage,
      );
    },
    onSuccess: () => {
      setContactStatus("success");
      setContactName("");
      setContactEmail("");
      setContactPhone("");
      setContactMessage("");
    },
    onError: () => setContactStatus("error"),
  });

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterStatus("loading");
    newsletterMutation.mutate(newsletterEmail);
  };

  const handleContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail || !contactMessage) return;
    setContactStatus("loading");
    contactMutation.mutate();
  };

  const currentYear = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineLink = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer
      id="contact"
      className="bg-charcoal text-ivory border-t border-gold/10"
    >
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Column 1: Brand + Social */}
          <div>
            <div className="mb-6">
              <p className="font-serif text-2xl font-bold text-gold tracking-[0.15em] uppercase mb-1">
                Timekeepers
              </p>
              <p className="font-sans text-[10px] uppercase tracking-[0.4em] text-ivory/40 mb-4">
                Nepal
              </p>
              <p className="font-sans text-sm text-ivory/60 leading-relaxed max-w-xs">
                Nepal's premier destination for luxury and curated timepieces.
                Every watch tells a story.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="footer.link"
                className="w-10 h-10 flex items-center justify-center border border-ivory/20 text-ivory/60 hover:border-gold hover:text-gold transition-all duration-200"
                aria-label="Instagram"
              >
                <SiInstagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="footer.link"
                className="w-10 h-10 flex items-center justify-center border border-ivory/20 text-ivory/60 hover:border-gold hover:text-gold transition-all duration-200"
                aria-label="Facebook"
              >
                <SiFacebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Newsletter */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-ivory mb-2">
              Stay Informed
            </h3>
            <p className="font-sans text-sm text-ivory/60 mb-5 leading-relaxed">
              Subscribe for exclusive arrivals, limited editions, and horology
              insights.
            </p>
            <form onSubmit={handleNewsletter} className="space-y-3">
              <Input
                type="email"
                placeholder="your@email.com"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                data-ocid="newsletter.input"
                className="bg-charcoal-mid border-ivory/20 text-ivory placeholder:text-ivory/30 focus-visible:border-gold focus-visible:ring-gold/30 rounded-none font-sans"
                disabled={
                  newsletterStatus === "loading" ||
                  newsletterStatus === "success"
                }
              />
              <Button
                type="submit"
                data-ocid="newsletter.submit_button"
                disabled={
                  newsletterStatus === "loading" ||
                  newsletterStatus === "success" ||
                  !newsletterEmail
                }
                className="w-full bg-gold text-charcoal hover:bg-gold-light font-sans font-semibold uppercase tracking-widest text-xs h-10 rounded-none"
              >
                {newsletterStatus === "loading" ? (
                  <>
                    <Loader2 className="w-3 h-3 mr-2 animate-spin" />{" "}
                    Subscribing...
                  </>
                ) : newsletterStatus === "success" ? (
                  <>
                    <CheckCircle className="w-3 h-3 mr-2" /> Subscribed!
                  </>
                ) : (
                  "Subscribe"
                )}
              </Button>

              {newsletterStatus === "success" && (
                <p
                  data-ocid="newsletter.success_state"
                  className="text-xs font-sans text-emerald-400 flex items-center gap-1"
                >
                  <CheckCircle className="w-3 h-3" /> Thank you! Welcome to the
                  Timekeepers circle.
                </p>
              )}
              {newsletterStatus === "error" && (
                <p
                  data-ocid="newsletter.error_state"
                  className="text-xs font-sans text-red-400 flex items-center gap-1"
                >
                  <AlertCircle className="w-3 h-3" /> Something went wrong.
                  Please try again.
                </p>
              )}
            </form>
          </div>

          {/* Column 3: Contact Form */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-ivory mb-2">
              Get in Touch
            </h3>
            <p className="font-sans text-sm text-ivory/60 mb-5 leading-relaxed">
              Have a question or want to arrange a viewing? We'd love to hear
              from you.
            </p>

            {contactStatus === "success" ? (
              <div
                data-ocid="contact.success_state"
                className="bg-emerald-900/30 border border-emerald-500/30 p-4 text-center"
              >
                <CheckCircle className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
                <p className="font-sans text-sm text-emerald-300 font-medium">
                  Message received!
                </p>
                <p className="font-sans text-xs text-ivory/50 mt-1">
                  We'll respond within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleContact} className="space-y-3">
                <Input
                  placeholder="Your Name"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  data-ocid="contact.input"
                  required
                  className="bg-charcoal-mid border-ivory/20 text-ivory placeholder:text-ivory/30 focus-visible:border-gold focus-visible:ring-gold/30 rounded-none font-sans text-sm"
                />
                <Input
                  type="email"
                  placeholder="Email Address"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  required
                  className="bg-charcoal-mid border-ivory/20 text-ivory placeholder:text-ivory/30 focus-visible:border-gold focus-visible:ring-gold/30 rounded-none font-sans text-sm"
                />
                <Input
                  type="tel"
                  placeholder="Phone (optional)"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  className="bg-charcoal-mid border-ivory/20 text-ivory placeholder:text-ivory/30 focus-visible:border-gold focus-visible:ring-gold/30 rounded-none font-sans text-sm"
                />
                <Textarea
                  placeholder="Your message..."
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  required
                  rows={3}
                  className="bg-charcoal-mid border-ivory/20 text-ivory placeholder:text-ivory/30 focus-visible:border-gold focus-visible:ring-gold/30 rounded-none font-sans text-sm resize-none"
                />
                <Button
                  type="submit"
                  data-ocid="contact.submit_button"
                  disabled={
                    contactStatus === "loading" ||
                    !contactName ||
                    !contactEmail ||
                    !contactMessage
                  }
                  className="w-full bg-transparent border border-gold text-gold hover:bg-gold hover:text-charcoal font-sans font-semibold uppercase tracking-widest text-xs h-10 rounded-none transition-all duration-200"
                >
                  {contactStatus === "loading" ? (
                    <>
                      <Loader2 className="w-3 h-3 mr-2 animate-spin" />{" "}
                      Sending...
                    </>
                  ) : (
                    "Send Message"
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>

        <Separator className="bg-ivory/10 my-10" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-sans text-ivory/40">
          <p>© {currentYear} Timekeepers Nepal. All rights reserved.</p>
          <div className="flex items-center gap-1">
            <span>Built with</span>
            <span className="text-gold">♥</span>
            <span>using</span>
            <a
              href={caffeineLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ivory/60 hover:text-gold transition-colors underline-offset-2 hover:underline"
            >
              caffeine.ai
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ── App Root ──────────────────────────────────────────────────────────────────

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setModalOpen(true);
  };

  const handleModalClose = () => {
    setModalOpen(false);
    setTimeout(() => setSelectedProduct(null), 300);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <NavBar />

      <main>
        <HeroSection />
        <FeaturedSection onProductClick={handleProductClick} />
        <CollectionsSection onProductClick={handleProductClick} />
        <PaymentSection />
        <AboutSection />
      </main>

      <Footer />

      <ProductModal
        product={selectedProduct}
        open={modalOpen}
        onClose={handleModalClose}
      />
    </div>
  );
}
