
"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Menu,
  ShoppingBag,
  X,
} from "lucide-react";

const products = [
  {
    name: "Oversized Essential",
    category: "TOPS / UNISEX",
    price: "Rp 289.000",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900",
    color: "WHITE",
  },
  {
    name: "Urban Street Jacket",
    category: "OUTERWEAR",
    price: "Rp 549.000",
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=900",
    color: "BLACK",
  },
  {
    name: "Daily Form Shirt",
    category: "SHIRTS",
    price: "Rp 329.000",
    image:
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=900",
    color: "CREAM",
  },
];

export default function Home() {
  const [cart, setCart] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen overflow-hidden bg-[#f8f7f4] text-[#171717]">
      {/* Announcement */}
      <div className="bg-[#d9c9ff] px-4 py-2 text-center text-[10px] font-bold tracking-[0.2em] md:text-xs">
        NEW SEASON, NEW ENERGY — FREE SHIPPING FOR ORDERS OVER Rp500K
      </div>

      {/* Navbar */}
      <nav className="relative z-30 flex items-center justify-between border-b border-black/10 px-5 py-5 md:px-12">
        <a href="#" className="text-2xl font-black tracking-[-0.09em] md:text-3xl">
          CiscoGrailed<span className="text-[#a58aff]">.</span>
        </a>

        <div className="hidden items-center gap-9 text-xs font-bold tracking-widest md:flex">
          <a href="#collection" className="transition hover:text-[#9673ed]">COLLECTION</a>
          <a href="#story" className="transition hover:text-[#9673ed]">OUR STORY</a>
          <a href="#products" className="transition hover:text-[#9673ed]">SHOP</a>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => alert(`Your bag has ${cart} item(s).`)}
            className="flex items-center gap-2 text-xs font-bold"
          >
            <ShoppingBag size={19} />
            <span className="hidden sm:inline">BAG ({cart})</span>
            <span className="sm:hidden">{cart}</span>
          </button>
          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {menuOpen && (
          <div className="absolute left-0 top-full flex w-full flex-col gap-5 border-b border-black/10 bg-[#f8f7f4] p-6 text-sm font-bold md:hidden">
            <a href="#collection" onClick={() => setMenuOpen(false)}>COLLECTION</a>
            <a href="#story" onClick={() => setMenuOpen(false)}>OUR STORY</a>
            <a href="#products" onClick={() => setMenuOpen(false)}>SHOP</a>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="relative px-5 pb-12 pt-12 md:px-12 md:pb-20 md:pt-16">
        <div className="relative mx-auto max-w-[1500px]">
          <div className="relative z-10">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mb-5 text-[10px] font-bold tracking-[0.3em] md:text-xs"
            >
            INDEPENDENT STREETWEAR LABEL
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="text-[19vw] font-black leading-[0.72] tracking-[-0.105em] md:text-[15vw]"
            >
              DRESS
              <br />
              <span className="ml-[12vw] text-[#a58aff] md:ml-[20vw]">
                YOUR
              </span>
              <br />
              <span className="text-[#e95d70]">VIBE.</span>
            </motion.h1>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92, rotate: 3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.25 }}
            className="relative mx-auto mt-8 h-[420px] w-[88%] overflow-hidden rounded-[48%_48%_4%_4%] bg-[#d9c9ff] md:absolute md:right-[8%] md:top-0 md:mt-0 md:h-[570px] md:w-[36%]"
          >
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1200"
              alt="Fashion editorial model"
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute bottom-5 left-5 rounded-full bg-white px-4 py-2 text-[10px] font-bold tracking-widest">
              NEW DROP / 001
            </div>
          </motion.div>

          <div className="relative z-10 mt-8 flex flex-col justify-between gap-6 md:mt-12 md:flex-row md:items-end">
            <p className="max-w-xs text-sm leading-relaxed text-black/60">
              Not here to fit in. We create pieces for people who make their
              own rules. Wear what feels like you.
            </p>
            <a
              href="#products"
              className="group flex w-fit items-center gap-5 rounded-full bg-black px-7 py-4 text-xs font-bold tracking-widest text-white transition hover:bg-[#a58aff] hover:text-black"
            >
              EXPLORE COLLECTION
              <ArrowUpRight size={17} className="transition group-hover:rotate-45" />
            </a>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="overflow-hidden bg-[#d9c9ff] py-5">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          className="flex w-max gap-8 whitespace-nowrap text-3xl font-black tracking-tight md:text-5xl"
        >
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i}>
              BE YOURSELF ✳ WEAR YOUR VIBE ✳ NO RULES ✳
            </span>
          ))}
        </motion.div>
      </div>

      {/* Collection */}
      <section id="collection" className="px-5 py-20 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-10 md:grid-cols-2 md:items-end">
          <div>
            <p className="mb-4 text-[10px] font-bold tracking-[0.3em] text-[#9673ed]">
              THE NEW GENERATION
            </p>
            <h2 className="text-5xl font-black leading-[0.9] tracking-[-0.07em] md:text-7xl">
              MADE FOR
              <br />
              <span className="text-[#a58aff]">YOUR ERA.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-black/60 md:justify-self-end">
            Fashion is more than what you wear. It is how you show up,
            how you move, and how you express yourself without saying a word.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <motion.div
            whileHover={{ y: -8 }}
            className="relative h-[420px] overflow-hidden bg-[#e9e1d7] md:h-[570px]"
          >
            <img
              src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1200"
              alt="Streetwear fashion collection"
              className="h-full w-full object-cover transition duration-700 hover:scale-105"
            />
            <div className="absolute bottom-6 left-6 text-white">
              <p className="text-xs font-bold tracking-widest">01 / EVERYDAY</p>
              <h3 className="text-4xl font-black">DAILY UNIFORM.</h3>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -8 }}
            className="relative h-[420px] overflow-hidden bg-[#e8b9bd] md:mt-24 md:h-[570px]"
          >
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200"
              alt="Contemporary street fashion"
              className="h-full w-full object-cover transition duration-700 hover:scale-105"
            />
            <div className="absolute bottom-6 left-6 text-white">
              <p className="text-xs font-bold tracking-widest">02 / STATEMENT</p>
              <h3 className="text-4xl font-black">STAND OUT.</h3>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="bg-[#eeebf5] px-5 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-12 flex items-end justify-between gap-4">
            <div>
              <p className="mb-3 text-[10px] font-bold tracking-[0.3em] text-[#9673ed]">
                CURATED FOR YOU
              </p>
              <h2 className="text-5xl font-black tracking-[-0.07em] md:text-7xl">
                THE PICKS<span className="text-[#e95d70]">.</span>
              </h2>
            </div>
            <a href="#products" className="hidden items-center gap-2 text-xs font-bold md:flex">
              VIEW ALL <ArrowRight size={16} />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => (
              <motion.article
                key={product.name}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                className="group"
              >
                <div className="relative h-[390px] overflow-hidden bg-white md:h-[460px]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 bg-white px-3 py-2 text-[9px] font-bold tracking-widest">
                    NEW ARRIVAL
                  </span>
                  <button
                    onClick={() => setCart((current) => current + 1)}
                    className="absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-white transition hover:bg-[#a58aff]"
                    aria-label={`Add ${product.name} to bag`}
                  >
                    <ShoppingBag size={18} />
                  </button>
                </div>
                <div className="flex items-start justify-between gap-3 py-4">
                  <div>
                    <p className="mb-2 text-[9px] font-bold tracking-widest text-black/40">
                      {product.category} / {product.color}
                    </p>
                    <h3 className="font-bold">{product.name}</h3>
                  </div>
                  <p className="whitespace-nowrap text-sm font-bold">{product.price}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Brand story */}
      <section id="story" className="relative overflow-hidden bg-[#171717] px-5 py-24 text-white md:px-12 md:py-36">
        <div className="relative z-10 mx-auto max-w-[1400px]">
          <p className="mb-8 text-[10px] font-bold tracking-[0.3em] text-[#c6afff]">
            THIS IS YOUR SPACE
          </p>
          <h2 className="max-w-5xl text-6xl font-black leading-[0.85] tracking-[-0.08em] md:text-[10vw]">
            NO ONE
            <br />
            DEFINES
            <br />
            <span className="text-[#c6afff]">YOUR STYLE.</span>
          </h2>
          <div className="mt-12 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <p className="max-w-sm text-sm leading-7 text-white/50">
              We believe everyone deserves to feel confident in their own skin.
              Be bold. Be different. Be unapologetically you.
            </p>
            <a href="#products" className="flex w-fit items-center gap-4 border-b border-[#c6afff] pb-3 text-xs font-bold tracking-widest transition hover:text-[#c6afff]">
              FIND YOUR STYLE <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
        <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#a58aff]/20 blur-3xl" />
      </section>

      {/* Footer */}
      <footer className="bg-[#f8f7f4] px-5 py-12 md:px-12">
        <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <a href="#" className="text-5xl font-black tracking-[-0.1em]">
              CiscoGrailed<span className="text-[#a58aff]">.</span>
            </a>
            <p className="mt-3 text-xs text-black/50">
              Wear your energy. Own your story.
            </p>
          </div>
          <div className="text-xs leading-7 text-black/50 md:text-right">
            <p>INSTAGRAM · TIKTOK · CONTACT</p>
            <p>© 2026 CiscoGrailed STUDIO. ALL RIGHTS RESERVED.</p>
          </div>
        </div>
      </footer>

      <a
        href="#"
        aria-label="Back to top"
        className="fixed bottom-5 right-5 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-black text-white shadow-lg transition hover:bg-[#a58aff] hover:text-black"
      >
        <ArrowDown className="rotate-180" size={18} />
      </a>
    </main>
  );
}
