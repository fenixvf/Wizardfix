import { useRoute, Link } from "wouter";
import { Navbar } from "@/components/Navbar";
import { useAnime, useEpisodes } from "@/hooks/use-animes";
import { EpisodeList } from "@/components/EpisodeList";
import { FaPlay, FaStar, FaCalendarAlt, FaFilm } from "react-icons/fa";
import { motion } from "framer-motion";

export default function AnimeDetails() {
  const [match, params] = useRoute("/anime/:id");
  const id = parseInt(params?.id || "0");

  const { data: anime, isLoading: animeLoading } = useAnime(id);
  const { data: episodes, isLoading: episodesLoading } = useEpisodes(id);

  if (animeLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="h-[50vh] bg-secondary/20 animate-pulse" />
        <div className="container mx-auto px-4 py-8 space-y-4">
          <div className="h-8 w-1/3 bg-secondary/30 rounded animate-pulse" />
          <div className="h-4 w-2/3 bg-secondary/30 rounded animate-pulse" />
        </div>
      </div>
    );
  }

  if (!anime) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center text-center">
        <h1 className="text-4xl font-display text-primary mb-4">404</h1>
        <p className="text-muted-foreground mb-6">This scroll has been lost to time.</p>
        <Link href="/" className="rpg-button">Return Home</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <Navbar />

      {/* Banner Header */}
      <div className="relative w-full h-[50vh] md:h-[60vh] lg:h-[70vh]">
        <div className="absolute inset-0">
          <img 
            src={anime.bannerImage || anime.coverImage} 
            alt={anime.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
          <div className="absolute inset-0 bg-background/30 backdrop-blur-[2px]" />
        </div>

        <div className="absolute bottom-0 left-0 right-0 py-12">
          <div className="container mx-auto px-4 flex flex-col md:flex-row gap-8 items-end">
            {/* Cover Image */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              className="hidden md:block w-64 flex-shrink-0 rounded-xl overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.5)] border-2 border-primary/30"
            >
              <img src={anime.coverImage} alt={anime.title} className="w-full h-auto" />
            </motion.div>

            {/* Title & Info */}
            <div className="flex-1 space-y-6 mb-4">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <div className="flex flex-wrap gap-2 mb-4">
                  {anime.genres?.map((genre, i) => (
                    <span key={i} className="px-3 py-1 rounded-full bg-secondary/80 border border-primary/30 text-xs font-semibold text-primary-foreground tracking-wide">
                      {typeof genre === 'string' ? genre : (genre as any).name || 'Genre'}
                    </span>
                  ))}
                </div>
                <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-2 text-glow">
                  {anime.title}
                </h1>
              </motion.div>

              <div className="flex flex-wrap items-center gap-6 text-sm md:text-base text-gray-300">
                <div className="flex items-center gap-2">
                  <FaStar className="text-yellow-400" />
                  <span className="font-bold">{anime.rating}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FaCalendarAlt className="text-primary/70" />
                  <span>{anime.releaseYear}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FaFilm className="text-primary/70" />
                  <span>{anime.type}</span>
                </div>
                <div className="px-2 py-0.5 rounded bg-green-900/40 border border-green-500/30 text-green-200 text-xs uppercase font-bold tracking-wider">
                  {anime.status}
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                {episodes && episodes.length > 0 ? (
                  <Link href={`/watch/${episodes[0].id}`} className="rpg-button flex items-center gap-2">
                    <FaPlay className="w-3 h-3" />
                    <span>Watch Episode 1</span>
                  </Link>
                ) : (
                  <button disabled className="rpg-button opacity-50 cursor-not-allowed">
                    Coming Soon
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main Column */}
        <div className="lg:col-span-2 space-y-12">
          {/* Synopsis */}
          <section>
            <h2 className="text-2xl font-display text-primary mb-4 border-b border-primary/20 pb-2">
              Synopsis
            </h2>
            <p className="text-lg text-gray-300 leading-relaxed font-body">
              {anime.description}
            </p>
          </section>

          {/* Episodes */}
          <section>
            <h2 className="text-2xl font-display text-primary mb-6 border-b border-primary/20 pb-2 flex justify-between items-baseline">
              <span>Grimoire Chapters</span>
              <span className="text-sm font-body text-muted-foreground">{episodes?.length || 0} Episodes</span>
            </h2>
            
            {episodesLoading ? (
              <div className="space-y-2">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="h-20 bg-secondary/30 rounded animate-pulse" />
                ))}
              </div>
            ) : episodes && episodes.length > 0 ? (
              <EpisodeList episodes={episodes} />
            ) : (
              <p className="text-muted-foreground italic">No episodes available yet.</p>
            )}
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          <div className="bg-card p-6 rounded-xl border border-primary/20 shadow-lg">
            <h3 className="text-xl font-display text-white mb-4">Details</h3>
            <div className="space-y-4 text-sm">
              <div className="flex justify-between py-2 border-b border-white/5">
                <span className="text-muted-foreground">Format</span>
                <span className="text-white">{anime.type}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-white/5">
                <span className="text-muted-foreground">Released</span>
                <span className="text-white">{anime.releaseYear}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-white/5">
                <span className="text-muted-foreground">Status</span>
                <span className="text-white">{anime.status}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
