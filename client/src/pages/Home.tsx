import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Navigation } from "@/components/Navigation";
import { VideoBackground } from "@/components/VideoBackground";
import { CarCard } from "@/components/CarCard";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/api";
import { 
  Car, 
  Shield, 
  DollarSign, 
  ArrowUpDown, 
  Wrench, 
  Truck, 
  Star,
  MapPin,
  Phone,
  Mail,
  Clock,
  ChevronUp
} from "lucide-react";
import type { Car as CarType } from "@shared/schema";

const contactFormSchema = z.object({
  firstName: z.string().min(2, "الاسم الأول مطلوب"),
  lastName: z.string().min(2, "الاسم الأخير مطلوب"),
  email: z.string().email("البريد الإلكتروني غير صحيح"),
  phone: z.string().min(10, "رقم الهاتف غير صحيح"),
  inquiryType: z.string().min(1, "نوع الاستفسار مطلوب"),
  message: z.string().min(10, "الرسالة قصيرة جداً"),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

export default function Home() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [carFilters, setCarFilters] = useState({
    brand: "",
    year: "",
    price: "",
  });
  const { toast } = useToast();

  // Fetch cars with filters
  const carsQueryKey = ["/api/cars", 
    carFilters.brand, 
    carFilters.year, 
    carFilters.price
  ];
  
  const { data: cars = [], isLoading: carsLoading } = useQuery<CarType[]>({
    queryKey: carsQueryKey,
    queryFn: async () => {
      const params = new URLSearchParams();
      if (carFilters.brand) params.append('brand', carFilters.brand);
      if (carFilters.year) params.append('year', carFilters.year);
      if (carFilters.price) {
        if (carFilters.price.includes('-')) {
          const [min, max] = carFilters.price.split('-');
          if (min) params.append('minPrice', min);
          if (max) params.append('maxPrice', max);
        } else if (carFilters.price.endsWith('+')) {
          params.append('minPrice', carFilters.price.replace('+', ''));
        }
      }
      
      const response = await fetch(`/api/cars?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch cars');
      return response.json();
    },
  });

  // Fetch site stats
  const { data: stats } = useQuery<{
    yearsExperience: number;
    carsSold: number;
    happyClients: number;
    currentInventory: number;
  }>({
    queryKey: ["/api/stats"],
  });

  // Contact form
  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      inquiryType: "",
      message: "",
    },
  });

  // Submit contact form
  const contactMutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      const response = await apiRequest("POST", "/api/contacts", data);
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "تم الإرسال بنجاح",
        description: data.message,
      });
      form.reset();
    },
    onError: (error) => {
      toast({
        title: "خطأ في الإرسال",
        description: "حدث خطأ أثناء إرسال الرسالة",
        variant: "destructive",
      });
    },
  });

  // Back to top functionality
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.pageYOffset > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const onSubmit = (data: ContactFormData) => {
    contactMutation.mutate(data);
  };

  const applyFilters = () => {
    // Filters are automatically applied through the query key dependency
  };

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      <Navigation />
      {/* Hero Section */}
      <VideoBackground>
        <div id="home" className="text-center text-white px-4 max-w-4xl mx-auto">
          {/* Font Preview Section */}
          <div className="mb-8 p-6 bg-black bg-opacity-50 rounded-lg">
            <h3 className="text-lg mb-4 text-yellow-400">Font Preview - Choose Your Style:</h3>
            
            {/* Option 1: Amiri */}
            <div className="mb-4 p-2 border border-gray-400 rounded">
              <p className="text-sm text-gray-300 mb-1">1. Amiri (Classic Arabic Serif)</p>
              <h1 className="text-3xl md:text-5xl font-bold leading-tight text-white" style={{ fontFamily: 'Amiri, serif' }}>
                المنسي اخوان لتجارة السيارات
              </h1>
            </div>
            
            {/* Option 2: Tajawal */}
            <div className="mb-4 p-2 border border-gray-400 rounded">
              <p className="text-sm text-gray-300 mb-1">2. Tajawal (Modern Sans-Serif)</p>
              <h1 className="text-3xl md:text-5xl font-bold leading-tight text-white" style={{ fontFamily: 'Tajawal, sans-serif' }}>
                المنسي اخوان لتجارة السيارات
              </h1>
            </div>
            
            {/* Option 3: Cairo */}
            <div className="mb-4 p-2 border border-gray-400 rounded">
              <p className="text-sm text-gray-300 mb-1">3. Cairo (Contemporary)</p>
              <h1 className="text-3xl md:text-5xl font-bold leading-tight text-white" style={{ fontFamily: 'Cairo, sans-serif' }}>
                المنسي اخوان لتجارة السيارات
              </h1>
            </div>
            
            {/* Option 4: Noto Sans Arabic (Current) */}
            <div className="mb-4 p-2 border border-yellow-400 rounded bg-yellow-400 bg-opacity-10">
              <p className="text-sm text-yellow-300 mb-1">4. Noto Sans Arabic (Current Font)</p>
              <h1 className="text-3xl md:text-5xl font-bold leading-tight text-white" style={{ fontFamily: 'Noto Sans Arabic, sans-serif' }}>
                المنسي اخوان لتجارة السيارات
              </h1>
            </div>
            
            {/* Option 5: Scheherazade New */}
            <div className="mb-4 p-2 border border-gray-400 rounded">
              <p className="text-sm text-gray-300 mb-1">5. Scheherazade New (Traditional Calligraphy)</p>
              <h1 className="text-3xl md:text-5xl font-bold leading-tight text-white" style={{ fontFamily: 'Scheherazade New, serif' }}>
                المنسي اخوان لتجارة السيارات
              </h1>
            </div>
            
            <p className="text-sm text-gray-300 mt-4">Tell me which number you prefer and I'll apply it to your main heading!</p>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight tracking-tight text-white">
            المنسي اخوان لتجارة السيارات
          </h1>
          <p className="text-xl md:text-3xl mb-8 font-bold tracking-wide professional-text text-shadow-lg transform transition-all duration-300 hover:scale-105 text-[#9C9C93]">
            Al-Mansi Brothers Car Trading
          </p>
          <p className="text-lg md:text-xl mb-12 max-w-2xl mx-auto text-gray-100 professional-text">
            خبرة تمتد لعقود في تجارة السيارات الفاخرة والموثوقة
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 text-primary-foreground hover:bg-primary/90 h-11 rounded-md px-8 py-4 bg-[#9C9C93]"
              onClick={() => document.getElementById("inventory")?.scrollIntoView({ behavior: "smooth" })}
            >
              تصفح المخزون
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="px-8 py-4 border-2 border-white bg-white text-[#362f2b] hover:bg-[#362f2b] hover:text-white"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              اتصل بنا الآن
            </Button>
          </div>
        </div>
      </VideoBackground>
      {/* Stats Section */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">
                {stats?.yearsExperience || 26}+
              </div>
              <div className="text-muted-foreground">سنة خبرة</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">
                {stats?.carsSold || 5000}+
              </div>
              <div className="text-muted-foreground">سيارة مباعة</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">
                {stats?.happyClients || 3500}+
              </div>
              <div className="text-muted-foreground">عميل راضي</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">
                {stats?.currentInventory || 150}+
              </div>
              <div className="text-muted-foreground">سيارة متاحة</div>
            </div>
          </div>
        </div>
      </section>
      {/* Car Inventory Section */}
      <section id="inventory" className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">مخزون السيارات</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              تصفح مجموعتنا المتنوعة من السيارات الفاخرة والاقتصادية
            </p>
          </div>

          {/* Filter Bar */}
          <Card className="mb-12">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Select 
                  value={carFilters.brand || "all"} 
                  onValueChange={(value) => setCarFilters({...carFilters, brand: value === "all" ? "" : value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="كافة الماركات" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">كافة الماركات</SelectItem>
                    <SelectItem value="تويوتا">تويوتا</SelectItem>
                    <SelectItem value="مرسيدس">مرسيدس</SelectItem>
                    <SelectItem value="BMW">BMW</SelectItem>
                    <SelectItem value="أودي">أودي</SelectItem>
                    <SelectItem value="تسلا">تسلا</SelectItem>
                    <SelectItem value="فورد">فورد</SelectItem>
                  </SelectContent>
                </Select>

                <Select 
                  value={carFilters.year || "all"} 
                  onValueChange={(value) => setCarFilters({...carFilters, year: value === "all" ? "" : value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="كافة السنوات" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">كافة السنوات</SelectItem>
                    <SelectItem value="2024">2024</SelectItem>
                    <SelectItem value="2023">2023</SelectItem>
                    <SelectItem value="2022">2022</SelectItem>
                    <SelectItem value="2021">2021</SelectItem>
                  </SelectContent>
                </Select>

                <Select 
                  value={carFilters.price || "all"} 
                  onValueChange={(value) => setCarFilters({...carFilters, price: value === "all" ? "" : value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="كافة الأسعار" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">كافة الأسعار</SelectItem>
                    <SelectItem value="0-100000">أقل من 100,000</SelectItem>
                    <SelectItem value="100000-200000">100,000 - 200,000</SelectItem>
                    <SelectItem value="200000-500000">200,000 - 500,000</SelectItem>
                    <SelectItem value="500000+">أكثر من 500,000</SelectItem>
                  </SelectContent>
                </Select>

                <Button onClick={applyFilters} className="w-full">
                  تطبيق الفلاتر
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Car Grid */}
          {carsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-gray-300 rounded-xl h-64 mb-4"></div>
                  <div className="space-y-2">
                    <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-300 rounded w-1/2"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {cars.map((car: CarType) => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>
          )}

          {!carsLoading && cars.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">لا توجد سيارات متاحة حالياً</p>
            </div>
          )}
        </div>
      </section>
      {/* Services Section */}
      <section id="services" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-foreground mb-4">خدماتنا</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto professional-text">
              نقدم مجموعة شاملة من الخدمات لضمان حصولكم على أفضل تجربة
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="bg-primary bg-opacity-10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-opacity-20 transition-colors">
                <Car className="text-primary w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">بيع السيارات</h3>
              <p className="text-muted-foreground professional-text">
                مجموعة واسعة من السيارات الجديدة والمستعملة بأفضل الأسعار وأعلى جودة
              </p>
            </div>

            <div className="text-center group">
              <div className="bg-primary bg-opacity-10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-opacity-20 transition-colors">
                <ArrowUpDown className="text-primary w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">استبدال السيارات</h3>
              <p className="text-muted-foreground professional-text">
                خدمة استبدال سيارتكم القديمة بأخرى جديدة مع تقييم عادل ومنافس
              </p>
            </div>

            <div className="text-center group">
              <div className="bg-primary bg-opacity-10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-opacity-20 transition-colors">
                <DollarSign className="text-primary w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">تمويل السيارات</h3>
              <p className="text-muted-foreground professional-text">
                حلول تمويل مرنة ومناسبة مع أفضل البنوك والجهات التمويلية في المملكة
              </p>
            </div>

            <div className="text-center group">
              <div className="bg-primary bg-opacity-10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-opacity-20 transition-colors">
                <Shield className="text-primary w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">ضمان شامل</h3>
              <p className="text-muted-foreground professional-text">
                ضمان شامل على جميع السيارات مع خدمة ما بعد البيع المتميزة
              </p>
            </div>

            <div className="text-center group">
              <div className="bg-primary bg-opacity-10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-opacity-20 transition-colors">
                <Wrench className="text-primary w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">صيانة وإصلاح</h3>
              <p className="text-muted-foreground professional-text">
                مركز صيانة متكامل مع فنيين معتمدين وقطع غيار أصلية
              </p>
            </div>

            <div className="text-center group">
              <div className="bg-primary bg-opacity-10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-opacity-20 transition-colors">
                <Truck className="text-primary w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">توصيل مجاني</h3>
              <p className="text-muted-foreground professional-text">
                خدمة توصيل السيارات مجاناً إلى باب منزلكم في جميع أنحاء المملكة
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">من نحن</h2>
              <p className="text-lg text-gray-600 mb-6">
                المنسي اخوان لتجارة السيارات هي شركة رائدة في مجال تجارة السيارات في المملكة العربية السعودية،
                تأسست عام 1998 وتمتلك خبرة تزيد عن 25 عاماً في هذا المجال.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                نحن نفخر بتقديم أفضل الخدمات لعملائنا الكرام من خلال مجموعة متنوعة من السيارات الفاخرة
                والاقتصادية، مع ضمان الجودة والأسعار المنافسة.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-primary rounded-full"></div>
                  <span className="text-gray-700 font-medium">الثقة والشفافية في التعامل</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-primary rounded-full"></div>
                  <span className="text-gray-700 font-medium">جودة عالية في السيارات والخدمات</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-primary rounded-full"></div>
                  <span className="text-gray-700 font-medium">أسعار منافسة ومناسبة لجميع الفئات</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-primary rounded-full"></div>
                  <span className="text-gray-700 font-medium">خدمة عملاء متميزة على مدار الساعة</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
                alt="معرض السيارات من الخارج"
                className="rounded-lg shadow-lg"
              />
              <img
                src="https://images.unsplash.com/photo-1562789870-f9a9b5d2b353?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
                alt="معرض السيارات من الداخل"
                className="rounded-lg shadow-lg mt-8"
              />
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
                alt="فريق العمل المحترف"
                className="rounded-lg shadow-lg"
              />
              <img
                src="https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
                alt="منطقة خدمة العملاء"
                className="rounded-lg shadow-lg mt-8"
              />
            </div>
          </div>
        </div>
      </section>
      {/* Testimonials Section */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">آراء عملائنا</h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              ما يقوله عملاؤنا الكرام عن تجربتهم معنا
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "أحمد محمد",
                location: "الرياض",
                review: "تعامل راقي ومهني، حصلت على سيارة بجودة عالية وسعر ممتاز. أنصح الجميع بالتعامل مع المنسي اخوان."
              },
              {
                name: "سارة عبدالله",
                location: "جدة",
                review: "خدمة ممتازة من البداية حتى النهاية. الفريق محترف جداً وساعدني في اختيار السيارة المناسبة لي."
              },
              {
                name: "خالد الحربي",
                location: "الدمام",
                review: "سعداء جداً بالتعامل معهم. شفافية في الأسعار وصدق في التعامل. تجربة رائعة."
              }
            ].map((testimonial, index) => (
              <Card key={index} className="bg-white">
                <CardContent className="p-8">
                  <div className="flex items-center mb-4">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-600 mb-6">"{testimonial.review}"</p>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center ml-4">
                      <span className="text-gray-600 font-semibold">
                        {testimonial.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">{testimonial.name}</div>
                      <div className="text-gray-500 text-sm">{testimonial.location}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">اتصل بنا</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              نحن هنا لخدمتكم، تواصلوا معنا لأي استفسار أو للحصول على استشارة مجانية
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">أرسل لنا رسالة</CardTitle>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>الاسم الأول</FormLabel>
                            <FormControl>
                              <Input placeholder="أدخل اسمك الأول" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="lastName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>الاسم الأخير</FormLabel>
                            <FormControl>
                              <Input placeholder="أدخل اسمك الأخير" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>البريد الإلكتروني</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="your@email.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>رقم الهاتف</FormLabel>
                          <FormControl>
                            <Input placeholder="+966 5X XXX XXXX" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="inquiryType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>نوع الاستفسار</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="اختر نوع الاستفسار" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="buy">شراء سيارة</SelectItem>
                              <SelectItem value="sell">بيع سيارة</SelectItem>
                              <SelectItem value="service">خدمة</SelectItem>
                              <SelectItem value="financing">تمويل</SelectItem>
                              <SelectItem value="other">أخرى</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>الرسالة</FormLabel>
                          <FormControl>
                            <Textarea 
                              rows={5} 
                              placeholder="اكتب رسالتك هنا..." 
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button 
                      type="submit" 
                      className="w-full" 
                      size="lg"
                      disabled={contactMutation.isPending}
                    >
                      {contactMutation.isPending ? "جاري الإرسال..." : "إرسال الرسالة"}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <div className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">معلومات التواصل</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-lg flex items-center justify-center">
                      <MapPin className="text-primary w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">العنوان</h4>
                      <p className="text-gray-600">
                        شارع الملك فهد، حي الملز<br />
                        الرياض 12345، المملكة العربية السعودية
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-lg flex items-center justify-center">
                      <Phone className="text-primary w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">الهاتف</h4>
                      <p className="text-gray-600">
                        +966 11 123 4567<br />
                        +966 50 123 4567
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-lg flex items-center justify-center">
                      <Mail className="text-primary w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">البريد الإلكتروني</h4>
                      <p className="text-gray-600">
                        info@almansi-cars.com<br />
                        sales@almansi-cars.com
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-lg flex items-center justify-center">
                      <Clock className="text-primary w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">ساعات العمل</h4>
                      <p className="text-gray-600">
                        السبت - الخميس: 8:00 ص - 10:00 م<br />
                        الجمعة: 2:00 م - 10:00 م
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Social Media */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">تابعونا</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-4">
                    {[
                      { name: "Facebook", color: "bg-blue-600 hover:bg-blue-700", icon: "fab fa-facebook-f" },
                      { name: "Twitter", color: "bg-blue-400 hover:bg-blue-500", icon: "fab fa-twitter" },
                      { name: "Instagram", color: "bg-pink-600 hover:bg-pink-700", icon: "fab fa-instagram" },
                      { name: "YouTube", color: "bg-red-600 hover:bg-red-700", icon: "fab fa-youtube" },
                    ].map((social, index) => (
                      <a
                        key={index}
                        href="#"
                        className={`w-12 h-12 ${social.color} text-white rounded-lg flex items-center justify-center transition-colors`}
                      >
                        <i className={social.icon}></i>
                      </a>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
      <Footer />
      {/* Back to Top Button */}
      {showBackToTop && (
        <Button
          className="fixed bottom-6 right-6 w-12 h-12 rounded-full shadow-lg z-40"
          onClick={scrollToTop}
        >
          <ChevronUp className="w-4 h-4" />
        </Button>
      )}
    </div>
  );
}
