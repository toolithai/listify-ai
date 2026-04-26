"use client";

import { useState } from "react";
import Image from "next/image";

export default function Home() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    // Waitlist API route
    try {
      await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
    } catch (_) {}
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen">
      {/* Nav */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-6xl mx-auto">
        <div className="text-xl font-bold tracking-tight">Listify AI</div>
        <div className="flex items-center gap-6 text-sm text-zinc-400">
          <a href="#how-it-works" className="hover:text-white transition">How it works</a>
          <a href="#pricing" className="hover:text-white transition">Pricing</a>
          <a href="#faq" className="hover:text-white transition">FAQ</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-8 pt-24 pb-32 max-w-6xl mx-auto text-center">
        <div className="inline-block px-3 py-1 rounded-full border border-zinc-700 text-xs text-zinc-400 mb-8">
          Currently in private beta — 847 merchants on waitlist
        </div>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight mb-6">
          Upload a photo.<br />
          <span className="text-zinc-500">Get a full listing.</span>
        </h1>
        <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-12">
          Stop spending 20 minutes on every product listing. Listify AI analyzes your photo and generates a complete Shopify listing — title, description, tags, metafields, and variants — in under 10 seconds.
        </p>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="flex-1 px-4 py-3 rounded-lg bg-zinc-900 border border-zinc-700 text-white placeholder:text-zinc-500 text-sm focus:outline-none focus:border-zinc-500"
              required
            />
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 rounded-lg bg-white text-black font-medium text-sm hover:bg-zinc-200 transition disabled:opacity-50"
            >
              {loading ? "Joining..." : "Join waitlist"}
            </button>
          </form>
        ) : (
          <p className="text-emerald-400 text-sm">You&apos;re on the list. We&apos;ll be in touch.</p>
        )}

        {/* Demo mockup */}
        <div className="mt-20 relative">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-zinc-800">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="text-xs text-zinc-500 ml-2">Listify AI — Dashboard</span>
            </div>
            <div className="grid md:grid-cols-2 gap-0">
              {/* Upload side */}
              <div className="p-8 border-r border-zinc-800">
                <div className="border-2 border-dashed border-zinc-700 rounded-xl p-12 text-center">
                  <div className="text-5xl mb-4">📸</div>
                  <p className="text-sm text-zinc-400 mb-2">Drop a product photo here</p>
                  <p className="text-xs text-zinc-600">JPG, PNG, WEBP — max 10MB</p>
                </div>
                <div className="mt-4 flex items-center justify-between text-xs text-zinc-500">
                  <span>Store: goodvibes-store.myshopify.com</span>
                  <span className="text-emerald-400">Connected ✓</span>
                </div>
              </div>
              {/* Generated side */}
              <div className="p-8 bg-zinc-950/50">
                <div className="text-xs text-zinc-500 mb-3">Generated in 8s — ready to push to Shopify</div>
                <div className="space-y-3">
                  <div>
                    <div className="text-xs text-zinc-600 mb-1">TITLE</div>
                    <div className="text-sm font-medium">Vintage Ceramic Mug — Hand-Thrown Stoneware</div>
                  </div>
                  <div>
                    <div className="text-xs text-zinc-600 mb-1">DESCRIPTION</div>
                    <div className="text-sm text-zinc-300 leading-relaxed">Each mug is individually hand-thrown on a pottery wheel, making every piece one of a kind. Perfect for morning coffee or an evening tea. Microwave & dishwasher safe. Holds 12oz.</div>
                  </div>
                  <div>
                    <div className="text-xs text-zinc-600 mb-1">TAGS</div>
                    <div className="text-xs text-zinc-400">ceramic mug · handmade · kitchen · coffee · stoneware · gift</div>
                  </div>
                  <div>
                    <div className="text-xs text-zinc-600 mb-1">PRICE</div>
                    <div className="text-sm">$32.00 <span className="text-zinc-500 line-through text-xs ml-2">$45.00</span></div>
                  </div>
                </div>
                <button className="mt-6 w-full py-2.5 rounded-lg bg-white text-black text-sm font-medium hover:bg-zinc-200 transition">
                  Push to Shopify →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="px-8 py-24 bg-zinc-950/50 border-y border-zinc-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Three steps. Ten seconds.</h2>
          <p className="text-zinc-400 mb-16">No prompts. No formatting. Just upload and go.</p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { num: "01", title: "Connect your store", desc: "One-click Shopify OAuth. Listify connects to your store and gets write access to your products." },
              { num: "02", title: "Upload a photo", desc: "Drop a product photo. The AI analyzes the image — product type, style, color, context — and generates every field." },
              { num: "03", title: "Push to Shopify", desc: "Review the generated listing, hit publish. Title, description, tags, metafields, and variants all created instantly." },
            ].map(({ num, title, desc }) => (
              <div key={num} className="border border-zinc-800 rounded-xl p-8">
                <div className="text-4xl font-bold text-zinc-700 mb-6">{num}</div>
                <h3 className="text-lg font-semibold mb-3">{title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-8 py-24 max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything you need. Nothing you don&apos;t.</h2>
        <p className="text-zinc-400 mb-16">Built for merchants who want to move fast.</p>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            { icon: "⚡", title: "10-second listings", desc: "From photo to published product page in under 10 seconds. Not 10 minutes." },
            { icon: "🏷️", title: "SEO-optimized titles & descriptions", desc: "Every listing is written for search. Product type, material, style, use case — all covered." },
            { icon: "🏷️", title: "Smart tags & metafields", desc: "Accurate product tags, vendor, type, and Shopify metafields populated automatically." },
            { icon: "📐", title: "Variant generation", desc: "Upload multiple photos, get size/color/style variants auto-created with the right options." },
            { icon: "📊", title: "Bulk mode", desc: "Batch upload 50 photos, get 50 listings queued and generated while you do something else." },
            { icon: "🔄", title: "One-click republish", desc: "Connect once, generate forever. New listing → push → done." },
          ].map(({ icon, title, desc }) => (
            <div key={title} className="flex gap-4 p-6 rounded-xl bg-zinc-900/50 border border-zinc-800">
              <span className="text-2xl">{icon}</span>
              <div>
                <h3 className="font-medium mb-1">{title}</h3>
                <p className="text-sm text-zinc-400">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="px-8 py-24 bg-zinc-950/50 border-y border-zinc-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple pricing.</h2>
          <p className="text-zinc-400 mb-12">No commissions. No surprises. Pay once, use forever.</p>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl">
            {[
              {
                name: "Starter",
                price: "$79",
                desc: "For solo merchants getting started.",
                features: ["1 Shopify store", "200 listings/month", "SEO-optimized copy", "Tag & metafield generation", "Email support"],
                cta: "Join waitlist",
                popular: false,
              },
              {
                name: "Growth",
                price: "$149",
                desc: "For active stores with growing catalogs.",
                features: ["3 Shopify stores", "Unlimited listings", "Bulk batch mode", "Variant generation", "Priority support"],
                cta: "Join waitlist",
                popular: true,
              },
              {
                name: "Agency",
                price: "$349",
                desc: "For agencies managing multiple client stores.",
                features: ["Unlimited stores", "Unlimited listings", "White-label output", "API access", "Dedicated Slack support"],
                cta: "Join waitlist",
                popular: false,
              },
            ].map(({ name, price, desc, features, cta, popular }) => (
              <div key={name} className={`relative rounded-2xl p-8 border ${popular ? "bg-white text-black border-white" : "bg-zinc-900 border-zinc-800"}`}>
                {popular && <div className="absolute -top-3 left-8 px-3 py-1 bg-black text-white text-xs font-medium rounded-full">Most popular</div>}
                <h3 className={`text-lg font-semibold mb-1 ${popular ? "text-black" : "text-white"}`}>{name}</h3>
                <div className={`text-4xl font-bold mb-2 ${popular ? "text-black" : "text-white"}`}>{price}<span className="text-sm font-normal opacity-60">/mo</span></div>
                <p className={`text-sm mb-6 ${popular ? "text-zinc-600" : "text-zinc-400"}`}>{desc}</p>
                <ul className="space-y-2 mb-8">
                  {features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <span className={popular ? "text-black" : "text-emerald-400"}>✓</span>
                      <span className={popular ? "text-zinc-700" : "text-zinc-300"}>{f}</span>
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-2.5 rounded-lg text-sm font-medium transition ${popular ? "bg-black text-white hover:bg-zinc-800" : "bg-white text-black hover:bg-zinc-200"}`}>
                  {cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="px-8 py-24 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-8">FAQ</h2>
        <div className="space-y-6 max-w-2xl">
          {[
            { q: "Does this actually connect to my Shopify store?", a: "Yes. We use official Shopify OAuth — you grant read/write access to your store from your Shopify admin. You can revoke access any time." },
            { q: "What does the AI actually generate?", a: "For each photo: a product title (SEO-optimized), a product description (2-3 paragraphs covering material, use case, and details), product tags (8-12 relevant tags), vendor and product type, and variant options if multiple photos are uploaded." },
            { q: "Can I edit before it goes live?", a: "Yes. Every generated listing is shown in a review panel before you push to Shopify. You can edit any field before publishing." },
            { q: "What if the description is wrong?", a: "You can regenerate any field with a single click, or edit it manually. The AI will learn from your corrections over time." },
            { q: "Is this just for new products?", a: "No — you can also use it to rewrite descriptions of existing products. Great for products you've been putting off listing because the copy is tedious." },
          ].map(({ q, a }) => (
            <div key={q} className="border-b border-zinc-800 pb-6">
              <h3 className="font-medium mb-2">{q}</h3>
              <p className="text-sm text-zinc-400">{a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-8 py-24 max-w-6xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">Stop listing products the slow way.</h2>
        <p className="text-zinc-400 mb-10 text-lg">Join 847+ merchants already on the waitlist.</p>
        {!submitted ? (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="flex-1 px-4 py-3 rounded-lg bg-zinc-900 border border-zinc-700 text-white placeholder:text-zinc-500 text-sm focus:outline-none focus:border-zinc-500"
              required
            />
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 rounded-lg bg-white text-black font-medium text-sm hover:bg-zinc-200 transition disabled:opacity-50"
            >
              {loading ? "Joining..." : "Join waitlist"}
            </button>
          </form>
        ) : (
          <p className="text-emerald-400 text-sm">You&apos;re on the list. We&apos;ll reach out before launch.</p>
        )}
      </section>

      {/* Footer */}
      <footer className="px-8 py-8 border-t border-zinc-800 max-w-6xl mx-auto flex items-center justify-between text-xs text-zinc-500">
        <span>Listify AI — © 2026</span>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition">Privacy</a>
          <a href="#" className="hover:text-white transition">Terms</a>
        </div>
      </footer>
    </main>
  );
}
