import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import logoImage from "@assets/almansi logo_1754374756001.png";

const navigationItems = [
  { href: "#home", label: "الرئيسية", labelEn: "Home" },
  { href: "#inventory", label: "المخزون", labelEn: "Inventory" },
  { href: "#contact", label: "اتصل بنا", labelEn: "Contact" },
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [language, setLanguage] = useState<"ar" | "en">("ar");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  const toggleLanguage = () => {
    setLanguage(language === "ar" ? "en" : "ar");
    // In a real app, this would trigger a language change context
  };

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight;
      const scrollY = window.scrollY;
      
      // Hide navbar when scrolling past hero section
      setIsVisible(scrollY <= heroHeight);
      
      // Background change for when navbar is visible and scrolled
      setIsScrolled(scrollY > heroHeight * 0.1);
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
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200' 
          : 'bg-transparent'
      } ${
        isVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
      }`} 
      dir="rtl"
      style={{
        transform: isVisible ? 'translateY(0)' : 'translateY(-100%)',
        transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.5s ease'
      }}
    >
      <div 
        className="max-w-7xl mx-auto"
        style={{
          padding: '0 2rem',
          width: '100%',
          boxSizing: 'border-box'
        }}
      >
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr auto',
            alignItems: 'center',
            height: '5rem',
            width: '100%',
            gap: '2rem'
          }}
        >
          {/* Desktop Navigation - Professional Grid Layout */}
          <nav 
            className="hidden md:block"
            style={{
              gridColumn: '1',
              justifySelf: 'start'
            }}
          >
            <ul 
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '2.5rem',
                listStyle: 'none',
                margin: 0,
                padding: 0
              }}
            >
              {navigationItems.map((item) => (
                <li key={item.href} style={{ margin: 0 }}>
                  <button
                    onClick={() => scrollToSection(item.href)}
                    className={`transition-all font-medium ${
                      isScrolled 
                        ? 'text-gray-800 hover:text-[#9C9C93]' 
                        : 'text-white hover:text-[#9C9C93]'
                    }`}
                    style={{
                      fontSize: '1.1rem',
                      fontWeight: '500',
                      padding: '0.75rem 1.5rem',
                      borderRadius: '0.5rem',
                      border: 'none',
                      background: 'transparent',
                      cursor: 'pointer',
                      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                      position: 'relative',
                      overflow: 'hidden'
                    }}
                    onMouseEnter={(e) => {
                      if (!isScrolled) {
                        e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                        e.currentTarget.style.backdropFilter = 'blur(10px)';
                      } else {
                        e.currentTarget.style.backgroundColor = 'rgba(156, 156, 147, 0.1)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                      e.currentTarget.style.backdropFilter = 'none';
                    }}
                  >
                    {language === "ar" ? item.label : item.labelEn}
                  </button>
                </li>
              ))}
              <li style={{ margin: 0 }}>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={toggleLanguage}
                  className={`transition-all ${
                    isScrolled 
                      ? 'bg-transparent border-gray-600 text-gray-800 hover:bg-gray-800 hover:text-white' 
                      : 'bg-transparent border-white text-white hover:bg-white hover:text-black'
                  }`}
                  style={{
                    borderRadius: '0.5rem',
                    padding: '0.5rem 1rem',
                    fontSize: '0.9rem',
                    fontWeight: '500',
                    borderWidth: '2px',
                    backdropFilter: 'blur(5px)',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                  }}
                >
                  {language === "ar" ? "English" : "العربية"}
                </Button>
              </li>
            </ul>
          </nav>

          {/* Logo - Professional Right Alignment */}
          <div 
            style={{
              gridColumn: '2',
              justifySelf: 'end',
              display: 'flex',
              alignItems: 'center',
              height: '100%'
            }}
          >
            <div 
              style={{
                width: '6rem',
                height: '6rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              <img 
                src={logoImage} 
                alt="المنسي اخوان لتجارة السيارات" 
                style={{
                  width: '5rem',
                  height: '5rem',
                  objectFit: 'contain',
                  filter: 'drop-shadow(0 4px 12px rgba(0, 0, 0, 0.4))',
                  transition: 'filter 0.3s ease'
                }}
              />
            </div>
          </div>

          {/* Mobile Menu - Professional Layout */}
          <div 
            className="md:hidden"
            style={{
              position: 'absolute',
              left: '2rem',
              top: '50%',
              transform: 'translateY(-50%)'
            }}
          >
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className={`transition-all ${
                    isScrolled 
                      ? 'text-gray-800 hover:bg-gray-200' 
                      : 'text-white hover:bg-white/20'
                  }`}
                  style={{
                    padding: '0.75rem',
                    borderRadius: '0.5rem',
                    backdropFilter: 'blur(5px)',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                  }}
                >
                  <Menu className="w-6 h-6" />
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
      </div>
    </nav>
  );
}
