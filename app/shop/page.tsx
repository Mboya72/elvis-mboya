// app/shop/page.tsx
import { Navbar } from "@/components/navbar";
import Link from "next/link";

export const metadata = {
  title: "Shop — Elvis Mboya Designs",
  description:
    "Prints, posters, and digital goods from the studio of Elvis Mboya — design assets for designers, artists, and founders.",
};

type Product = {
  slug: string;
  name: string;
  category: string;
  price: number;
  currency: string;
  image: string;
  description: string;
  badge?: string;
  soldOut?: boolean;
};

const products: Product[] = [
  {
    slug: "grid-poster-01",
    name: "Grid Study No. 01",
    category: "Poster",
    price: 45,
    currency: "USD",
    image: "/images/shop/grid-01.jpg",
    description:
      "A2 risograph print exploring modular grid systems. Limited run of 50.",
    badge: "New",
  },
  {
    slug: "biro-portrait",
    name: "Biro Portrait",
    category: "Print",
    price: 85,
    currency: "USD",
    image: "/images/shop/biro-portrait.jpg",
    description:
      "Hand-drawn biro portrait reproduced on 300gsm archival paper.",
  },
  {
    slug: "type-pack-vol-1",
    name: "Type Pack Vol. 1",
    category: "Digital",
    price: 29,
    currency: "USD",
    image: "/images/shop/type-pack-01.jpg",
    description:
      "A curated set of 6 display typefaces with variable weights. Includes commercial license.",
    badge: "Digital",
  },
  {
    slug: "gradient-cards",
    name: "Gradient Cards",
    category: "Print",
    price: 35,
    currency: "USD",
    image: "/images/shop/gradient-cards.jpg",
    description:
      "Set of 12 A6 cards printed on uncoated stock. Perfect for notes or framing.",
  },
  {
    slug: "ui-kit-figma",
    name: "Interface Kit — Figma",
    category: "Digital",
    price: 59,
    currency: "USD",
    image: "/images/shop/ui-kit.jpg",
    description:
      "A production-ready Figma component library: 240+ variants, dark/light tokens, auto-layout everywhere.",
    badge: "Best seller",
  },
  {
    slug: "studio-tote",
    name: "Studio Tote",
    category: "Goods",
    price: 25,
    currency: "USD",
    image: "/images/shop/studio-tote.jpg",
    description:
      "Heavyweight cotton tote with screen-printed studio mark. Natural canvas.",
    soldOut: true,
  },
];

const categories = ["All", "Poster", "Print", "Digital", "Goods"];

export default function Shop() {
  return (
    <div className="w-full min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <div className="nav-wrapper">
        <Navbar />
      </div>

      {/* HERO */}
      <section className="px-[4vw] pt-40 pb-20 w-full">
        <div className="flex items-end justify-between border-b border-[var(--foreground)]/15 pb-6 mb-10">
          <p className="text-sm uppercase tracking-[0.2em] text-[var(--main)]">
            Shop
          </p>
          <p className="text-sm text-[var(--foreground)]/50">
            {products.length.toString().padStart(2, "0")} items
          </p>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-semibold leading-[0.95] tracking-tight max-w-5xl">
          Objects, prints, and
          <br />
          digital{" "}
          <span className="text-[var(--main)]">goods.</span>
        </h1>
        <p className="mt-10 text-lg md:text-xl text-[var(--foreground)]/70 max-w-2xl leading-relaxed">
          Small-batch prints, posters, and design assets from the studio. Every
          piece is made with the same care that goes into client work —
          nothing is filler.
        </p>
      </section>

      {/* FILTER BAR (static, non-interactive placeholder) */}
      <section className="px-[4vw] pb-10 w-full">
        <div className="flex flex-wrap gap-2 border-b border-[var(--foreground)]/15 pb-6">
          {categories.map((cat, i) => (
            <span
              key={cat}
              className={`px-4 py-2 text-sm border transition-colors cursor-pointer ${
                i === 0
                  ? "border-[var(--main)] text-[var(--main)]"
                  : "border-[var(--foreground)]/20 text-[var(--foreground)]/70 hover:border-[var(--main)] hover:text-[var(--main)]"
              }`}
            >
              {cat}
            </span>
          ))}
        </div>
      </section>

      {/* PRODUCT GRID */}
      <section className="px-[4vw] pb-24 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {products.map((product) => (
            <Link
              key={product.slug}
              href={`/shop/${product.slug}`}
              className="group block w-full"
            >
              <div className="relative w-full aspect-square overflow-hidden border border-[var(--foreground)]/15 bg-[#151515] mb-5">
                <img
                  src={product.image}
                  alt={product.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                />

                {/* Badge */}
                {product.badge && (
                  <span className="absolute top-4 left-4 bg-[var(--main)] text-[#0a0a0a] text-[11px] uppercase tracking-[0.15em] font-semibold px-2.5 py-1">
                    {product.badge}
                  </span>
                )}

                {/* Sold out overlay */}
                {product.soldOut && (
                  <div className="absolute inset-0 bg-[var(--background)]/70 flex items-center justify-center">
                    <span className="text-sm uppercase tracking-[0.2em] text-[var(--foreground)]/80">
                      Sold out
                    </span>
                  </div>
                )}
              </div>

              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-lg md:text-xl font-semibold leading-tight group-hover:text-[var(--main)] transition-colors">
                    {product.name}
                  </h2>
                  <p className="text-sm text-[var(--foreground)]/60 mt-1">
                    {product.category}
                  </p>
                </div>
                <span className="text-base md:text-lg font-semibold whitespace-nowrap">
                  {product.currency === "USD" ? "$" : ""}
                  {product.price}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* INFO STRIP */}
      <section className="px-[4vw] pb-24 w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-[var(--foreground)]/15 pt-10">
          <div>
            <p className="text-sm uppercase tracking-[0.18em] text-[var(--main)] mb-2">
              Shipping
            </p>
            <p className="text-[var(--foreground)]/70 leading-relaxed">
              Prints ship within 3–5 business days. Digital goods are delivered
              instantly to your email.
            </p>
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.18em] text-[var(--main)] mb-2">
              Returns
            </p>
            <p className="text-[var(--foreground)]/70 leading-relaxed">
              Unused prints can be returned within 14 days. Digital goods are
              non-refundable.
            </p>
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.18em] text-[var(--main)] mb-2">
              Support
            </p>
            <p className="text-[var(--foreground)]/70 leading-relaxed">
              Questions?{" "}
              <Link
                href="/contact"
                className="underline decoration-[var(--main)] underline-offset-4 hover:text-[var(--main)]"
              >
                Get in touch
              </Link>{" "}
              — I reply within a day.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-[4vw] pb-32 w-full">
        <div className="border border-[var(--foreground)]/15 p-10 md:p-16 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div>
            <h2 className="text-3xl md:text-5xl font-semibold leading-tight max-w-xl">
              Need something custom?
            </h2>
            <p className="mt-3 text-[var(--foreground)]/60 max-w-md">
              Commissions, custom prints, and brand asset packs available on
              request.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-block border border-[var(--main)] bg-[var(--main)] text-[#0a0a0a] font-semibold py-3 px-8 hover:bg-transparent hover:text-[var(--main)] transition-colors"
          >
            Request a quote
          </Link>
        </div>
      </section>
    </div>
  );
}