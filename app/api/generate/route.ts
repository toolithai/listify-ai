import { NextRequest, NextResponse } from "next/server";
import { OpenAI } from "openai";

// Initialize OpenAI — set OPENAI_API_KEY in .env.local
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY ?? "sk-dummy" });

function generateListingFromImage(_imageDataUrl: string) {
  // Mock generation — in production, send to OpenAI Vision
  // Real implementation: analyze image and generate contextual listing
  const titles = [
    "Handcrafted Ceramic Mug — Stoneware Finish",
    "Minimalist Ceramic Vase — Artisan Glazed",
    "Vintage Brass Desk Lamp — Adjustable Arm",
    "Organic Cotton Throw Blanket — Heavyweight",
  ];
  const title = titles[Math.floor(Math.random() * titles.length)];

  return {
    title,
    description: `A carefully crafted piece designed for everyday use. Made from premium materials with attention to every detail. Perfect as a gift or for personal use.\n\n**Details:**\n- Premium quality construction\n- Designed for durability\n- Easy to clean and maintain\n- Modern aesthetic that fits any space`,
    tags: "handmade, ceramic, kitchen, coffee, tea, gift, artisan, home decor, stoneware, mug",
    price: (Math.floor(Math.random() * 40) + 15).toFixed(2),
    compareAtPrice: (Math.floor(Math.random() * 20) + 35).toFixed(2),
    vendor: "Your Store",
    productType: "Home & Kitchen",
  };
}

export async function POST(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const formData = await req.formData();
    const photo = formData.get("photo") as string | null;

    if (!photo) {
      return NextResponse.json({ error: "No photo provided" }, { status: 400 });
    }

    // In production: send to OpenAI Vision API for real analysis
    // const visionRes = await openai.chat.completions.create({
    //   model: "gpt-4o",
    //   messages: [{ role: "user", content: [{ type: "image_url", image_url: { url: photo } }, { type: "text", text: "..." }] }],
    // });

    const listing = generateListingFromImage(photo);

    // Simulate a small delay for realism
    await new Promise((r) => setTimeout(r, 1500));

    return NextResponse.json({ listing });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Generation failed" }, { status: 500 });
  }
}
