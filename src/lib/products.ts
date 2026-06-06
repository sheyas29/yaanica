import { parse } from 'csv-parse/sync';
import fs from 'fs';
import path from 'path';
import imageSize from 'image-size';

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  images: string[];
  heroImage?: string;
  aspectRatio: number; // width / height of the primary display image
}

// Category mapping from retailer_id prefix
const CATEGORY_MAP: Record<string, string> = {
  'YAED': 'Danglers',
  'YAES': 'Studs',
  'YABR': 'Bracelets',
  'YANS': 'Necklace Sets',
  'YANE': 'Necklaces',
  'NABR': 'Bracelets', // alternate prefix seen in data
};

function deriveCategory(retailerId: string, productName: string): string {
  // Try retailer_id prefix first
  const cleanId = retailerId.replace(/\s+/g, '').toUpperCase();
  for (const [prefix, category] of Object.entries(CATEGORY_MAP)) {
    if (cleanId.startsWith(prefix)) return category;
  }

  // Fallback: derive from product name keywords
  const lower = productName.toLowerCase();
  if (lower.includes('stud')) return 'Studs';
  if (lower.includes('jhumk') || lower.includes('chaandbaali') || lower.includes('drop') || lower.includes('dangle') || lower.includes('earring') || lower.includes('jhumka')) return 'Danglers';
  if (lower.includes('hoop')) return 'Danglers';
  if (lower.includes('bangle') || lower.includes('bracelet') || lower.includes('cuff') || lower.includes('kadaa')) return 'Bracelets';
  if (lower.includes('necklace set') || lower.includes('set')) return 'Necklace Sets';
  if (lower.includes('necklace') || lower.includes('pendant') || lower.includes('chain')) return 'Necklaces';
  if (lower.includes('ring') || lower.includes('band')) return 'Rings';

  return 'Others';
}

function getImageAspectRatio(imagePath: string): number {
  try {
    const absolutePath = path.join(process.cwd(), 'public', imagePath);
    if (fs.existsSync(absolutePath)) {
      const buffer = fs.readFileSync(absolutePath);
      const dimensions = imageSize(buffer);
      if (dimensions.width && dimensions.height) {
        return dimensions.width / dimensions.height;
      }
    }
  } catch {
    // Silently fall back
  }
  return 3 / 4; // Default fallback
}

export function getProducts(): Product[] {
  const csvPath = path.join(process.cwd(), 'products.csv');

  if (!fs.existsSync(csvPath)) {
    console.warn('products.csv not found');
    return [];
  }

  const fileContent = fs.readFileSync(csvPath, 'utf-8');

  const records = parse(fileContent, {
    columns: true,
    skip_empty_lines: true,
    trim: true,
  });

  // Read all actual folder names because Excel mangles 17-digit numbers (truncates last 2 digits to 00)
  const baseImagesDir = path.join(process.cwd(), 'public', 'catalog_images');
  let allImageFolders: string[] = [];
  if (fs.existsSync(baseImagesDir)) {
    allImageFolders = fs
      .readdirSync(baseImagesDir, { withFileTypes: true })
      .filter((dirent) => dirent.isDirectory())
      .map((dirent) => dirent.name);
  }

  const products: Product[] = records.map((record: any) => {
    const id = String(record.id).trim();
    const name = record.name || '';
    const price = parseInt(record.price) || 0;
    const description = record.description || '';
    const retailerId = String(record.retailer_id || '').trim();

    // Use CSV 'category' column if present, otherwise derive from retailer_id/name
    const category = record.category
      ? String(record.category).trim()
      : deriveCategory(retailerId, name);

    // Fuzzy match: Excel turns 25952025691144110 into 25952025691144100
    // So we match based on the first 13-14 digits
    const prefix = id.slice(0, 14);
    const matchedFolder = allImageFolders.find((folder) =>
      folder.startsWith(prefix)
    );

    let images: string[] = [];
    let heroImage: string | undefined = undefined;

    if (matchedFolder) {
      const imagesDir = path.join(baseImagesDir, matchedFolder);
      if (fs.existsSync(imagesDir)) {
        const files = fs.readdirSync(imagesDir);
        
        const heroFile = files.find(f => f.includes('_hero.png') || f === 'hero.png');
        if (heroFile) {
          heroImage = `/catalog_images/${matchedFolder}/${heroFile}`;
        }

        images = files
          .filter(
            (f) =>
              (f.endsWith('.jpg') ||
              f.endsWith('.png') ||
              f.endsWith('.jpeg') ||
              f.endsWith('.webp')) && f !== heroFile
          )
          .sort() // Ensure consistent order
          .map((file) => `/catalog_images/${matchedFolder}/${file}`);
      }
    }

    // Compute aspect ratio from the primary display image (first regular image)
    const primaryImage = images[0] || heroImage;
    const aspectRatio = primaryImage ? getImageAspectRatio(primaryImage) : 3 / 4;

    return {
      id: matchedFolder || id, // Use the real matched folder as the ID if possible
      name,
      price,
      description,
      category,
      images,
      heroImage,
      aspectRatio,
    };
  });

  // Only return products that actually have images
  return products.filter((p) => p.images.length > 0 || !!p.heroImage);
}

export function getCategories(products: Product[]): string[] {
  const cats = new Set(products.map(p => p.category));
  // Sort in a sensible display order
  const order = ['Studs', 'Danglers', 'Necklaces', 'Necklace Sets', 'Bracelets', 'Rings', 'Others'];
  return order.filter(c => cats.has(c));
}
