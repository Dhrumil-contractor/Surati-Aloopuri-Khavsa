import { motion } from "framer-motion";
import type { MenuCategory } from "../types/menu";
import MenuItemCard from "./MenuItemCard";

interface MenuSectionProps {
  category: MenuCategory;
  index?: number;
}

export default function MenuSection({ category, index = 0 }: MenuSectionProps) {
  if (category.items.length === 0) {
    return null;
  }

  return (
    <section id={category.id} className="scroll-mt-36 py-7 sm:py-9">
      {/* CATEGORY HEADING */}
      <motion.div
        initial={{ opacity: 0, x: -15 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="mb-5 flex items-end justify-between gap-4"
      >
        <div>
          <div className="mb-2 flex items-center gap-2">
            <span className="h-1 w-8 rounded-full bg-[#f5c52d]" />

            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#a87900]">
              Menu {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <h2 className="text-2xl font-black tracking-tight text-[#25231f] sm:text-3xl">
            {category.name}
          </h2>

          {category.description && (
            <p className="mt-1.5 text-sm text-[#8b8478]">
              {category.description}
            </p>
          )}
        </div>

        <span className="shrink-0 rounded-full border border-[#eee5d3] bg-white px-3 py-1.5 text-xs font-semibold text-[#827968]">
          {category.items.length} Items
        </span>
      </motion.div>

      {/* CATEGORY IMAGE - ONLY ONE IMAGE PER CATEGORY */}
      {category.image && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="relative mb-5 h-52 overflow-hidden rounded-2xl bg-[#f3efe6] sm:h-64 lg:h-80"
        >
          <img
            src={category.image}
            alt={category.name}
            loading="lazy"
            className="h-full w-full object-cover object-center"
          />
        </motion.div>
      )}

      {/* MENU ITEMS */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {category.items.map((item, itemIndex) => (
          <MenuItemCard key={item.id} item={item} index={itemIndex} />
        ))}
      </div>
    </section>
  );
}
