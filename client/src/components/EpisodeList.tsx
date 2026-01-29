import { type Episode } from "@shared/schema";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { FaPlay } from "react-icons/fa";

interface EpisodeListProps {
  episodes: Episode[];
  currentEpisodeId?: number;
}

export function EpisodeList({ episodes, currentEpisodeId }: EpisodeListProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {episodes.map((episode, idx) => {
        const isCurrent = episode.id === currentEpisodeId;
        
        return (
          <Link key={episode.id} href={`/watch/${episode.id}`}>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              className={`
                group relative flex items-center gap-4 p-3 rounded-lg border cursor-pointer overflow-hidden transition-all duration-300
                ${isCurrent 
                  ? "bg-primary/10 border-primary shadow-[0_0_15px_rgba(138,43,226,0.2)]" 
                  : "bg-secondary/40 border-primary/10 hover:bg-secondary/60 hover:border-primary/40"}
              `}
            >
              {/* Thumbnail Area */}
              <div className="relative w-24 h-16 flex-shrink-0 bg-black rounded overflow-hidden border border-white/10 group-hover:border-primary/50 transition-colors">
                {episode.thumbnailUrl ? (
                  <img src={episode.thumbnailUrl} alt="" className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity" />
                ) : (
                  <div className="w-full h-full bg-secondary flex items-center justify-center">
                    <span className="text-xs text-muted-foreground">Ep {episode.number}</span>
                  </div>
                )}
                
                {/* Play Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                  <FaPlay className="text-white w-4 h-4 drop-shadow-lg" />
                </div>
              </div>

              {/* Info Area */}
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline justify-between mb-1">
                  <span className={`text-xs font-bold font-mono ${isCurrent ? "text-primary" : "text-muted-foreground group-hover:text-primary/80"}`}>
                    EPISODE {episode.number}
                  </span>
                </div>
                <h4 className={`font-display text-sm truncate ${isCurrent ? "text-white" : "text-gray-300 group-hover:text-white"}`}>
                  {episode.title}
                </h4>
              </div>
            </motion.div>
          </Link>
        );
      })}
    </div>
  );
}
