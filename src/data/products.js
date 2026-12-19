// Product catalogue — from "MY RETAIL PRICE ALL ALBUM" (Ninytasha Exports Pvt Ltd).
// Retail prices only. Wholesale prices are on request (Get wholesale price → WhatsApp).
// Used when Supabase isn't configured, and mirrored in supabase/schema.sql.
const img = (f) => `/products/${f}`

const art = (k) => `/illustrations/${k}.svg` // placeholder art until products are added

export const GROUPS = [
  { slug: 'temple', name: 'Temple & Pooja Items', icon: 'Flame', blurb: 'Modak diyas, akhand jyot, temple bells & pooja sets', image: img('kw-56-1.jpg') },
  { slug: 'kitchen', name: 'Kitchenware', icon: 'Coffee', blurb: 'Bottles, cups, jars, bowls & serveware', image: img('ntg-02-1.jpg') },
  { slug: 'barware', name: 'Barware — Cocktail & Wine Glasses', icon: 'Wine', blurb: 'Handcrafted cocktail glasses, goblets & tumblers', image: img('kw-69-1.jpg') },
  { slug: 'home-decor', name: 'Home Décor', icon: 'Flower2', blurb: 'Candle holders, vases & décor jars', image: art('vases') },
  { slug: 'wholesale-various', name: 'Wholesale Glass Products — Handicraft & Gift Items', icon: 'Gift', blurb: 'Various handicraft & gift items in bulk', image: art('gift-sets') },
]

export const CATEGORIES = [
  // Temple & Pooja
  { slug: 'modak-diyas', group: 'temple', name: 'Modak Glass Diyas', image: img('kw-50-1.jpg'), blurb: 'Clear & coloured oil diyas' },
  { slug: 'akhand-jyot', group: 'temple', name: 'Akhand Jyot', image: img('kw-62-1.jpg'), blurb: 'Tall & small pooja lamps' },
  { slug: 'temple-bells', group: 'temple', name: 'Temple Bells', image: img('kw-64-1.jpg'), blurb: 'Glass bell with Om' },
  { slug: 'pooja-gift-sets', group: 'temple', name: 'Pooja Gift Sets', image: img('kw-59-1.jpg'), blurb: '3-piece jyot, diya & bell sets' },
  // Kitchenware
  { slug: 'bottles-drinkware', group: 'kitchen', name: 'Bottles & Drinkware', image: img('ntg-12-1.jpg'), blurb: 'Bottles, sippers, glasses, cups & mugs' },
  { slug: 'jars-serveware', group: 'kitchen', name: 'Jars, Bowls & Serveware', image: img('ntg-14-1.jpg'), blurb: 'Storage jars, serving bowls & katoris' },
  { slug: 'mugs-cups', group: 'kitchen', name: 'Mugs & Cups', image: art('mugs-cups'), blurb: 'Tea, coffee & double-wall' },
  { slug: 'jars', group: 'kitchen', name: 'Storage Jars', image: art('jars'), blurb: 'Kitchen & pantry jars' },
  { slug: 'water-bottles', group: 'kitchen', name: 'Water Bottles', image: art('water-bottles'), blurb: 'Borosilicate bottles' },
  { slug: 'jugs', group: 'kitchen', name: 'Jugs & Carafes', image: art('jugs'), blurb: 'Serving jugs & decanters' },
  // Barware
  { slug: 'stemmed-glasses', group: 'barware', name: 'Stemmed Cocktail & Wine Glasses', image: img('kw-70-1.jpg'), blurb: 'Goblets, martini & flutes' },
  { slug: 'cocktail-tumblers', group: 'barware', name: 'Cocktail Tumblers', image: img('kw-66-1.jpg'), blurb: 'Fumed, flower & icon tumblers' },
  // Home Décor
  { slug: 'candle-holders', group: 'home-decor', name: 'Candle Stands & Holders', image: art('candle-stands'), blurb: 'Tealight & pillar holders' },
  { slug: 'vases', group: 'home-decor', name: 'Vases & Décor Jars', image: art('vases'), blurb: 'Flower vases & zars' },
  // Wholesale glass products — various
  { slug: 'handicraft-items', group: 'wholesale-various', name: 'Handicraft Items', image: art('candle-stands'), blurb: 'Handcrafted glass pieces' },
  { slug: 'gift-items', group: 'wholesale-various', name: 'Gift Items', image: art('gift-sets'), blurb: 'Festive & corporate gifts' },
]

export const groupOf = (catSlug) => CATEGORIES.find((c) => c.slug === catSlug)?.group
export const catsInGroup = (groupSlug) => CATEGORIES.filter((c) => c.group === groupSlug)

export const COLOR_HEX = { Blue: '#1f5fbf', Orange: '#f08a1c', Pink: '#ee8fb5', Green: '#1f7a4c', Clear: '#f4f4f2', Amber: '#b8621b' }

const P = (o) => ({ stock: 500, rating: 0, reviews: 0, active: true, featured: false, mrp: 0, min_qty: 1, tiers: null, wholesale_unit: 'piece', colors: [], size: null, color_note: null, ...o })

export const PRODUCTS = [
  P({"id": "kw-50", "sku": "KW-50", "name": "Modak Glass Oil Diya — Clear", "category": "modak-diyas", "price": 129, "pack": 1, "size": null, "color_note": null, "description": "Handcrafted modak-shaped oil diya in heat-resistant borosilicate glass — a premium oil lamp for Diwali, pooja and home décor. The ribbed body refracts the flame beautifully. Use with lamp oil and a cotton wick.", "featured": true, "packing": "100 pcs master box", "images": ["/products/kw-50-1.jpg", "/products/kw-50-2.jpg"]}),
  P({"id": "kw-51", "sku": "KW-51", "name": "Modak Glass Oil Diya — Clear, Pack of 2", "category": "modak-diyas", "price": 199, "pack": 2, "size": null, "color_note": null, "description": "Handcrafted modak-shaped oil diya in heat-resistant borosilicate glass — a premium oil lamp for Diwali, pooja and home décor. The ribbed body refracts the flame beautifully. Use with lamp oil and a cotton wick.", "featured": false, "packing": "100 pcs master box", "images": ["/products/kw-51-1.jpg", "/products/kw-51-2.jpg"]}),
  P({"id": "kw-52", "sku": "KW-52", "name": "Modak Glass Oil Diya — Clear, Pack of 4", "category": "modak-diyas", "price": 350, "pack": 4, "size": null, "color_note": null, "description": "Handcrafted modak-shaped oil diya in heat-resistant borosilicate glass — a premium oil lamp for Diwali, pooja and home décor. The ribbed body refracts the flame beautifully. Use with lamp oil and a cotton wick.", "featured": true, "packing": "100 pcs master box", "images": ["/products/kw-52-1.jpg"]}),
  P({"id": "kw-53", "sku": "KW-53", "name": "Modak Glass Oil Diya — Clear, Pack of 6", "category": "modak-diyas", "price": 499, "pack": 6, "size": null, "color_note": null, "description": "Handcrafted modak-shaped oil diya in heat-resistant borosilicate glass — a premium oil lamp for Diwali, pooja and home décor. The ribbed body refracts the flame beautifully. Use with lamp oil and a cotton wick.", "featured": false, "packing": "100 pcs master box", "images": ["/products/kw-53-1.jpg", "/products/kw-53-2.jpg"]}),
  P({"id": "kw-54", "sku": "KW-54", "name": "Coloured Modak Glass Oil Diya", "category": "modak-diyas", "price": 99, "pack": 1, "size": null, "color_note": "Colour as shown / assorted", "description": "Handcrafted modak-shaped oil diya in heat-resistant borosilicate glass — a premium oil lamp for Diwali, pooja and home décor. The ribbed body refracts the flame beautifully. Use with lamp oil and a cotton wick.", "featured": true, "packing": "100 pcs master box", "images": ["/products/kw-54-1.jpg"]}),
  P({"id": "kw-55", "sku": "KW-55", "name": "Coloured Modak Glass Oil Diya — Pack of 2", "category": "modak-diyas", "price": 199, "pack": 2, "size": null, "color_note": "Assorted colours", "description": "Handcrafted modak-shaped oil diya in heat-resistant borosilicate glass — a premium oil lamp for Diwali, pooja and home décor. The ribbed body refracts the flame beautifully. Use with lamp oil and a cotton wick.", "featured": false, "packing": "100 pcs master box", "images": ["/products/kw-55-1.jpg"]}),
  P({"id": "kw-56", "sku": "KW-56", "name": "Coloured Modak Glass Oil Diya — Pack of 4", "category": "modak-diyas", "price": 550, "pack": 4, "size": null, "color_note": "Assorted colours", "description": "Handcrafted modak-shaped oil diya in heat-resistant borosilicate glass — a premium oil lamp for Diwali, pooja and home décor. The ribbed body refracts the flame beautifully. Use with lamp oil and a cotton wick.", "featured": true, "packing": "100 pcs master box", "images": ["/products/kw-56-1.jpg"]}),
  P({"id": "kw-57", "sku": "KW-57", "name": "Coloured Modak Glass Oil Diya — Pack of 6", "category": "modak-diyas", "price": 499, "pack": 6, "size": null, "color_note": "Assorted colours", "description": "Handcrafted modak-shaped oil diya in heat-resistant borosilicate glass — a premium oil lamp for Diwali, pooja and home décor. The ribbed body refracts the flame beautifully. Use with lamp oil and a cotton wick.", "featured": false, "packing": "100 pcs master box", "images": ["/products/kw-57-1.jpg", "/products/kw-57-2.jpg", "/products/kw-57-3.jpg"]}),
  P({"id": "kw-58", "sku": "KW-58", "name": "Tall Akhand Jyot Aarti Diya — Large", "category": "akhand-jyot", "price": 250, "pack": 1, "size": "Large", "color_note": "Available in six assorted colours", "description": "Handcrafted borosilicate akhand jyot — a tall aarti glass diya with a multi-wick clear bowl on a tiered glass stem. A traditional oil lamp for pooja, Diwali, mandir and spiritual gifting.", "featured": true, "packing": "100 pcs master box", "images": ["/products/kw-58-1.jpg"]}),
  P({"id": "kw-59", "sku": "KW-59", "name": "Akhand Jyot, Small Diya & Bell — 3-Piece Pooja Set", "category": "pooja-gift-sets", "price": 499, "pack": 3, "size": null, "color_note": "Available in six assorted colours", "description": "A three-piece pooja gift set: a handcrafted glass akhand jyot with a clear bowl on an amber base, a small akhand jyot and a glass temple bell.", "featured": true, "packing": "100 pcs master box", "images": ["/products/kw-59-1.jpg"]}),
  P({"id": "kw-60", "sku": "KW-60", "name": "3-Piece Pooja Gift Set with Box", "category": "pooja-gift-sets", "price": 699, "pack": 3, "size": null, "color_note": "Available in six assorted colours", "description": "The three-piece akhand jyot, small diya and glass bell set, presented in a gift box — ready for Diwali and festive gifting.", "featured": true, "packing": "100 pcs master box", "images": ["/products/kw-60-1.jpg"]}),
  P({"id": "kw-61", "sku": "KW-61", "name": "Small Akhand Jyot", "category": "akhand-jyot", "price": 150, "pack": 1, "size": "Small", "color_note": "Available in six assorted colours", "description": "Handcrafted glass table diya (akhand jyot) with a clear bowl on a ribbed base — a traditional oil lamp for pooja, Diwali, mandir, festive home décor and spiritual gifting.", "featured": true, "packing": "100 pcs master box", "images": ["/products/kw-61-1.jpg"]}),
  P({"id": "kw-62", "sku": "KW-62", "name": "Small Akhand Jyot — Pack of 2", "category": "akhand-jyot", "price": 299, "pack": 2, "size": "Small", "color_note": "Available in six assorted colours", "description": "Handcrafted glass table diya (akhand jyot) with a clear bowl on a ribbed base — a traditional oil lamp for pooja, Diwali, mandir, festive home décor and spiritual gifting.", "featured": false, "packing": "100 pcs master box", "images": ["/products/kw-62-1.jpg"]}),
  P({"id": "kw-63", "sku": "KW-63", "name": "Small Akhand Jyot — Pack of 4", "category": "akhand-jyot", "price": 599, "pack": 4, "size": "Small", "color_note": "Available in six assorted colours", "description": "Handcrafted glass table diya (akhand jyot) with a clear bowl on a ribbed base — a traditional oil lamp for pooja, Diwali, mandir, festive home décor and spiritual gifting.", "featured": false, "packing": "100 pcs master box", "images": ["/products/kw-63-1.jpg"]}),
  P({"id": "kw-64", "sku": "KW-64", "name": "Glass Temple Bell with Om", "category": "temple-bells", "price": 150, "pack": 1, "size": null, "color_note": null, "description": "Handcrafted glass temple bell with an Om motif in amber colour, a twisted glass stem and a red finial — a decorative pooja bell for your mandir.", "featured": true, "packing": "100 pcs master box", "images": ["/products/kw-64-1.jpg"]}),
  P({"id": "kw-65", "sku": "KW-65", "name": "Silver-Fumed Goblet Cocktail Glass", "category": "stemmed-glasses", "price": 699, "pack": 1, "size": null, "color_note": "Assorted colours", "description": "Handcrafted borosilicate cocktail glass with a silver-fumed textured design. Available in single or assorted colours, in single or double-piece packing.", "featured": true, "packing": "Master box packing", "images": ["/products/kw-65-1.jpg"]}),
  P({"id": "kw-66", "sku": "KW-66", "name": "Silver-Fumed Cocktail Tumbler", "category": "cocktail-tumblers", "price": 399, "pack": 1, "size": "4.5 inch", "color_note": "Single or assorted colours", "description": "Handcrafted borosilicate cocktail glass with a silver-fumed textured design. Available in single or assorted colours, in single or double-piece packing.", "featured": true, "packing": "Master box packing", "images": ["/products/kw-66-1.jpg"]}),
  P({"id": "kw-67", "sku": "KW-67", "name": "Flower Plant Cocktail Tumbler", "category": "cocktail-tumblers", "price": 399, "pack": 1, "size": "4.5 inch", "color_note": "Assorted colours", "description": "Handcrafted borosilicate cocktail glass with a tiny embossed flower-plant design — a cheerful glass for cocktails, juices and iced drinks.", "featured": true, "packing": "Master box packing", "images": ["/products/kw-67-1.jpg"]}),
  P({"id": "kw-68", "sku": "KW-68", "name": "Ribbed Martini Cocktail Glass", "category": "stemmed-glasses", "price": 299, "pack": 1, "size": "8 inch", "color_note": "Transparent", "description": "Handcrafted borosilicate martini-style cocktail glass with a ribbed bowl on a slender stem. Clear, transparent glass.", "featured": true, "packing": "Master box packing", "images": ["/products/kw-68-1.jpg"]}),
  P({"id": "kw-69", "sku": "KW-69", "name": "Silver-Fumed Stemmed Goblet", "category": "stemmed-glasses", "price": 399, "pack": 1, "size": null, "color_note": "Single or assorted colours", "description": "Handcrafted borosilicate cocktail glass with a silver-fumed textured design. Available in single or assorted colours, in single or double-piece packing.", "featured": false, "packing": "Master box packing", "images": ["/products/kw-69-1.jpg"]}),
  P({"id": "kw-70", "sku": "KW-70", "name": "Coloured Stemmed Cocktail Glass", "category": "stemmed-glasses", "price": 399, "pack": 1, "size": null, "color_note": "Assorted colours", "description": "Handcrafted borosilicate stemmed cocktail glass with a tulip-shaped bowl, in assorted colours.", "featured": true, "packing": "Master box packing", "images": ["/products/kw-70-1.jpg"]}),
  P({"id": "kw-71", "sku": "KW-71", "name": "Coloured Cocktail Flute", "category": "stemmed-glasses", "price": 399, "pack": 1, "size": null, "color_note": "Assorted colours", "description": "Handcrafted borosilicate cocktail flute on a ringed coloured stem — a festive glass for champagne, mocktails and cocktails. Assorted colours.", "featured": false, "packing": "Master box packing", "images": ["/products/kw-71-1.jpg"]}),
  P({"id": "kw-72", "sku": "KW-72", "name": "Silver-Fumed Tall Cocktail Glass", "category": "stemmed-glasses", "price": 399, "pack": 1, "size": null, "color_note": "Single or assorted colours", "description": "Handcrafted borosilicate cocktail glass with a silver-fumed textured design. Available in single or assorted colours, in single or double-piece packing.", "featured": false, "packing": "Master box packing", "images": ["/products/kw-72-1.jpg"]}),
  P({"id": "kw-73", "sku": "KW-73", "name": "Flower Embossed Glass Tumbler", "category": "cocktail-tumblers", "price": 399, "pack": 1, "size": null, "color_note": "Assorted colours", "description": "Handcrafted borosilicate cocktail glass with a tiny flower plant rising from the base — a statement glass for drinks and display.", "featured": false, "packing": "Master box packing", "images": ["/products/kw-73-1.jpg"]}),
  P({"id": "kw-74", "sku": "KW-74", "name": "Citrus Icon Cocktail Tumbler", "category": "cocktail-tumblers", "price": 499, "pack": 1, "size": null, "color_note": "Assorted icons", "description": "Handcrafted borosilicate cocktail glass decorated with hand-applied citrus-slice icons in different assorted designs.", "featured": true, "packing": "Master box packing", "images": ["/products/kw-74-1.jpg"]}),
  P({"id": "kw-75", "sku": "KW-75", "name": "Embossed Icon Cocktail Tumbler", "category": "cocktail-tumblers", "price": 499, "pack": 1, "size": null, "color_note": "Assorted icons", "description": "Handcrafted borosilicate cocktail glass with hand-applied embossed glass icons in different assorted designs.", "featured": false, "packing": "Master box packing", "images": ["/products/kw-75-1.jpg"]}),
]

export const minQty = (p, mode = 'retail') => (mode === 'wholesale' && p.tiers?.length ? p.tiers[0].min : 1)

// Size variants: p.variants = [{ label: '500 ml', price: 228, mrp?, packing?, sku? }]
export const hasVariants = (p) => Array.isArray(p?.variants) && p.variants.length > 0
export const variantOf = (p, label) => (hasVariants(p) ? p.variants.find((v) => v.label === label) || p.variants[0] : null)
export const priceFrom = (p) => (hasVariants(p) ? Math.min(...p.variants.map((v) => Number(v.price))) : Number(p.price))
export const variantSku = (p, v) => (v ? v.sku || `${p.sku}-${String(v.label).toUpperCase().replace(/[^A-Z0-9]+/g, '')}` : p.sku)

export const unitPrice = (p, qty, mode = 'retail', variant) => {
  const v = variantOf(p, variant)
  if (v && (mode !== 'wholesale' || !p.tiers?.length)) return Number(v.price)
  if (mode !== 'wholesale' || !p.tiers?.length) return Number(p.price)
  const t = [...p.tiers].sort((a, b) => b.min - a.min).find((t) => qty >= t.min)
  return Number(t?.price ?? p.tiers[0].price)
}

export const unitLabel = (p, mode = 'retail') =>
  mode === 'wholesale' ? (p.wholesale_unit === 'set' ? 'set' : 'pc') : p.pack > 1 ? `pack of ${p.pack}` : 'pc'

export const isIllustration = (src = '') => src.startsWith('/illustrations/')
