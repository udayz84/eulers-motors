/**
 * Seeds and publishes Meta Titles & Meta Descriptions from the client Google Doc
 * across all Strapi Single Types and Product entries.
 */
const { createStrapi } = require('@strapi/strapi');

const SINGLE_TYPE_SEO = [
  {
    uid: 'api::home-page.home-page',
    label: 'Homepage',
    metaTitle: 'Electric Commercial Vehicles | Euler Motors',
    metaDescription:
      "Explore Euler Motors' electric commercial vehicles in India. Discover electric cargo vehicles built for performance, range and business needs.",
  },
  {
    uid: 'api::about-page.about-page',
    label: 'About Us',
    metaTitle: 'About Euler Motors | Our Story',
    metaDescription:
      'Discover Euler Motors and its vision for transforming commercial mobility through electric vehicles, innovation and technology.',
  },
  {
    uid: 'api::technology-page.technology-page',
    label: 'Technology',
    metaTitle: 'EV Technology | Euler Motors',
    metaDescription:
      "Explore Euler Motors' EV technology, intelligent battery systems, connected features and advanced vehicle technologies.",
  },
  {
    uid: 'api::dealer-locator-page.dealer-locator-page',
    label: 'Showroom Locator',
    metaTitle: 'Find an Euler Motors Dealer',
    metaDescription:
      'Find an Euler Motors showroom or authorised dealer near you. Explore electric vehicles and connect with our sales team.',
  },
  {
    uid: 'api::charging-stations-page.charging-stations-page',
    label: 'Charging Network',
    metaTitle: 'EV Charging Stations | Euler Motors',
    metaDescription:
      "Explore Euler Motors' charging network and find electric vehicle charging stations for convenient and accessible charging.",
  },
  {
    uid: 'api::service-centers-page.service-centers-page',
    label: 'Service Centres',
    metaTitle: 'EV Service Centres | Euler Motors',
    metaDescription:
      'Find Euler Motors service centres for electric vehicle maintenance, repairs and support. Explore doorstep servicing with Euler Prime.',
  },
];

const PRODUCT_SEO = [
  {
    slug: 'turbo-ev-1000',
    metaTitle: 'Turbo EV 1000 | Electric Cargo Vehicle',
    metaDescription:
      'Explore the Euler Turbo EV 1000, an electric cargo vehicle with up to 1,000 kg payload capacity. Discover its range, performance and features.',
  },
  {
    slug: 'storm-ev-t1500',
    metaTitle: 'Storm EV T1500 | Electric Truck',
    metaDescription:
      'Explore Storm EV T1500, a heavy-duty electric cargo vehicle with 1,500 kg payload capacity, 140+ km RealRange™ and fast charging.',
  },
  {
    slug: 'storm-ev-lr200',
    metaTitle: 'Storm EV LongRange 200 | Euler Motors',
    metaDescription:
      'Discover Storm EV LongRange 200 with 200+ km RealRange™, 1,500 kg payload capacity and advanced vehicle features.',
  },
  {
    slug: 'hiload-ev',
    metaTitle: 'HiLoad EV | Electric Cargo Vehicle',
    metaDescription:
      'Explore Euler HiLoad EV, an electric cargo three-wheeler available in SR and XR variants, built for everyday commercial operations.',
  },
];

async function main() {
  process.env.SKIP_SEED = 'true';
  const app = await createStrapi({ distDir: './dist' }).load();

  try {
    // 1. Update Single Types (seo component)
    for (const item of SINGLE_TYPE_SEO) {
      const svc = app.documents(item.uid);
      const doc = await svc.findFirst({
        populate: { seo: { populate: '*' } },
      });

      if (!doc) {
        console.warn(`[SKIP] Single type not found: ${item.uid}`);
        continue;
      }

      const existingSeo = doc.seo || {};
      const shareImageId = existingSeo.shareImage?.id ?? null;

      await svc.update({
        documentId: doc.documentId,
        data: {
          seo: {
            metaTitle: item.metaTitle,
            metaDescription: item.metaDescription,
            ...(existingSeo.keywords ? { keywords: existingSeo.keywords } : {}),
            ...(typeof existingSeo.preventIndexing === 'boolean'
              ? { preventIndexing: existingSeo.preventIndexing }
              : {}),
            ...(shareImageId ? { shareImage: shareImageId } : {}),
          },
        },
        status: 'published',
      });

      console.log(`[OK] ${item.label} (${item.uid}) -> "${item.metaTitle}"`);
    }

    // 2. Update Product collection entries (metaTitle / metaDescription)
    const productSvc = app.documents('api::product.product');
    for (const item of PRODUCT_SEO) {
      const entries = await productSvc.findMany({
        filters: { slug: item.slug },
      });
      const entry = entries?.[0];
      if (!entry) {
        console.warn(`[SKIP] Product not found: ${item.slug}`);
        continue;
      }

      await productSvc.update({
        documentId: entry.documentId,
        data: {
          metaTitle: item.metaTitle,
          metaDescription: item.metaDescription,
        },
        status: 'published',
      });

      console.log(`[OK] Product ${item.slug} -> "${item.metaTitle}"`);
    }
  } finally {
    await app.destroy();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
