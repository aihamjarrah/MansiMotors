import { useState } from "react";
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

  const toggleLanguage = () => {
    setLanguage(language === "ar" ? "en" : "ar");
    // In a real app, this would trigger a language change context
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full z-50" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pl-[9px] pr-[9px] pt-[0px] pb-[0px]">
        <div className="flex justify-between items-center h-20">
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navigationItems.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className="text-white hover:text-[#9C9C93] transition-colors font-medium"
              >
                {language === "ar" ? item.label : item.labelEn}
              </button>
            ))}

            <Button
              variant="outline"
              size="sm"
              onClick={toggleLanguage}
              className="ml-4 bg-transparent border-white text-white hover:bg-white hover:text-black"
            >
              {language === "ar" ? "English" : "العربية"}
            </Button>
          </div>

          {/* Logo */}
          <div className="flex items-center">
            <div className="w-24 h-24 flex items-center justify-center">
              <img 
                src={logoImage} 
                alt="المنسي اخوان لتجارة السيارات" 
                className="w-20 h-20 object-contain drop-shadow-lg"
              />
            </div>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm" className="md:hidden text-white hover:bg-white/20">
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
