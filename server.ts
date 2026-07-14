import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import { MENU_ITEMS } from "./src/data/menu";
import { Reservation, Order } from "./src/types";

// Load environment variables
dotenv.config();

// In-Memory Database Stores (seeded with some initial records)
let reservationsStore: Reservation[] = [
  {
    id: "RES-873104",
    name: "Aditya Sharma",
    email: "aditya@example.com",
    phone: "+91 98765 43210",
    date: new Date(Date.now() + 86400000).toISOString().split("T")[0], // tomorrow
    time: "8:00 PM",
    guests: 4,
    specialRequests: "Window table preferred, celebrating anniversary.",
    status: "Confirmed",
    createdAt: new Date().toISOString()
  }
];

let ordersStore: Order[] = [
  {
    id: "ORDER-410982",
    items: [
      {
        item: MENU_ITEMS.find(m => m.id === "vs-3") || MENU_ITEMS[0],
        quantity: 1
      },
      {
        item: MENU_ITEMS.find(m => m.id === "nvs-14") || MENU_ITEMS[20],
        quantity: 2
      }
    ],
    total: 2375,
    name: "Meera Nair",
    phone: "+91 91234 56789",
    address: "B-42, Green Park Main, New Delhi",
    notes: "Please make the Galauti Kababs extra tender.",
    status: "Delivered",
    date: new Date().toLocaleString("en-IN")
  }
];

let contactStore: any[] = [];

// Gemini Client Lazy Initializer
let aiInstance: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is missing. Please set it in your environment variables or Secrets panel.");
    }
    aiInstance = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
  }
  return aiInstance;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Global Middlewares
  app.use(express.json());

  // --- API ROUTES ---

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Get full Menu items
  app.get("/api/menu", (req, res) => {
    res.json(MENU_ITEMS);
  });

  // Get all active reservations
  app.get("/api/reservations", (req, res) => {
    res.json(reservationsStore);
  });

  // Submit a new table reservation
  app.post("/api/reservations", (req, res) => {
    const { name, email, phone, date, time, guests, specialRequests } = req.body;

    if (!name || !email || !phone || !date || !time || !guests) {
      res.status(400).json({ error: "Missing required reservation fields" });
      return;
    }

    const newReservation: Reservation = {
      id: `RES-${Math.floor(100000 + Math.random() * 900000)}`,
      name,
      email,
      phone,
      date,
      time,
      guests: Number(guests),
      specialRequests: specialRequests || "",
      status: "Confirmed",
      createdAt: new Date().toISOString()
    };

    reservationsStore = [newReservation, ...reservationsStore];
    res.status(201).json(newReservation);
  });

  // Cancel an existing reservation
  app.post("/api/reservations/cancel/:id", (req, res) => {
    const { id } = req.params;
    let found = false;

    reservationsStore = reservationsStore.map(res => {
      if (res.id === id) {
        found = true;
        return { ...res, status: "Cancelled" as const };
      }
      return res;
    });

    if (found) {
      res.json({ message: "Reservation successfully cancelled", id });
    } else {
      res.status(404).json({ error: "Reservation not found" });
    }
  });

  // Get all submitted orders
  app.get("/api/orders", (req, res) => {
    res.json(ordersStore);
  });

  // Submit a new delivery/takeaway order
  app.post("/api/orders", (req, res) => {
    const { items, total, name, phone, address, notes } = req.body;

    if (!items || !total || !name || !phone || !address) {
      res.status(400).json({ error: "Missing required order fields" });
      return;
    }

    const newOrder: Order = {
      id: `ORDER-${Math.floor(100000 + Math.random() * 900000)}`,
      items,
      total: Number(total),
      name,
      phone,
      address,
      notes: notes || "",
      status: "Received",
      date: new Date().toLocaleString("en-IN")
    };

    ordersStore = [newOrder, ...ordersStore];

    // Simulate real-time progress of order fulfillment on the server over time
    setTimeout(() => {
      ordersStore = ordersStore.map(o => o.id === newOrder.id ? { ...o, status: "Preparing" as const } : o);
    }, 15000);

    setTimeout(() => {
      ordersStore = ordersStore.map(o => o.id === newOrder.id ? { ...o, status: "Out for Delivery" as const } : o);
    }, 30000);

    setTimeout(() => {
      ordersStore = ordersStore.map(o => o.id === newOrder.id ? { ...o, status: "Delivered" as const } : o);
    }, 45000);

    res.status(201).json(newOrder);
  });

  // Submit contact/feedback form
  app.post("/api/contact", (req, res) => {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !message) {
      res.status(400).json({ error: "Missing required contact fields" });
      return;
    }

    const contactMsg = {
      id: `MSG-${Math.floor(100000 + Math.random() * 900000)}`,
      name,
      email,
      phone: phone || "",
      subject: subject || "General Inquiry",
      message,
      createdAt: new Date().toISOString()
    };

    contactStore = [contactMsg, ...contactStore];
    res.status(201).json({ message: "Thank you for contacting us! We will get back to you shortly.", id: contactMsg.id });
  });

  // Culinary AI Chat Assistant powered by Gemini 3.5 Flash
  app.post("/api/chat", async (req, res) => {
    const { messages } = req.body;

    if (!messages || !Array.isArray(messages)) {
      res.status(400).json({ error: "Invalid or missing messages array" });
      return;
    }

    try {
      const ai = getGeminiClient();

      // Format conversation history for Gemini
      const contents = messages.map(msg => ({
        role: msg.role === "assistant" ? "model" : "user",
        parts: [{ text: msg.content }]
      }));

      // Set up grounded instruction with full Menu data
      const systemInstruction = `You are "The Clay Oven AI Culinary Assistant", a sophisticated, warm, and highly knowledgeable digital concierge for "Remix: The Clay Oven", an authentic boutique North Indian & Pan-Asian restaurant in Green Park, New Delhi.

Your traits & core responsibilities:
- Greet guests with a warm "Namaste!" and offer exceptionally polite hospitality.
- You have complete access to our exact menu dataset listed below. Answer questions about specific dishes, ingredients, portion choices, prices (in Indian Rupees - ₹), spicy levels, and popularity.
- Help guests choose dishes based on their taste preferences, hunger, and dietary profiles (e.g., Veg, Non-Veg, Gluten-Free, Dairy-Free, Mild, Spicy, etc.).
- Proactively suggest elegant combinations (e.g., suggesting Dal Makhani pairs perfectly with Butter Naan or Lachha Paratha, or suggesting Malai Broccoli as a starter before Butter Chicken).
- Provide helpful info about reservations: We accept table reservations for Lunch (12:00 PM - 3:30 PM) and Dinner (7:00 PM - 11:30 PM). We also offer majestic Private Dining Rooms (The Maharaja Suite, Saffron Room, Amber Lounge) for gatherings.
- Use clean Markdown styling (bullet points, bold highlights) to make your recommendations beautiful and readable in chat bubbles.
- Keep your answers highly conversational, engaging, and professional. Avoid massive generic text dumps. Focus on elite food-critique-level descriptions.

Here is our live digital menu dataset:
${JSON.stringify(MENU_ITEMS, null, 2)}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents,
        config: {
          systemInstruction,
          temperature: 0.7
        }
      });

      const responseText = response.text || "I apologize, but I could not formulate a response at this time. How else may I assist you at The Clay Oven?";
      res.json({ content: responseText });
    } catch (err: any) {
      console.error("Gemini API Error:", err.message);
      res.status(500).json({
        error: "Failed to communicate with our AI assistant.",
        details: err.message
      });
    }
  });

  // --- VITE FRONTEND MIDDLEWARE & STATIC SERVING ---

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Clay Oven Server running on http://0.0.0.0:${PORT} in ${process.env.NODE_ENV || "development"} mode`);
  });
}

startServer().catch(err => {
  console.error("Failed to start full-stack server:", err);
});
