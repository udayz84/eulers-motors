/**
 * Updates `variantsCompare` for `storm-ev-lr200` and `storm-ev-t1500` in Strapi
 * so both pages show a 2-column comparison between Storm EV LongRange 200 and Storm EV T1500.
 */
const { createStrapi } = require('@strapi/strapi');

const STORM_COMPARE_VARIANTS = [
  {
    name: 'Storm EV LongRange 200',
    price: '₹13.94 L',
    priceNumeric: 1394000,
    bodyType: '4-wheel 10-ft container EV',
    payload: '1,500 kg',
    range: '200+ km RealRange™ (260 km cert.)',
    runningCost: '₹1.05/km',
    fullCharge: '15 min (100 km DC)',
    cargoSpace: '330 cu. ft. container (10 ft deck)',
  },
  {
    name: 'Storm EV T1500',
    price: '₹12.50 L',
    priceNumeric: 1250000,
    bodyType: '4-wheel 8.2 / 10-ft container EV',
    payload: '1,500 kg',
    range: '140+ km Real Range (210 km cert.)',
    runningCost: '₹1.15/km',
    fullCharge: '30 min (100 km DC) | 6 hrs AC',
    cargoSpace: '220 / 260 cu. ft.',
  },
];

async function main() {
  process.env.SKIP_SEED = 'true';
  const app = await createStrapi({ distDir: './dist' }).load();

  try {
    const productService = app.documents('api::product.product');
    const slugs = ['storm-ev-lr200', 'storm-ev-t1500'];

    for (const slug of slugs) {
      const entries = await productService.findMany({
        filters: { slug },
        populate: { variantsCompare: { populate: '*' } },
      });

      const entry = entries?.[0];
      if (!entry) {
        console.warn(`Product not found in Strapi: ${slug}`);
        continue;
      }

      const existingTruckImageId = entry.variantsCompare?.truckImage?.id ?? null;

      await productService.update({
        documentId: entry.documentId,
        data: {
          variantsCompare: {
            eyebrow: entry.variantsCompare?.eyebrow || 'VARIANTS',
            title: 'Compare Storm EV LR200 & T1500',
            subtitle: entry.variantsCompare?.subtitle || null,
            ...(existingTruckImageId ? { truckImage: existingTruckImageId } : {}),
            variants: STORM_COMPARE_VARIANTS,
          },
        },
        status: 'published',
      });

      console.log(`Updated and published variantsCompare for ${slug} (${entry.documentId})`);
    }
  } finally {
    await app.destroy();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
