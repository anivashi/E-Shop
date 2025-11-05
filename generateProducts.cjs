// generateProducts.cjs (CommonJS script)

const fs = require("fs");
const path = require("path");

const BASE_PATH = path.join(__dirname, "public", "products");
const OUTPUT_JSON = path.join(__dirname, "src", "products.generated.json");

const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const randRating = () => Number((Math.random() * 2 + 3).toFixed(1)); // 3.0–5.0

let id = 1;

if (!fs.existsSync(BASE_PATH)) {
  console.log("❌ Folder not found:", BASE_PATH);
  process.exit(1);
}

const categories = fs
  .readdirSync(BASE_PATH)
  .filter((d) => fs.lstatSync(path.join(BASE_PATH, d)).isDirectory());

let products = [];

categories.forEach((category) => {
  const categoryPath = path.join(BASE_PATH, category);
  const files = fs
    .readdirSync(categoryPath)
    .filter((file) => /\.(jpe?g|png|webp)$/i.test(file));

  let count = 1;

  files.forEach((file) => {
    products.push({
      id: id++,
      title: `${category.replace(/[-_]/g, " ").replace(/\b\w/g, c => c.toUpperCase())} ${count++}`,
      category,
      price: randInt(199, 4999),
      rating: randRating(),
      image: `/products/${category}/${file}`,
    });
  });
});

fs.writeFileSync(OUTPUT_JSON, JSON.stringify(products, null, 2));
console.log("✅ DONE! Created src/products.generated.json with", products.length, "products");
