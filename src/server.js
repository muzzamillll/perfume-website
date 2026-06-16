import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import cors from 'cors';
import { readFileSync, writeFileSync, existsSync } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 1080;
const DATA_DIR = path.join(__dirname, '../data');
const ORDERS_FILE = path.join(DATA_DIR, 'orders.json');

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// Ensure data folder exists and orders file exists.
if (!existsSync(ORDERS_FILE)) {
  writeFileSync(ORDERS_FILE, '[]', 'utf8');
}

function loadOrders() {
  const raw = readFileSync(ORDERS_FILE, 'utf8');
  return JSON.parse(raw || '[]');
}

function saveOrders(orders) {
  writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2), 'utf8');
}

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.get('/api/orders', (req, res) => {
  const orders = loadOrders();
  res.json({ success: true, count: orders.length, orders });
});

app.post('/api/orders', (req, res) => {
  const order = req.body;
  if (!order || !order.customer || !order.items || !Array.isArray(order.items) || order.items.length === 0) {
    return res.status(400).json({ success: false, message: 'Invalid order payload.' });
  }

  const orders = loadOrders();
  orders.push({ ...order, receivedAt: new Date().toISOString() });
  saveOrders(orders);

  res.status(201).json({ success: true, message: 'Order received.', orderId: order.id });
});

app.get('/api/products', (req, res) => {
  const products = [
    { id: 1, name: "noir frag", category: "oud", price: 2800, originalPrice: 3500, size: "100ml EDP", notes: { top: "Bergamot, Saffron", heart: "Oud, Rose", base: "Amber, Musk" }, longevity: "12+ hours", badge: "Bestseller", gradient: "linear-gradient(135deg, #8B1A1A 0%, #C9A84C 100%)", accentColor: "#C9A84C", description: "A majestic blend of pure Oud and golden Amber — the fragrance of royalty. Bold, warm, and utterly commanding." },
    { id: 2, name: "Amber Noir", category: "oud", price: 2500, originalPrice: 3200, size: "100ml EDP", notes: { top: "Black Pepper, Cardamom", heart: "Dark Amber, Patchouli", base: "Vetiver, Vanilla" }, longevity: "10+ hours", badge: "New", gradient: "linear-gradient(135deg, #2C1810 0%, #8B4513 100%)", accentColor: "#CD853F", description: "Dark, smoky, irresistible. Amber Noir is for those who walk into a room and own it." },
    { id: 3, name: "Rose Imperiale", category: "floral", price: 2200, originalPrice: 2800, size: "100ml EDP", notes: { top: "Lychee, Peach", heart: "Turkish Rose, Peony", base: "White Musk, Sandalwood" }, longevity: "8+ hours", badge: null, gradient: "linear-gradient(135deg, #8B0040 0%, #FF69B4 100%)", accentColor: "#FF69B4", description: "A bouquet of the finest Turkish roses, lifted by summer fruits. Feminine, fierce, unforgettable." },
    { id: 4, name: "Fayah Fire", category: "oud", price: 3200, originalPrice: 4000, size: "100ml EDP", notes: { top: "Saffron, Pink Pepper", heart: "Oud, Leather", base: "Smoked Wood, Musk" }, longevity: "14+ hours", badge: "Premium", gradient: "linear-gradient(135deg, #FF4500 0%, #8B1A1A 100%)", accentColor: "#FF6B35", description: "Our most intense creation. Fayah Fire is raw energy in a bottle — leather, smoke, and pure oud." },
    { id: 5, name: "Ocean Breeze", category: "fresh", price: 1800, originalPrice: 2400, size: "100ml EDT", notes: { top: "Sea Salt, Bergamot", heart: "Driftwood, Jasmine", base: "Cedarwood, White Musk" }, longevity: "6+ hours", badge: null, gradient: "linear-gradient(135deg, #006994 0%, #00CED1 100%)", accentColor: "#00CED1", description: "A clean, airy escape. Ocean Breeze is for the modern man who values clarity and confidence." },
    { id: 6, name: "Velvet Oud", category: "oud", price: 3000, originalPrice: 3800, size: "100ml EDP", notes: { top: "Ylang-Ylang, Bergamot", heart: "Oud, Incense", base: "Vetiver, Benzoin" }, longevity: "12+ hours", badge: null, gradient: "linear-gradient(135deg, #4A0080 0%, #8B1A1A 100%)", accentColor: "#9B59B6", description: "Where velvet meets smoke. A deep, meditative oud wrapped in purple incense and night air." },
    { id: 7, name: "Citrus Royale", category: "fresh", price: 1900, originalPrice: 2500, size: "100ml EDT", notes: { top: "Sicilian Lemon, Grapefruit", heart: "Neroli, White Tea", base: "Amber, Musk" }, longevity: "6+ hours", badge: null, gradient: "linear-gradient(135deg, #F4A460 0%, #FFD700 100%)", accentColor: "#FFD700", description: "Sunlight distilled into perfume. Citrus Royale opens fresh and dries into a warm, golden glow." },
    { id: 8, name: "Sandalwood Sufi", category: "woody", price: 2400, originalPrice: 3000, size: "100ml EDP", notes: { top: "Cardamom, Nutmeg", heart: "Sandalwood, Cedarwood", base: "Tonka Bean, Vanilla" }, longevity: "10+ hours", badge: null, gradient: "linear-gradient(135deg, #8B4513 0%, #D2691E 100%)", accentColor: "#DEB887", description: "Creamy Indian sandalwood with a soul of ancient spice. Warm, grounding, and deeply spiritual." },
    { id: 9, name: "Jasmine Nights", category: "floral", price: 2100, originalPrice: 2700, size: "100ml EDP", notes: { top: "Bergamot, Mandarin", heart: "Jasmine, Orange Blossom", base: "Patchouli, Musk" }, longevity: "9+ hours", badge: null, gradient: "linear-gradient(135deg, #1a1a2e 0%, #C9A84C 100%)", accentColor: "#FFFACD", description: "The intoxicating bloom of jasmine under a midnight sky. Sensual, luminous, deeply romantic." },
    { id: 10, name: "Cedar Storm", category: "woody", price: 2600, originalPrice: 3300, size: "100ml EDP", notes: { top: "Black Pepper, Ginger", heart: "Atlas Cedar, Oakmoss", base: "Leather, Smoked Amber" }, longevity: "11+ hours", badge: "Limited", gradient: "linear-gradient(135deg, #2F4F4F 0%, #696969 100%)", accentColor: "#A0A0A0", description: "Dark cedar meets stormy leather — a fragrance for the bold, the silent, and the powerful." }
  ];

  res.json({ success: true, products });
});

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Not found.' });
});

app.listen(PORT, () => {
  console.log(`Fayah backend running on http://localhost:${PORT}`);
});
