import { useEffect, useMemo, useState } from "react";
import { ArrowUp, MapPin, Phone, Search, Utensils, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

import MenuSection from "./components/MenuSection";
import { menuCategories } from "./data/menu";
import type { MenuCategory } from "./types/menu";
import { FaInstagram } from "react-icons/fa";

const PHONE_NUMBER = "9265353795";
const INSTAGRAM_URL = "https://www.instagram.com/surati_live_aalupuri07/";

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState(
    menuCategories[0]?.id ?? ""
  );
  const [showBackToTop, setShowBackToTop] = useState(false);

  const filteredCategories = useMemo<MenuCategory[]>(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) {
      return menuCategories;
    }

    return menuCategories
      .map((category) => ({
        ...category,
        items: category.items.filter((item) =>
          item.name.toLowerCase().includes(query)
        ),
      }))
      .filter((category) => category.items.length > 0);
  }, [searchQuery]);

  useEffect(() => {
    if (searchQuery.trim()) {
      return;
    }

    const sections = menuCategories
      .map((category) => document.getElementById(category.id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visibleSections[0]) {
          setActiveCategory(visibleSections[0].target.id);
        }
      },
      {
        rootMargin: "-150px 0px -60% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [searchQuery]);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToCategory = (categoryId: string) => {
    setActiveCategory(categoryId);

    document.getElementById(categoryId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const clearSearch = () => {
    setSearchQuery("");
  };

  return (
    <main className="min-h-screen overflow-x-clip bg-[#faf9f6] text-[#25231f]">
      {/* HEADER */}
      <header className="relative overflow-hidden bg-[#191814] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,204,48,0.16),transparent_45%)]" />

        <div className="relative mx-auto max-w-7xl px-5 pb-7 pt-5 sm:px-8 sm:pb-10 sm:pt-7">
          <div className="flex items-center justify-between gap-4">
            <a href="#" className="group flex items-center gap-3">
              <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ffd33d] text-[#191814] shadow-[0_5px_25px_rgba(255,211,61,0.2)] transition-transform duration-300 group-hover:rotate-[-6deg]">
                <Utensils size={25} strokeWidth={2.5} />
                <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-[#191814] bg-white" />
              </div>

              <div className="leading-none">
                <p className="text-lg font-black tracking-[0.04em] text-white sm:text-xl">
                  SURATI <span className="text-[#ffd33d]">LIVE</span>
                </p>
                <p className="mt-1.5 text-[9px] font-bold uppercase tracking-[0.24em] text-white/65 sm:text-[10px]">
                  Aloopuri & Khavsa
                </p>
                <div className="mt-2 h-[2px] w-12 rounded-full bg-[#ffd33d]" />
              </div>
            </a>

            <a
              href={`tel:${PHONE_NUMBER}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold transition hover:bg-white/10 sm:px-4 sm:text-sm"
            >
              <Phone size={15} className="text-[#ffd33d]" />
              <span>Call Us</span>
            </a>
          </div>

          {/* HERO */}
          <div className="grid items-center gap-8 pt-12 sm:pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:pt-20">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#ffd33d]/25 bg-[#ffd33d]/10 px-4 py-2"
              >
                <span className="h-2 w-2 rounded-full bg-[#ffd33d]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#ffdc63]">
                  Fresh • Tasty • Made with Love
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="max-w-2xl text-4xl font-black leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl"
              >
                Your Favourite
                <span className="block text-[#ffd33d]">Aloopuri & Khavsa</span>
                <span className="block">Starts Here.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-5 max-w-lg text-sm leading-7 text-white/60 sm:text-base"
              >
                Explore our menu, discover your favourite flavours, and enjoy
                the delicious taste of Aloopuri & Khavsa.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mt-7 flex flex-wrap gap-3"
              >
                <a
                  href="#menu"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#ffd33d] px-5 py-3 text-sm font-extrabold text-[#211d11] transition hover:bg-[#ffe06c]"
                >
                  Explore Menu
                  <span aria-hidden="true">↓</span>
                </a>

                <a
                  href={`tel:${PHONE_NUMBER}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  <Phone size={16} />
                  Contact Us
                </a>
              </motion.div>
            </div>

            {/* HERO IMAGE */}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative mx-auto w-full max-w-lg"
            >
              <div className="group relative aspect-[3/2] overflow-hidden rounded-3xl border border-white/10 bg-[#211f19] shadow-[0_25px_70px_rgba(0,0,0,0.35)]">
                {/* Food photography */}
                <img
                  src="/images/branding/hero-food.png"
                  alt="Surati Live Aloopuri and Khavsa"
                  loading="eager"
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                />

                {/* Subtle bottom gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

                {/* Compact tagline */}
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7">
                  <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#ffd33d]">
                    Taste the Difference
                  </p>

                  <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    Made for Food Lovers.
                  </h3>

                  <div className="mt-3 h-1 w-12 rounded-full bg-[#ffd33d]" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* BOTTOM BRAND STRIP */}
        <div className="relative border-t border-white/10 bg-white/[0.03]">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-7 gap-y-3 px-5 py-4 text-[10px] font-bold uppercase tracking-[0.15em] text-white/60 sm:gap-x-12 sm:text-xs">
            <span>Freshly Prepared</span>
            <span className="text-[#ffd33d]">✦</span>
            <span>Delicious Flavours</span>
            <span className="text-[#ffd33d]">✦</span>
            <span>Made with Love</span>
          </div>
        </div>
      </header>

      {/* MENU AREA */}
      <div id="menu" className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* MENU INTRO */}
        <section className="pb-6 pt-12 text-center sm:pt-16">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#ad8200]">
            Discover Our Flavours
          </p>

          <h2 className="mt-3 text-3xl font-black tracking-tight text-[#25231f] sm:text-4xl">
            Explore Our Menu
          </h2>

          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#888174]">
            Find something delicious for every craving.
          </p>
        </section>

        {/* SEARCH */}
        <div className="sticky top-0 z-30 -mx-5 border-y border-[#eee9df] bg-[#faf9f6]/95 px-5 py-4 backdrop-blur-xl sm:-mx-8 sm:px-8">
          <div className="mx-auto flex max-w-3xl flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search
                size={19}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#a39b8d]"
              />

              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search Aloopuri, Khavsa, flavours..."
                aria-label="Search menu items"
                className="h-12 w-full rounded-xl border border-[#e9e3d8] bg-white pl-12 pr-12 text-sm text-[#25231f] outline-none transition placeholder:text-[#aaa397] focus:border-[#e4bd38] focus:ring-4 focus:ring-[#ffd33d]/15"
              />

              {searchQuery && (
                <button
                  type="button"
                  onClick={clearSearch}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-[#898174] transition hover:bg-[#f3f0e9] hover:text-[#25231f]"
                >
                  <X size={17} />
                </button>
              )}
            </div>

            <div className="flex h-12 items-center justify-center rounded-xl bg-[#fff5d0] px-4 text-xs font-bold text-[#8d6b00]">
              {filteredCategories.reduce(
                (total, category) => total + category.items.length,
                0
              )}{" "}
              Items
            </div>
          </div>

          {/* CATEGORY NAVIGATION */}
          {!searchQuery.trim() && (
            <nav
              aria-label="Menu categories"
              className="mx-auto mt-3 flex max-w-7xl gap-2 overflow-x-auto pb-1"
            >
              {menuCategories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => scrollToCategory(category.id)}
                  className={`shrink-0 rounded-full px-4 py-2.5 text-xs font-bold transition ${
                    activeCategory === category.id
                      ? "bg-[#25231f] text-[#ffd33d] shadow-sm"
                      : "border border-[#e9e3d8] bg-white text-[#777064] hover:border-[#e3c45b] hover:text-[#25231f]"
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </nav>
          )}
        </div>

        {/* MENU SECTIONS */}
        <div className="min-h-[350px] pb-16 pt-5">
          <AnimatePresence mode="wait">
            {filteredCategories.length > 0 ? (
              <motion.div
                key={searchQuery.trim().toLowerCase() || "all"}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                {filteredCategories.map((category, index) => (
                  <MenuSection
                    key={category.id}
                    category={category}
                    index={index}
                  />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex min-h-[300px] flex-col items-center justify-center text-center"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#fff3c8] text-[#a87900]">
                  <Search size={28} />
                </div>

                <h3 className="mt-5 text-xl font-extrabold text-[#25231f]">
                  No items found
                </h3>

                <p className="mt-2 max-w-xs text-sm leading-6 text-[#8b8478]">
                  We couldn't find any menu items matching "{searchQuery}". Try
                  searching for another item.
                </p>

                <button
                  type="button"
                  onClick={clearSearch}
                  className="mt-5 rounded-xl bg-[#25231f] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#403b31]"
                >
                  Clear Search
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* CONTACT SECTION */}
      <section className="bg-[#201e18] px-5 py-12 text-white sm:px-8 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 md:grid-cols-[1fr_1fr] md:items-center">
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#ffd33d]">
                Visit Us
              </p>

              <h2 className="mt-3 text-3xl font-black sm:text-4xl">
                Come & Enjoy
                <span className="block text-[#ffd33d]">
                  Something Delicious.
                </span>
              </h2>

              <p className="mt-4 max-w-md text-sm leading-7 text-white/55">
                Visit Surati Live Aloopuri & Khavsa and enjoy your favourite
                flavours.
              </p>
            </div>

            <div className="space-y-4">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Shaktinath+Circle+Near+SBI+Bank+Bharuch+Gujarat"
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:bg-white/[0.08]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ffd33d] text-[#201e18]">
                  <MapPin size={20} />
                </div>

                <div>
                  <p className="text-sm font-bold">Our Location</p>
                  <p className="mt-1 text-xs leading-6 text-white/55">
                    Shaktinath Circle, Near SBI Bank, Bharuch, Gujarat
                  </p>
                </div>
              </a>

              <a
                href={`tel:${PHONE_NUMBER}`}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:bg-white/[0.08]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ffd33d] text-[#201e18]">
                  <Phone size={20} />
                </div>

                <div>
                  <p className="text-sm font-bold">Call Us</p>
                  <p className="mt-1 text-xs text-white/55">
                    +91 {PHONE_NUMBER}
                  </p>
                </div>
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:bg-white/[0.08]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ffd33d] text-[#201e18]">
                  {/* <Instagram size={20} /> */}
                  <FaInstagram className="h-5 w-5" />
                </div>

                <div>
                  <p className="text-sm font-bold">Follow Us on Instagram</p>
                  <p className="mt-1 text-xs text-white/55">
                    @surati_live_aalupuri07
                  </p>
                </div>
              </a>
            </div>
          </div>

          <div className="mt-12 border-t border-white/10 pt-6 text-center">
            <p className="text-xs text-white/40">
              © {new Date().getFullYear()} Surati Live Aloopuri & Khavsa. All
              rights reserved.
            </p>
            <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#ffd33d]/70">
              Made with Love
            </p>
          </div>
        </div>
      </section>

      {/* BACK TO TOP */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#ffd33d] text-[#201e18] shadow-lg transition hover:scale-105 hover:bg-[#ffe06c]"
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </main>
  );
}

export default App;
