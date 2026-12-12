import { mkdir, readdir, writeFile, unlink } from "node:fs/promises";
import path from "node:path";

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_PUBLISHABLE_KEY = process.env.SUPABASE_PUBLISHABLE_KEY;
if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) throw new Error("Missing Supabase environment configuration.");

const endpoint = new URL("/rest/v1/products", SUPABASE_URL);
endpoint.searchParams.set("select", "id,name,slug,description,price,original_price,image_url,image_urls,stock,is_active");
endpoint.searchParams.set("is_active", "eq.true");
endpoint.searchParams.set("order", "created_at.desc");
const response = await fetch(endpoint, {
  headers: { apikey: SUPABASE_PUBLISHABLE_KEY, Authorization: "Bearer " + SUPABASE_PUBLISHABLE_KEY }
});
if (!response.ok) throw new Error("Supabase products request failed: " + response.status + " " + await response.text());
const products = await response.json();

const esc = value => String(value ?? "").replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const csv = value => '"' + String(value ?? "").replace(/"/g,'""').replace(/\r?\n/g," ") + '"';
const dir = "produits";
await mkdir(dir, { recursive: true });
const keep = new Set();
const rows = [["id","title","description","availability","condition","price","link","image_link","brand"].join(",")];

for (const p of products) {
  const slug = p.slug || String(p.name || "produit").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
  const filename = slug + "--" + p.id + ".html";
  keep.add(filename);
  const link = "https://oy-accessories.github.io/" + dir + "/" + filename;
  const image = p.image_url || (Array.isArray(p.image_urls) ? p.image_urls[0] : "") || "https://oy-accessories.github.io/oy-hero.png";
  const description = String(p.description || "").replace(/\s+/g," ").slice(0,500);
  const title = p.name + " | OY Accessories";
  const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title><meta name="description" content="${esc(description)}"><link rel="canonical" href="${link}"><meta property="og:type" content="product"><meta property="og:site_name" content="OY Accessories"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${link}"><meta property="og:image" content="${esc(image)}"><meta property="product:price:amount" content="${Number(p.price || 0)}"><meta property="product:price:currency" content="MAD"><meta name="twitter:card" content="summary_large_image"><script src="/meta-pixel.js"></script><script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script><link rel="stylesheet" href="/product-page.css"></head><body data-product-id="${p.id}"><div class="top">Livraison gratuite dès 300 DH · Paiement à la livraison</div><header class="header"><a href="/"><img src="/oy-logo.svg" alt="OY Accessories"></a><a href="/">Retour à la boutique</a></header><main class="wrap"><a class="back" href="/">← Retour à la collection</a><div id="product-root">Chargement du produit…</div></main><a class="wa-float" href="https://wa.me/212660120463" target="_blank" rel="noopener">WhatsApp</a><script src="/product-page.js"></script></body></html>`;
  await writeFile(path.join(dir, filename), html, "utf8");
  rows.push([p.id,p.name,description,Number(p.stock) > 0 ? "in stock" : "out of stock","new",Number(p.price || 0).toFixed(2) + " MAD",link,image,"OY Accessories"].map(csv).join(","));
}

for (const name of await readdir(dir)) {
  if (name.endsWith(".html") && !keep.has(name)) await unlink(path.join(dir,name));
}
await writeFile("catalogue.csv", rows.join("\r\n") + "\r\n", "utf8");
console.log(`Generated ${products.length} product pages and catalogue.csv`);
