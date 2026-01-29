import { Navbar } from "@/components/Navbar";
import { useAnimes, useGenres } from "@/hooks/use-animes";
import { AnimeCard } from "@/components/AnimeCard";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { GiScrollQuill } from "react-icons/gi";

export default function Home() {
  // Simple URL param parsing for search (wouter doesn't have useSearchParams equivalent easily)
  const getSearchParam = () => {
    const params = new URLSearchParams(window.location.search);
    return params.get("search") || "";
  };

  const [search, setSearch] = useState(getSearchParam());
  const [selectedGenre, setSelectedGenre] = useState<string>("");
  
  const { data: animes, isLoading: animesLoading } = useAnimes({ 
    search: search || undefined, 
    genre: selectedGenre || undefined 
  });
  
  const { data: genres } = useGenres();

  // Hero Anime (Just pick the first one for now, or random)
  const heroAnime = animes && animes.length > 0 ? animes[0] : null;

  return (
    <div className="min-h-screen bg-background pb-20">
      <Navbar />

      {/* Hero Section - Only show if no search/filter active */}
      {!search && !selectedGenre && heroAnime && (
        <div className="relative h-[60vh] w-full overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src={heroAnime.bannerImage} 
              alt="Hero Banner" 
              className="w-full h-full object-cover object-top opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent" />
          </div>

          <div className="container mx-auto px-4 h-full relative flex items-center">
            <div className="max-w-2xl space-y-6">
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <span className="inline-block px-3 py-1 mb-4 rounded-full bg-primary/20 border border-primary/40 text-primary-foreground text-sm font-semibold tracking-wider">
                  FEATURED SCROLL
                </span>
                <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-4 text-glow leading-tight">
                  {heroAnime.title}
                </h1>
                <p className="text-lg text-gray-300 line-clamp-3 mb-8 max-w-xl font-body leading-relaxed">
                  {heroAnime.description}
                </p>
                <a 
                  href={`/anime/${heroAnime.id}`}
                  className="rpg-button inline-flex items-center gap-2 group"
                >
                  <span>Read Scroll</span>
                  <GiScrollQuill className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Filters */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <h2 className="text-3xl font-display font-bold text-primary flex items-center gap-2">
            <span className="text-4xl text-white">Latest</span> Chronicles
          </h2>
          
          {genres && (
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedGenre("")}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  selectedGenre === "" 
                    ? "bg-primary text-white shadow-[0_0_10px_rgba(138,43,226,0.4)]" 
                    : "bg-secondary text-gray-400 hover:text-white hover:bg-secondary/80"
                }`}
              >
                All
              </button>
              {genres.map(g => (
                <button
                  key={g.id}
                  onClick={() => setSelectedGenre(g.name)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                    selectedGenre === g.name 
                      ? "bg-primary text-white shadow-[0_0_10px_rgba(138,43,226,0.4)]" 
                      : "bg-secondary text-gray-400 hover:text-white hover:bg-secondary/80"
                  }`}
                >
                  {g.name}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Grid */}
        {animesLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {[...Array(10)].map((_, i) => (
              <div key={i} className="aspect-[2/3] bg-secondary/30 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : animes?.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            <h3 className="text-2xl font-display mb-2">No scrolls found</h3>
            <p>The archives appear empty for this query.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {animes?.map((anime, index) => (
              <AnimeCard key={anime.id} anime={anime} index={index} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
