import { type User, type InsertUser, type Car, type InsertCar, type Contact, type InsertContact, type SiteSettings, type InsertSiteSettings } from "@shared/schema";
import { randomUUID } from "crypto";

export interface CarFilters {
  brand?: string;
  year?: number;
  minPrice?: number;
  maxPrice?: number;
  status?: string;
}

export interface SiteStats {
  yearsExperience: number;
  carsSold: number;
  happyClients: number;
  currentInventory: number;
}

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getCars(filters?: CarFilters): Promise<Car[]>;
  getCarById(id: string): Promise<Car | undefined>;
  createCar(car: InsertCar): Promise<Car>;
  
  createContact(contact: InsertContact): Promise<Contact>;
  
  getStats(): Promise<SiteStats>;
  
  getSiteSetting(key: string): Promise<SiteSettings | undefined>;
  updateSiteSetting(key: string, value: string): Promise<SiteSettings>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private cars: Map<string, Car>;
  private contacts: Map<string, Contact>;
  private siteSettings: Map<string, SiteSettings>;

  constructor() {
    this.users = new Map();
    this.cars = new Map();
    this.contacts = new Map();
    this.siteSettings = new Map();
    
    // Initialize with sample car data
    this.initializeSampleData();
  }

  private initializeSampleData() {
    const sampleCars: Car[] = [
      {
        id: randomUUID(),
        brand: "مرسيدس",
        model: "S-Class",
        year: 2023,
        price: 450000,
        mileage: 15000,
        fuelType: "بنزين",
        transmission: "أوتوماتيك",
        imageUrl: "https://images.unsplash.com/photo-1563720223185-11003d516935?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        description: "سيارة مرسيدس فاخرة بحالة ممتازة",
        features: ["مقاعد جلدية", "نظام ملاحة", "فتحة سقف"],
        status: "available",
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        brand: "BMW",
        model: "X5",
        year: 2022,
        price: 380000,
        mileage: 25000,
        fuelType: "بنزين",
        transmission: "أوتوماتيك",
        imageUrl: "https://images.unsplash.com/photo-1566473965997-3de9c817e938?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        description: "سيارة BMW X5 دفع رباعي",
        features: ["دفع رباعي", "نظام أمان متقدم", "مقاعد مدفأة"],
        status: "available",
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        brand: "أودي",
        model: "A4",
        year: 2024,
        price: 220000,
        mileage: 5000,
        fuelType: "بنزين",
        transmission: "أوتوماتيك",
        imageUrl: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        description: "أودي A4 جديدة بتقنيات متقدمة",
        features: ["شاشة لمس", "نظام صوتي متقدم", "كاميرا خلفية"],
        status: "available",
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        brand: "تويوتا",
        model: "كامري",
        year: 2023,
        price: 145000,
        mileage: 12000,
        fuelType: "هايبرد",
        transmission: "أوتوماتيك",
        imageUrl: "https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        description: "تويوتا كامري هايبرد اقتصادية",
        features: ["نظام هايبرد", "اقتصادية في الوقود", "ضمان شامل"],
        status: "available",
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        brand: "تسلا",
        model: "Model S",
        year: 2023,
        price: 520000,
        mileage: 8000,
        fuelType: "كهربائي",
        transmission: "أوتوماتيك",
        imageUrl: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        description: "تسلا Model S كهربائية بالكامل",
        features: ["كهربائية بالكامل", "قيادة ذاتية", "شحن سريع"],
        status: "available",
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        brand: "فورد",
        model: "F-150",
        year: 2022,
        price: 195000,
        mileage: 35000,
        fuelType: "بنزين",
        transmission: "أوتوماتيك",
        imageUrl: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        description: "فورد F-150 شاحنة قوية ومتينة",
        features: ["قوة سحب عالية", "صندوق واسع", "دفع رباعي"],
        status: "available",
        createdAt: new Date(),
      },
    ];

    sampleCars.forEach(car => {
      this.cars.set(car.id, car);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getCars(filters: CarFilters = {}): Promise<Car[]> {
    let cars = Array.from(this.cars.values());
    
    if (filters.brand) {
      cars = cars.filter(car => car.brand.includes(filters.brand!));
    }
    
    if (filters.year) {
      cars = cars.filter(car => car.year === filters.year);
    }
    
    if (filters.minPrice) {
      cars = cars.filter(car => car.price >= filters.minPrice!);
    }
    
    if (filters.maxPrice) {
      cars = cars.filter(car => car.price <= filters.maxPrice!);
    }
    
    if (filters.status) {
      cars = cars.filter(car => car.status === filters.status);
    }
    
    return cars.sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async getCarById(id: string): Promise<Car | undefined> {
    return this.cars.get(id);
  }

  async createCar(insertCar: InsertCar): Promise<Car> {
    const id = randomUUID();
    const car: Car = { 
      ...insertCar, 
      id, 
      createdAt: new Date(),
      status: insertCar.status || "available",
      description: insertCar.description ?? null,
      imageUrl: insertCar.imageUrl ?? null,
      features: insertCar.features ?? []
    };
    this.cars.set(id, car);
    return car;
  }

  async createContact(insertContact: InsertContact): Promise<Contact> {
    const id = randomUUID();
    const contact: Contact = { 
      ...insertContact, 
      id, 
      createdAt: new Date() 
    };
    this.contacts.set(id, contact);
    return contact;
  }

  async getStats(): Promise<SiteStats> {
    const totalCars = this.cars.size;
    const availableCars = Array.from(this.cars.values()).filter(car => car.status === "available").length;
    const soldCars = Array.from(this.cars.values()).filter(car => car.status === "sold").length;
    
    return {
      yearsExperience: 26, // Since 1998
      carsSold: 5000 + soldCars,
      happyClients: 3500 + this.contacts.size,
      currentInventory: availableCars,
    };
  }

  async getSiteSetting(key: string): Promise<SiteSettings | undefined> {
    return this.siteSettings.get(key);
  }

  async updateSiteSetting(key: string, value: string): Promise<SiteSettings> {
    const existing = this.siteSettings.get(key);
    const setting: SiteSettings = {
      id: existing?.id || randomUUID(),
      key,
      value,
      updatedAt: new Date(),
    };
    this.siteSettings.set(key, setting);
    return setting;
  }
}

export const storage = new MemStorage();
