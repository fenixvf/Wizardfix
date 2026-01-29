import { Navbar } from "@/components/Navbar";
import { useGenres } from "@/hooks/use-animes";
import { Link } from "wouter";
import { GiSpellBook } from "react-icons/gi";

export default function Genres() {
  const { data: genres, isLoading } = useGenres();

  return (
    <div className="min-h-screen bg-background pb-20">
      <Navbar />
      
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-display text-white mb-4 text-glow">The Grimoire</h1>
          <p className="text-xl text-muted-foreground font-body max-w-2xl mx-auto">
            Browse the ancient archives by category. Choose your path wisely, adventurer.
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-32 bg-secondary/30 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {genres?.map((genre) => (
              <Link key={genre.id} href={`/?genre=${encodeURIComponent(genre.name)}`}>
                <div className="group relative bg-card h-40 rounded-xl border border-primary/20 overflow-hidden cursor-pointer hover:border-primary hover:shadow-[0_0_20px_rgba(138,43,226,0.2)] transition-all duration-300">
                  <div className="absolute inset-0 bg-gradient-to-br from-secondary/80 to-background flex flex-col items-center justify-center p-6 text-center group-hover:scale-105 transition-transform duration-500">
                    <GiSpellBook className="w-10 h-10 text-primary mb-3 opacity-70 group-hover:opacity-100 transition-opacity" />
                    <h3 className="text-xl font-display font-bold text-white tracking-wider group-hover:text-glow transition-all">
                      {genre.name}
                    </h3>
                  </div>
                  
                  {/* Decorative corners */}
                  <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-primary/30" />
                  <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-primary/30" />
                  <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-primary/30" />
                  <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-primary/30" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
