import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import type { MenuItem } from "../types/menu";

interface MenuItemCardProps {
  item: MenuItem;
  index?: number;
}

export default function MenuItemCard({ item, index = 0 }: MenuItemCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.3,
        delay: Math.min(index * 0.035, 0.18),
      }}
      className="group flex items-center justify-between gap-4 rounded-xl border border-[#eee8dc] bg-white p-4 transition-all duration-300 hover:border-[#e8cf78] hover:shadow-[0_6px_20px_rgba(35,25,10,0.06)]"
    >
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-sm font-bold text-[#25231f] sm:text-base">
            {item.name}
          </h3>

          {item.isPopular && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#fff4c7] px-2 py-1 text-[9px] font-extrabold uppercase tracking-wide text-[#a87900]">
              <Sparkles size={11} />
              Popular
            </span>
          )}
        </div>

        {item.description && (
          <p className="mt-1 text-xs leading-relaxed text-[#888174]">
            {item.description}
          </p>
        )}
      </div>

      <span className="shrink-0 rounded-lg bg-[#fff7d9] px-3 py-2 text-sm font-extrabold text-[#a87900] transition-colors group-hover:bg-[#ffd33d] group-hover:text-[#25231f]">
        ₹{item.price}
      </span>
    </motion.article>
  );
}
