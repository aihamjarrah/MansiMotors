import { MessageCircle } from "lucide-react";
import logoImage from "@assets/Pokecut_1754214321257_1754214363777.png";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 flex items-center justify-center">
                <img 
                  src={logoImage} 
                  alt="المنسي اخوان لتجارة السيارات" 
                  className="w-12 h-12 object-contain"
                />
              </div>
              <div>
                <h3 className="text-2xl font-bold">المنسي اخوان</h3>
                <p className="text-gray-400">Al-Mansi Brothers Car Trading</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              شركة رائدة في تجارة السيارات بالمملكة العربية السعودية منذ 1998،
              نقدم أفضل الخدمات وأعلى معايير الجودة لعملائنا الكرام.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">روابط سريعة</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="#home"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  الرئيسية
                </a>
              </li>
              <li>
                <a
                  href="#inventory"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  المخزون
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  الخدمات
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  من نحن
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  اتصل بنا
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">خدماتنا</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  بيع السيارات
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  استبدال السيارات
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  تمويل السيارات
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  صيانة وإصلاح
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  توصيل مجاني
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 mb-4 md:mb-0">
            &copy; 2024 المنسي اخوان لتجارة السيارات. جميع الحقوق محفوظة.
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
            >
              سياسة الخصوصية
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
            >
              الشروط والأحكام
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
            >
              اتفاقية الاستخدام
            </a>
          </div>
        </div>
      </div>
      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/966501234567"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 text-green-500 w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 hover:text-white transition-colors z-40 bg-[#9c9c93]"
      >
        <i className="fab fa-whatsapp text-xl"></i>
      </a>
    </footer>
  );
}
