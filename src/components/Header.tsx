import { Menu } from "lucide-react";
import { Button } from "./ui/button";

export function Header() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div className="font-semibold text-xl">ARCH. STUDIO</div>
        <nav className="hidden md:flex items-center gap-8">
          <button onClick={() => scrollToSection("home")} className="hover:text-gray-600 transition-colors">
            Home
          </button>
          <button onClick={() => scrollToSection("about")} className="hover:text-gray-600 transition-colors">
            About
          </button>
          <button onClick={() => scrollToSection("projects")} className="hover:text-gray-600 transition-colors">
            Projects
          </button>
          <button onClick={() => scrollToSection("services")} className="hover:text-gray-600 transition-colors">
            Services
          </button>
          <button onClick={() => scrollToSection("contact")} className="hover:text-gray-600 transition-colors">
            Contact
          </button>
        </nav>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-5 w-5" />
        </Button>
      </div>
    </header>
  );
}
