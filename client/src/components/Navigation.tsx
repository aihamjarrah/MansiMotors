import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import logoImage from "@assets/Pokecut_1754214321257_1754214363777.png";

const navigationItems = [
  { href: "#home", label: "الرئيسية", labelEn: "Home" },
  { href: "#inventory", label: "المخزون", labelEn: "Inventory" },
  { href: "#contact", label: "اتصل بنا", labelEn: "Contact" },
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [language, setLanguage] = useState<"ar" | "en">("ar");
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleLanguage = () => {
    setLanguage(language === "ar" ? "en" : "ar");
    // In a real app, this would trigger a language change context
  };

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight;
      setIsScrolled(window.scrollY > heroHeight * 0.8);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200' 
        : 'bg-transparent'
    }`} dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pl-[9px] pr-[9px] pt-[0px] pb-[0px]">
        <div className="relative w-full h-20">
          {/* Logo - Top Right */}
          <div className="absolute top-2 right-4">
            <div className="w-24 h-16 flex items-center justify-center">
              <img 
                src={logoImage} 
                alt="المنسي اخوان لتجارة السيارات" 
                className="w-16 h-16 object-contain drop-shadow-lg"
              />
            </div>
          </div>

          {/* Desktop Navigation - Floating across the page */}
          <div className="hidden md:block">
            {/* Home Link - Top Left */}
            <button
              onClick={() => scrollToSection("#home")}
              className={`absolute top-4 left-8 transition-all font-medium px-4 py-2 rounded-full ${
                isScrolled 
                  ? 'text-gray-800 hover:text-[#9C9C93] hover:bg-gray-100' 
                  : 'text-white hover:text-[#9C9C93] hover:bg-white/10'
              }`}
            >
              {language === "ar" ? "الرئيسية" : "Home"}
            </button>

            {/* Inventory Link - Top Center Left */}
            <button
              onClick={() => scrollToSection("#inventory")}
              className={`absolute top-4 left-40 transition-all font-medium px-4 py-2 rounded-full ${
                isScrolled 
                  ? 'text-gray-800 hover:text-[#9C9C93] hover:bg-gray-100' 
                  : 'text-white hover:text-[#9C9C93] hover:bg-white/10'
              }`}
            >
              {language === "ar" ? "المخزون" : "Inventory"}
            </button>

            {/* Contact Link - Top Center Right */}
            <button
              onClick={() => scrollToSection("#contact")}
              className={`absolute top-4 right-40 transition-all font-medium px-4 py-2 rounded-full ${
                isScrolled 
                  ? 'text-gray-800 hover:text-[#9C9C93] hover:bg-gray-100' 
                  : 'text-white hover:text-[#9C9C93] hover:bg-white/10'
              }`}
            >
              {language === "ar" ? "اتصل بنا" : "Contact"}
            </button>

            {/* Language Toggle - Bottom Center */}
            <Button
              variant="outline"
              size="sm"
              onClick={toggleLanguage}
              className={`absolute bottom-2 left-1/2 transform -translate-x-1/2 transition-all ${
                isScrolled 
                  ? 'bg-transparent border-gray-600 text-gray-800 hover:bg-gray-800 hover:text-white' 
                  : 'bg-transparent border-white text-white hover:bg-white hover:text-black'
              }`}
            >
              {language === "ar" ? "English" : "العربية"}
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm" className={`md:hidden absolute top-4 left-4 transition-colors ${
                isScrolled 
                  ? 'text-gray-800 hover:bg-gray-200' 
                  : 'text-white hover:bg-white/20'
              }`}>
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" dir="rtl">
              <div className="flex flex-col gap-4 mt-8">
                {navigationItems.map((item) => (
                  <button
                    key={item.href}
                    onClick={() => scrollToSection(item.href)}
                    className="text-right px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-md"
                  >
                    {language === "ar" ? item.label : item.labelEn}
                  </button>
                ))}
                <Button
                  variant="default"
                  onClick={toggleLanguage}
                  className="mt-4"
                >
                  {language === "ar" ? "English" : "العربية"}
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
