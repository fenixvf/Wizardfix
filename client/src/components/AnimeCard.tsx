import { type Anime } from "@shared/schema";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";

interface AnimeCardProps {
  anime: Anime;
  index: number;
}

export function AnimeCard({ anime, index }: AnimeCardProps) {
  return (
    <Link href={`/anime/${anime.id}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: index * 0.05 }}
        className="group relative cursor-pointer"
      >
        <div className="relative aspect-[2/3] overflow-hidden rounded-xl border border-primary/20 bg-card shadow-lg transition-all duration-300 group-hover:border-primary/60 group-hover:shadow-[0_0_20px_rgba(138,43,226,0.3)] group-hover:-translate-y-1">
          {/* Image */}
          <div className="absolute inset-0 bg-secondary/20">
            {anime.coverImage ? (
              <img
                src={anime.coverImage}
                alt={anime.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            ) : (
              <div className="h-full w-full flex items-center justify-center bg-secondary text-muted-foreground">
                No Image
              </div>
            )}
          </div>
          
          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

          {/* Content */}
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <h3 className="font-display text-lg leading-tight text-white group-hover:text-primary transition-colors line-clamp-2 drop-shadow-md">
              {anime.title}
            </h3>
            <div className="mt-2 flex items-center justify-between text-xs text-gray-300">
              <span className="flex items-center gap-1 text-yellow-400">
                <FaStar className="w-3 h-3" />
                {anime.rating}
              </span>
              <span className="bg-primary/20 px-2 py-0.5 rounded border border-primary/30 text-primary-foreground/90 font-mono">
                {anime.status}
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
