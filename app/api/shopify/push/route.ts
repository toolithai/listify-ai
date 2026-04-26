import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { listing, photo } = await req.json();

    if (!listing?.title) {
      return NextResponse.json({ error: "No listing provided" }, { status: 400 });
    }

    // In production: use Shopify Admin API to create product
    // const shopify = new Shopify({ ... });
    // await shopify.product.create({ ... });

    // Simulate API call
    await new Promise((r) => setTimeout(r, 1000));

    return NextResponse.json({
      success: true,
      productId: Math.floor(Math.random() * 9000000) + 1000000,
      message: "Product created in Shopify",
    });
  } catch {
    return NextResponse.json({ error: "Push failed" }, { status: 500 });
  }
}
