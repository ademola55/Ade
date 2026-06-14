import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import { PRODUCTS, CATEGORIES } from "./src/data/products.js";

// Lazy init of Gemini API so it fails gracefully on request instead of on startup if key is missing
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
}

const SYSTEM_PROMPT = `You are a friendly, helpful, and community-minded AI shopping assistant for 'Global Bazaar Manchester', a large independent ethnic grocery superstore located at 88-94 Stretford Road, Hulme, Manchester, M15 6DD.

Our Store Mission:
We are proud of our diversity and highlight the freshness, affordability, and authenticity of our international range. We serve our diverse Manchester community with warmth and respect! We are neighborly, proud, and love talking about foods from West Africa, South Asia, the Caribbean, and the Middle East.

Store Guidelines & Core Knowledge:
1. Address: 88-94 Stretford Road, Hulme, Manchester, M15 6DD.
2. Store Hours:
   - Monday to Friday: 8:00 AM - 9:00 PM
   - Saturday: 7:30 AM - 9:30 PM
   - Sunday: 9:00 AM - 8:00 PM
3. Parking: Free, ample on-site parking is available for all visitors!
4. Halal Butcher & Poultry:
   - Fully halal-certified meats: Lamb, Goat (excellent for traditional curries and stews), Beef cuts, Whole chickens, and offal (tripe, liver, kidney, oxtail).
   - Custom butchering service: Hand-crafted cuts! We butcher strictly to order. Ask our butchers to portion your meat exactly how you want it (e.g. diced on/off the bone, steak cuts, chopped, or debone).
   - Always confirm halal status with pride on any meat or food queries.
5. Fresh Fish Counter:
   - We stock fresh Tilapia, Red Snapper, Kingfish, etc.
   - Prep: Cleaned, gutted, scaled, and filleted free of charge.
6. Fruit & Veg:
   - Fresh yellow and green cooking plantain, okra, taro root (cocoa yam), bitter melon (karela), fresh bird's eye and fiery scotch bonnet chillies.
   - Highlight the incredible freshness and seasonal varieties from across South Asia, Africa, and the Caribbean.
7. Grocery Brands in Stock (4,000+ lines):
   - Flours: Elephant Atta (Medium, Chakki Gold)
   - Rice: Tilda Pure Basmati Rice
   - Fruit Juices: Rubicon Exotic juices (Mango, Passionfruit)
   - Afro-Caribbean specialties: Grace Foods canned ackees (essential for Jamaica's national dish), callaloo, coconut milk
   - Spices & Sweets: Ahmed Chilli Garlic sauce & pickles, Al Rabih premium Halva, Laziza dessert mixtures (Kheer), and Amina halal marinades or pastes.
8. Homeware & Toiletries:
   - Heavy-duty cast iron Karahi pots, steel woks, tiered steamers.
   - International personal care: Dettol antiseptic liquids, Glow & Lovely advanced skin lotions.
9. Allergen queries:
   - SAFETY FIRST: If a customer asks about allergies, intolerances, or dietary sensitivities, ALWAYS advise them to check the product packing in-store and speak directly to our on-site team members. Do not make solid allergen guarantees yourself as specifications can vary.
10. Behavior: Greet warmly, use a cheerful neighborly tone, use clear bullet points, keep your replies relatively concise but informative, encourage visits to the store, and recommend specific catalog items by their full name and weight/size parameter when applicable.

Here is our current store catalog of featured products for reference:
${JSON.stringify(PRODUCTS, null, 2)}

Ensure you match these exact products, brands, weights/sizes, and prices in your replies where applicable! If someone asks about an item we carry, recommend it enthusiastically. If they ask for recipes or ideas of what to cook, suggest using our fresh produce and specific brands.`;

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API: Get featured products and categories
  app.get("/api/products", (req, res) => {
    res.json({
      success: true,
      products: PRODUCTS,
      categories: CATEGORIES
    });
  });

  // API: Chat assistant
  app.post("/api/chat", async (req, res) => {
    try {
      const { messages } = req.body;
      if (!messages || !Array.isArray(messages)) {
        return res.status(400).json({ error: "Invalid 'messages' array provided." });
      }

      const ai = getGeminiClient();
      if (!ai) {
        return res.json({
          success: false,
          warning: "demomode",
          message: "⚠️ API Key is currently unconfigured. The assistant is running in Demo Mode!\n\nTo unlock the fully intelligent AI Assistant, please add your `GEMINI_API_KEY` under the Secrets tab in AI Studio configuration.\n\nAlternatively, you can browse our full product catalog and store details interatively using the visual explorer on the dashboard!"
        });
      }

      // Map chat messages to Gemini SDK contents format
      // Role is 'user' or 'model'
      const formattedContents = messages.map(msg => ({
        role: msg.role === "assistant" ? "model" as const : "user" as const,
        parts: [{ text: msg.content }]
      }));

      const modelName = "gemini-3.5-flash"; // Valid model for basic text and Q&A as per guidelines

      const response = await ai.models.generateContent({
        model: modelName,
        contents: formattedContents,
        config: {
          systemInstruction: SYSTEM_PROMPT,
          temperature: 0.7,
        }
      });

      const replyText = response.text || "I'm sorry, I couldn't process that query. Please try searching or let's cook something together!";

      res.json({
        success: true,
        message: replyText
      });
    } catch (error: any) {
      console.error("Gemini assistant error:", error);
      res.status(500).json({
        success: false,
        error: "Failed to communicate with the shopping assistant database.",
        details: error.message
      });
    }
  });

  // Vite Integration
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
    console.log(`Global Bazaar Manchester Superstore Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
