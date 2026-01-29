import { Link, useLocation } from "wouter";
import { GiWizardFace } from "react-icons/gi";
import { IoSearch } from "react-icons/io5";
import { useState } from "react";
import { motion } from "framer-motion";

export function Navbar() {
  const [location, setLocation] = useLocation();
  const [searchValue, setSearchValue] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchValue.trim()) {
      // In a real app, you might use URL query params for search state
      // For now, let's just assume the parent component handles it or we navigate
      // Since our useAnimes hook takes params, we'd ideally navigate to "/" with params
      // But wouter doesn't support query params in navigation easily without a helper
      // This is a simplified example
      window.location.href = `/?search=${encodeURIComponent(searchValue)}`;
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-primary/20 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group cursor-pointer">
          <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-primary/50 group-hover:border-primary group-hover:shadow-[0_0_15px_rgba(138,43,226,0.5)] transition-all duration-300">
             {/* Using the user's wizard icon if available, falling back to icon */}
             <img 
               src="/wizard-icon.jpg" 
               alt="Wizard Icon" 
               className="w-full h-full object-cover"
               onError={(e) => {
                 e.currentTarget.style.display = 'none';
                 e.currentTarget.parentElement!.classList.add('bg-primary/20');
                 e.currentTarget.parentElement!.classList.add('flex');
                 e.currentTarget.parentElement!.classList.add('items-center');
                 e.currentTarget.parentElement!.classList.add('justify-center');
               }} 
             />
             <GiWizardFace className="w-6 h-6 text-primary absolute hidden group-hover:block" /> 
          </div>
          <span className="font-display text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent drop-shadow-sm group-hover:text-glow transition-all">
            Wizard Flix
          </span>
        </Link>

        <form onSubmit={handleSearch} className="hidden md:flex items-center relative max-w-md w-full mx-4">
          <input 
            type="text" 
            placeholder="Search for scrolls..." 
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="w-full bg-secondary/50 border border-primary/20 rounded-full py-2 pl-4 pr-10 focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/60 transition-all font-display tracking-wide placeholder:font-body placeholder:text-muted-foreground/50"
          />
          <button type="submit" className="absolute right-3 text-primary/70 hover:text-primary transition-colors">
            <IoSearch className="w-5 h-5" />
          </button>
        </form>

        <div className="flex items-center gap-4">
          <Link href="/genres">
            <span className="font-display text-lg text-muted-foreground hover:text-primary cursor-pointer transition-colors">
              Grimoire
            </span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
