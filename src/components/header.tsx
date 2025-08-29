import { ShoppingCart } from "lucide-react";
import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container flex h-20 max-w-screen-2xl items-center justify-between">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <span className="font-bold text-3xl font-headline sm:inline-block">
            HI-STORE
          </span>
        </Link>
        <div className="flex items-center gap-4">
          <ShoppingCart className="h-6 w-6 text-foreground/80" />
        </div>
      </div>
    </header>
  );
}
