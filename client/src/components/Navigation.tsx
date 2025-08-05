import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import logoImage from "@assets/almansi logo_1754374756001.png";

export function Navigation() {
  const { language, setLanguage, t, isRTL } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  const navigationItems = [
    { href: "#home", label: t("nav.home") },
    { href: "#cars", label: t("nav.cars") },
    { href: "#about", label: t("nav.about") },
    { href: "#services", label: t("nav.services") },
    { href: "#contact", label: t("nav.contact") },
  ];

  const toggleLanguage = () => {
    setLanguage(language === "ar" ? "en" : "ar");
  };

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight;
      const scrollY = window.scrollY;
      
      // Hide navbar when scrolling past hero section
      setIsVisible(scrollY <= heroHeight);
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
      className={`fixed top-0 w-full z-50 transition-all duration-500 bg-transparent ${
        isVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
      }`} 
      dir={isRTL ? "rtl" : "ltr"}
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
            position: 'relative',
            height: '14rem',
            width: '100%'
          }}
        >
          {/* Logo - Bottom Right, 4x Original Size (16rem) */}
          <div 
            style={{
              position: 'absolute',
              bottom: '1rem',
              right: '2rem',
              width: '18rem',
              height: '18rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
              transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              flexShrink: 0,
              zIndex: 10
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
                width: '16rem',
                height: '16rem',
                objectFit: 'contain',
                filter: 'drop-shadow(0 6px 16px rgba(0, 0, 0, 0.5))',
                transition: 'filter 0.3s ease'
              }}
              className="mt-[0px] mb-[0px] pl-[-7px] pr-[-7px] pt-[0px] pb-[0px] ml-[260px] mr-[260px]" />
          </div>

          {/* Desktop Navigation - Top Left */}
          <nav 
            className="hidden md:block"
            style={{
              position: 'absolute',
              top: '2rem',
              left: '2rem',
              zIndex: 10
            }}
          >
            <ul 
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '3rem',
                listStyle: 'none',
                margin: 0,
                padding: 0
              }}
            >
              {navigationItems.map((item) => (
                <li key={item.href} style={{ margin: 0 }}>
                  <button
                    onClick={() => scrollToSection(item.href)}
                    className="transition-all font-medium text-white hover:text-[#9C9C93]"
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
                      e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                      e.currentTarget.style.backdropFilter = 'blur(10px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                      e.currentTarget.style.backdropFilter = 'none';
                    }}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li style={{ margin: 0 }}>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={toggleLanguage}
                  className="transition-all bg-transparent border-white text-white hover:bg-white hover:text-black"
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



          {/* Mobile Menu - Top Left */}
          <div 
            className="md:hidden"
            style={{
              position: 'absolute',
              left: '2rem',
              top: '2rem',
              zIndex: 10
            }}
          >
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="transition-all text-white hover:bg-white/20"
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
              <SheetContent side={isRTL ? "right" : "left"} dir={isRTL ? "rtl" : "ltr"}>
                <div className="flex flex-col gap-4 mt-8">
                  {navigationItems.map((item) => (
                    <button
                      key={item.href}
                      onClick={() => scrollToSection(item.href)}
                      className="text-right px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-md"
                    >
                      {item.label}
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
