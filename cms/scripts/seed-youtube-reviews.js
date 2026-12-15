/**
 * Seeds the 8 customer review YouTube links into Strapi (`api::review.review`)
 * and links them to Home Page, Technology Page, and all Product pages.
 *
 * Usage: cd cms && node scripts/seed-youtube-reviews.js
 */
const { createStrapi } = require('@strapi/strapi');

const YOUTUBE_URLS = [
  'https://www.youtube.com/watch?v=cIV7hRaXSDk',
  'https://www.youtube.com/watch?v=XY4VX2O7upk',
  'https://www.youtube.com/watch?v=tt3kwaOMfbw',
  'https://www.youtube.com/watch?v=tW21tiEyCzg',
  'https://www.youtube.com/watch?v=jiIybYPBPzo',
  'https://www.youtube.com/watch?v=vTukFC7ehmU',
  'https://www.youtube.com/watch?v=80pF6HNeuS0',
  'https://www.youtube.com/watch?v=OJBaz9Ovi_U',
];

async function main() {
  process.env.SKIP_SEED = 'true';
  const app = await createStrapi({ distDir: './dist' }).load();

  try {
    const reviewService = app.documents('api::review.review');

    // 1. Remove any existing review entries
    const existing = await reviewService.findMany({ limit: 100 });
    for (const doc of existing) {
      await reviewService.delete({ documentId: doc.documentId });
    }
    console.log(`Cleared ${existing.length} existing review(s).`);

    // 2. Create & publish the 8 YouTube reviews
    const createdDocIds = [];
    for (const youtubeUrl of YOUTUBE_URLS) {
      const created = await reviewService.create({
        data: { youtubeUrl },
        status: 'published',
      });
      createdDocIds.push(created.documentId);
      console.log(`Seeded & published: ${youtubeUrl} (${created.documentId})`);
    }

    // 3. Link to Home Page reviewsSection
    const home = await app.documents('api::home-page.home-page').findFirst({
      populate: { reviewsSection: true },
    });
    if (home) {
      await app.documents('api::home-page.home-page').update({
        documentId: home.documentId,
        data: {
          reviewsSection: {
            ...(home.reviewsSection || {}),
            reviews: createdDocIds,
          },
        },
        status: 'published',
      });
      console.log('Linked reviews to home-page.');
    }

    // 4. Link to Technology Page reviewsSection
    const tech = await app.documents('api::technology-page.technology-page').findFirst({
      populate: { reviewsSection: true },
    });
    if (tech) {
      await app.documents('api::technology-page.technology-page').update({
        documentId: tech.documentId,
        data: {
          reviewsSection: {
            ...(tech.reviewsSection || {}),
            reviews: createdDocIds,
          },
        },
        status: 'published',
      });
      console.log('Linked reviews to technology-page.');
    }

    // 5. Link to all Product pages
    const products = await app.documents('api::product.product').findMany({ limit: 50 });
    for (const product of products) {
      await app.documents('api::product.product').update({
        documentId: product.documentId,
        data: { reviews: createdDocIds },
        status: 'published',
      });
      console.log(`Linked reviews to product: ${product.slug}`);
    }

    console.log(`Done. Total seeded reviews: ${createdDocIds.length}`);
  } finally {
    await app.destroy();
  }
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
