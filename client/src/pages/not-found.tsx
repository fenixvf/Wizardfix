import { Link } from "wouter";
import { GiBrokenShield } from "react-icons/gi";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-background text-foreground p-4">
      <GiBrokenShield className="w-24 h-24 text-primary/50 mb-6" />
      <h1 className="text-6xl font-display font-bold text-primary mb-2 text-glow">404</h1>
      <h2 className="text-2xl font-display text-white mb-6">Page Not Found</h2>
      <p className="text-muted-foreground text-center max-w-md mb-8">
        The scroll you are looking for has been destroyed or never existed. 
        Return to the safety of the guild hall.
      </p>

      <Link href="/">
        <button className="rpg-button">
          Return Home
        </button>
      </Link>
    </div>
  );
}
