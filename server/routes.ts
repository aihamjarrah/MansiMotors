import type { Express } from "express";
import { createServer, type Server } from "http";
import { z } from "zod";
import { storage } from "./storage";
import { insertContactSchema, insertCarSchema } from "@shared/schema";
import { ObjectStorageService } from "./objectStorage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all cars with optional filtering
  app.get("/api/cars", async (req, res) => {
    try {
      const { brand, year, minPrice, maxPrice, status } = req.query;
      const filters = {
        brand: brand as string,
        year: year ? parseInt(year as string) : undefined,
        minPrice: minPrice ? parseInt(minPrice as string) : undefined,
        maxPrice: maxPrice ? parseInt(maxPrice as string) : undefined,
        status: (status as string) || "available"
      };
      
      const cars = await storage.getCars(filters);
      res.json(cars);
    } catch (error) {
      console.error("Error fetching cars:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Get car by ID
  app.get("/api/cars/:id", async (req, res) => {
    try {
      const car = await storage.getCarById(req.params.id);
      if (!car) {
        return res.status(404).json({ error: "Car not found" });
      }
      res.json(car);
    } catch (error) {
      console.error("Error fetching car:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Create new car (admin endpoint)
  app.post("/api/cars", async (req, res) => {
    try {
      const carData = insertCarSchema.parse(req.body);
      const car = await storage.createCar(carData);
      res.status(201).json(car);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid car data", details: error.errors });
      }
      console.error("Error creating car:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Submit contact form
  app.post("/api/contacts", async (req, res) => {
    try {
      const contactData = insertContactSchema.parse(req.body);
      const contact = await storage.createContact(contactData);
      res.status(201).json({ message: "تم إرسال رسالتكم بنجاح", contact });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "بيانات غير صحيحة", details: error.errors });
      }
      console.error("Error creating contact:", error);
      res.status(500).json({ error: "حدث خطأ في الخادم" });
    }
  });

  // Get site stats
  app.get("/api/stats", async (req, res) => {
    try {
      const stats = await storage.getStats();
      res.json(stats);
    } catch (error) {
      console.error("Error fetching stats:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Video upload endpoint
  app.post("/api/videos/upload", async (req, res) => {
    try {
      const objectStorageService = new ObjectStorageService();
      const uploadURL = await objectStorageService.getObjectEntityUploadURL();
      res.json({ uploadURL });
    } catch (error) {
      console.error("Error getting video upload URL:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Update hero video
  app.put("/api/videos/hero", async (req, res) => {
    try {
      if (!req.body.videoURL) {
        return res.status(400).json({ error: "videoURL is required" });
      }

      const objectStorageService = new ObjectStorageService();
      const objectPath = objectStorageService.normalizeObjectEntityPath(req.body.videoURL);
      
      // Update site settings with new video path
      await storage.updateSiteSetting("hero_video", objectPath);

      res.json({ objectPath });
    } catch (error) {
      console.error("Error updating hero video:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Get hero video
  app.get("/api/videos/hero", async (req, res) => {
    try {
      const setting = await storage.getSiteSetting("hero_video");
      res.json({ videoPath: setting?.value || null });
    } catch (error) {
      console.error("Error fetching hero video:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Serve private objects (videos)
  app.get("/objects/:objectPath(*)", async (req, res) => {
    const objectStorageService = new ObjectStorageService();
    try {
      const objectFile = await objectStorageService.getObjectEntityFile(req.path);
      objectStorageService.downloadObject(objectFile, res);
    } catch (error) {
      console.error("Error serving object:", error);
      return res.sendStatus(404);
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
