import { useRoute, Link } from "wouter";
import { Navbar } from "@/components/Navbar";
import { useEpisode, useEpisodes, useAnime } from "@/hooks/use-animes";
import { EpisodeList } from "@/components/EpisodeList";
import { FaChevronLeft, FaChevronRight, FaArrowLeft } from "react-icons/fa";
import { useState, useEffect } from "react";

export default function Watch() {
  const [match, params] = useRoute("/watch/:id");
  const episodeId = parseInt(params?.id || "0");

  const { data: episode, isLoading: episodeLoading } = useEpisode(episodeId);
  // We need animeId to fetch other episodes. Assuming episode has animeId
  const { data: episodes } = useEpisodes(episode?.animeId || 0);
  const { data: anime } = useAnime(episode?.animeId || 0);

  // Scroll to top on episode change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [episodeId]);

  if (episodeLoading) {
    return <div className="min-h-screen bg-background flex items-center justify-center text-primary font-display animate-pulse">Summoning scroll...</div>;
  }

  if (!episode) {
    return <div className="min-h-screen bg-background flex items-center justify-center text-white">Episode not found</div>;
  }

  // Find prev/next
  const sortedEpisodes = episodes?.sort((a, b) => a.number - b.number) || [];
  const currentIndex = sortedEpisodes.findIndex(e => e.id === episode.id);
  const prevEpisode = currentIndex > 0 ? sortedEpisodes[currentIndex - 1] : null;
  const nextEpisode = currentIndex < sortedEpisodes.length - 1 ? sortedEpisodes[currentIndex + 1] : null;

  return (
    <div className="min-h-screen bg-background pb-20">
      <Navbar />

      <div className="container mx-auto px-4 py-6">
        {/* Breadcrumb */}
        <div className="mb-4">
          <Link href={`/anime/${episode.animeId}`} className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
            <FaArrowLeft className="w-3 h-3" />
            <span className="font-display">Back to {anime?.title || "Anime"}</span>
          </Link>
        </div>

        {/* Player Container */}
        <div className="relative aspect-video bg-black rounded-xl overflow-hidden shadow-[0_0_40px_rgba(138,43,226,0.15)] border-2 border-primary/20 mb-6 group">
          <iframe 
            src={episode.videoUrl} 
            className="w-full h-full border-0"
            allowFullScreen
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            title={episode.title}
          />
        </div>

        {/* Episode Controls & Info */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10 pb-8 border-b border-primary/20">
          <div>
            <h1 className="text-2xl md:text-3xl font-display text-white mb-2">
              <span className="text-primary">Ep {episode.number}:</span> {episode.title}
            </h1>
            <p className="text-muted-foreground">
              {anime?.title}
            </p>
          </div>

          <div className="flex items-center gap-4 w-full md:w-auto">
            {prevEpisode ? (
              <Link href={`/watch/${prevEpisode.id}`} className="flex-1 md:flex-none">
                <button className="w-full rpg-button flex items-center justify-center gap-2 text-sm py-3">
                  <FaChevronLeft className="w-3 h-3" /> Prev
                </button>
              </Link>
            ) : (
              <button disabled className="flex-1 md:flex-none rpg-button opacity-50 text-sm py-3">
                <FaChevronLeft className="w-3 h-3" /> Prev
              </button>
            )}

            {nextEpisode ? (
              <Link href={`/watch/${nextEpisode.id}`} className="flex-1 md:flex-none">
                <button className="w-full rpg-button flex items-center justify-center gap-2 text-sm py-3">
                  Next <FaChevronRight className="w-3 h-3" />
                </button>
              </Link>
            ) : (
              <button disabled className="flex-1 md:flex-none rpg-button opacity-50 text-sm py-3">
                Next <FaChevronRight className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>

        {/* Other Episodes */}
        <div className="space-y-6">
          <h2 className="text-xl font-display text-white border-l-4 border-primary pl-4">
            More Chapters
          </h2>
          {episodes && <EpisodeList episodes={episodes} currentEpisodeId={episode.id} />}
        </div>
      </div>
    </div>
  );
}
