// build/generate-feed.js
const fs = require('fs');
const path = require('path');
const siteRoot = process.cwd();
const productsPath = path.join(siteRoot, 'products.json');
const outPath = path.join(siteRoot, 'merchant_feed.tsv');
const baseUrl = process.env.SITE_BASE_URL || 'https://eastend.example';
const catMap = { Rings: '201', Necklaces: '200', Earrings: '203', Bracelets: '189' };
const header = ['id','title','description','link','image_link','availability','price','condition','brand','google_product_category'];
const clean = v => String(v ?? '').replace(/\t/g,' ').replace(/\n/g,' ').trim();
if (!fs.existsSync(productsPath)) { console.error('Missing products.json'); process.exit(1); }
const prods = JSON.parse(fs.readFileSync(productsPath,'utf-8'));
const rows = [header.join('\t')];
for (const p of prods) {
  const id = clean(p.sku);
  const title = clean(p.name);
  const desc = clean(p.description);
  const link = `${baseUrl}/product.html?sku=${encodeURIComponent(id)}`;
  const img = clean((p.images && p.images[0]) || p.image);
  rows.push([id,title,desc,link,img,'in stock',`${Number(p.price||0).toFixed(2)} AUD`,'used','East End',catMap[p.category]||'188'].join('\t'));
}
fs.writeFileSync(outPath, rows.join('\n')+'\n', 'utf-8');
console.log('Generated', outPath);
