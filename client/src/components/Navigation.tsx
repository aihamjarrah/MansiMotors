import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import logoImage from "@assets/Pokecut_1754214321257_1754214363777.png";

const navigationItems = [
  { href: "#home", label: "الرئيسية", labelEn: "Home" },
  { href: "#inventory", label: "المخزون", labelEn: "Inventory" },
  { href: "#services", label: "الخدمات", labelEn: "Services" },
  { href: "#about", label: "من نحن", labelEn: "About" },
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
    <nav className="bg-background border-b border-border shadow-sm sticky top-0 z-50" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 flex items-center justify-center">
              <img 
                src={logoImage} 
                alt="المنسي اخوان لتجارة السيارات" 
                className="w-10 h-10 object-contain"
              />
            </div>
            <div className="text-lg font-bold text-primary professional-text">المنسي اخوان</div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navigationItems.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className="text-gray-700 hover:text-primary transition-colors"
              >
                {language === "ar" ? item.label : item.labelEn}
              </button>
            ))}

            <Button
              variant="default"
              size="sm"
              onClick={toggleLanguage}
              className="ml-4"
            >
              {language === "ar" ? "English" : "العربية"}
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm" className="md:hidden">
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
