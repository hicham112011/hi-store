import Link from "next/link";
import { Phone, ShoppingCart } from "lucide-react";
import { Button } from "./ui/button";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container flex h-20 max-w-screen-2xl items-center justify-between">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <span className="font-bold text-3xl font-headline sm:inline-block">
            HI-STORE
          </span>
        </Link>
        <nav className="flex items-center gap-6">
           <Link href="/contact" className="text-base font-medium text-gray-600 hover:text-gray-900 transition-colors">
              اتصل بنا
           </Link>
          <ShoppingCart className="h-6 w-6 text-gray-500" />
        </nav>
      </div>
    </header>
  );
}
