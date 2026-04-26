"use client";

import { useState, useCallback, useRef } from "react";
import Image from "next/image";

interface GeneratedListing {
  title: string;
  description: string;
  tags: string;
  price: string;
  compareAtPrice: string;
  vendor: string;
  productType: string;
}

const EMPTY_LISTING: GeneratedListing = {
  title: "",
  description: "",
  tags: "",
  price: "",
  compareAtPrice: "",
  vendor: "",
  productType: "",
};

export default function Dashboard() {
  const [photo, setPhoto] = useState<string | null>(null);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [generating, setGenerating] = useState(false);
  const [listing, setListing] = useState<GeneratedListing>(EMPTY_LISTING);
  const [pushing, setPushing] = useState(false);
  const [pushed, setPushed] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoFile(file);
    const reader = new FileReader();
    reader.onload = (ev) => setPhoto(ev.target?.result as string);
    reader.readAsDataURL(file);
    setListing(EMPTY_LISTING);
    setPushed(false);
    setError(null);
  };

  const dropHandler = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) {
      setPhotoFile(file);
      const reader = new FileReader();
      reader.onload = (ev) => setPhoto(ev.target?.result as string);
      reader.readAsDataURL(file);
      setListing(EMPTY_LISTING);
      setPushed(false);
      setError(null);
    }
  };

  const generate = useCallback(async () => {
    if (!photoFile) return;
    setGenerating(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("photo", photoFile);

      const res = await fetch("/api/generate", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Generation failed");
      const data = await res.json();
      setListing(data.listing);
    } catch {
      setError("Something went wrong. Try again.");
    } finally {
      setGenerating(false);
    }
  }, [photoFile]);

  const pushToShopify = async () => {
    setPushing(true);
    setError(null);
    try {
      const res = await fetch("/api/shopify/push", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ listing, photo }),
      });
      if (!res.ok) throw new Error("Push failed");
      setPushed(true);
    } catch {
      setError("Failed to push to Shopify. Check your store connection.");
    } finally {
      setPushing(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="flex items-center justify-between px-8 py-5 border-b border-zinc-800">
        <div className="text-lg font-bold">Listify AI</div>
        <div className="flex items-center gap-4">
          <div className="text-xs text-zinc-400">
            Connected: <span className="text-white">goodvibes-store.myshopify.com</span>
            <span className="text-emerald-400 ml-1">✓</span>
          </div>
          <button className="text-xs text-zinc-500 hover:text-white transition">Disconnect</button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-8 py-12">
        <div className="grid md:grid-cols-2 gap-12">
          {/* LEFT: Upload */}
          <div>
            <h1 className="text-2xl font-bold mb-2">New Listing</h1>
            <p className="text-zinc-400 text-sm mb-8">Upload a photo. Get a full Shopify listing.</p>

            <div
              className="border-2 border-dashed border-zinc-700 rounded-xl p-8 text-center hover:border-zinc-500 transition cursor-pointer mb-6"
              onDragOver={(e) => e.preventDefault()}
              onDrop={dropHandler}
              onClick={() => fileRef.current?.click()}
            >
              {photo ? (
                <div className="relative">
                  <Image src={photo} alt="Product" width={300} height={300} className="mx-auto rounded-lg object-contain max-h-72" />
                  <button
                    onClick={(e) => { e.stopPropagation(); setPhoto(null); setPhotoFile(null); setListing(EMPTY_LISTING); }}
                    className="absolute top-2 right-2 w-7 h-7 bg-zinc-800 rounded-full flex items-center justify-center text-xs hover:bg-zinc-700"
                  >
                    ✕
                  </button>
                </div>
              ) : (
                <>
                  <div className="text-5xl mb-4">📸</div>
                  <p className="text-sm text-zinc-400 mb-1">Drop a product photo here</p>
                  <p className="text-xs text-zinc-600">or click to browse — JPG, PNG, WEBP</p>
                </>
              )}
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
            </div>

            {photo && (
              <button
                onClick={generate}
                disabled={generating}
                className="w-full py-3 rounded-lg bg-white text-black font-medium text-sm hover:bg-zinc-200 transition disabled:opacity-50 mb-4"
              >
                {generating ? "Generating listing..." : "Generate listing ⚡"}
              </button>
            )}

            {error && (
              <p className="text-red-400 text-xs text-center">{error}</p>
            )}
          </div>

          {/* RIGHT: Output */}
          <div>
            <h1 className="text-2xl font-bold mb-2">Generated Listing</h1>
            <p className="text-zinc-400 text-sm mb-8">
              {listing.title ? "Review and push to Shopify" : "Your listing will appear here"}
            </p>

            <div className="space-y-5">
              {[
                { label: "TITLE", key: "title" as const, placeholder: "Product name..." },
                { label: "DESCRIPTION", key: "description" as const, placeholder: "Product description...", multiline: true },
                { label: "TAGS (comma separated)", key: "tags" as const, placeholder: "tag1, tag2, tag3..." },
                { label: "PRICE", key: "price" as const, placeholder: "29.00" },
                { label: "COMPARE AT PRICE", key: "compareAtPrice" as const, placeholder: "45.00 (optional)" },
                { label: "VENDOR", key: "vendor" as const, placeholder: "Brand name" },
                { label: "PRODUCT TYPE", key: "productType" as const, placeholder: "e.g. Kitchen, Clothing" },
              ].map(({ label, key, placeholder, multiline }) => (
                <div key={key}>
                  <label className="text-xs text-zinc-500 mb-1.5 block">{label}</label>
                  {multiline ? (
                    <textarea
                      value={listing[key]}
                      onChange={(e) => setListing((l) => ({ ...l, [key]: e.target.value }))}
                      placeholder={placeholder}
                      rows={4}
                      className="w-full px-3 py-2.5 rounded-lg bg-zinc-900 border border-zinc-700 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-zinc-500 resize-none"
                    />
                  ) : (
                    <input
                      type="text"
                      value={listing[key]}
                      onChange={(e) => setListing((l) => ({ ...l, [key]: e.target.value }))}
                      placeholder={placeholder}
                      className="w-full px-3 py-2.5 rounded-lg bg-zinc-900 border border-zinc-700 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-zinc-500"
                    />
                  )}
                </div>
              ))}
            </div>

            {listing.title && (
              <button
                onClick={pushToShopify}
                disabled={pushing || pushed}
                className={`w-full py-3 rounded-lg font-medium text-sm mt-6 transition ${
                  pushed
                    ? "bg-emerald-600 text-white cursor-default"
                    : "bg-white text-black hover:bg-zinc-200 disabled:opacity-50"
                }`}
              >
                {pushing ? "Pushing to Shopify..." : pushed ? "Published to Shopify ✓" : "Push to Shopify →"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
