/**
 * Seed home-page textual content from the client doc
 * (https://docs.google.com/document/d/1upUUaFLJBCpve8D3PCAf5rfrl5UbUSipJHG414iUUoM/edit?tab=t.0).
 *
 * Updates the sections that differ from the doc (statsBanner, neoPromo, technology)
 * while preserving all existing media, CTAs, and other homepage sections.
 *
 * Run:  node scripts/seed-homepage-content.js
 */
const { createStrapi } = require('@strapi/strapi');

async function main() {
  process.env.SKIP_SEED = 'true';
  const app = await createStrapi({ distDir: './dist' }).load();

  try {
    const home = await app.documents('api::home-page.home-page').findFirst({
      status: 'draft',
      populate: {
        statsBanner: { populate: { stats: { populate: '*' } } },
        neoPromo: { populate: { image: { populate: '*' }, mobileImage: { populate: '*' } } },
        technology: {
          populate: {
            cta: { populate: '*' },
            cards: { populate: { image: { populate: '*' }, mobileImage: { populate: '*' } } },
          },
        },
      },
    });
    if (!home) throw new Error('home-page document not found');

    /* ------------------------------------------------------- STATS BANNER */
    const statsBanner = {
      heading: home.statsBanner?.heading ?? 'Euler Motors in numbers',
      stats: [
        { value: '10,000+', valueMobile: '10,000', unitMobile: '+', label: 'Units sold' },
        { value: '52', unit: 'Crore+', label: 'Kilometres driven' },
        { value: '20', unit: 'Crore+', label: 'CO₂ emissions saved' },
        { value: '6000+', valueMobile: '6000', unitMobile: '+', label: 'Compatible charging points PAN India' },
      ],
    };

    /* ---------------------------------------------------------- NEO PROMO */
    const neoPromo = {
      eyebrow: home.neoPromo?.eyebrow ?? 'ELECTRIC 3-WHEELER COMMERCIAL MOBILITY',
      title: home.neoPromo?.title ?? 'Meet Neo by Euler.',
      body: 'Discover HiLoad EV, HiRange EV and HiCity EV, designed for urban and semi-urban passenger mobility and cargo deliveries.',
      ctaLabel: home.neoPromo?.ctaLabel ?? 'Explore Neo by Euler',
      ctaHref: home.neoPromo?.ctaHref ?? '/products',
      imageAlt: home.neoPromo?.imageAlt ?? 'Neo by Euler electric 3-wheelers',
      wash: home.neoPromo?.wash ?? 'blue',
      align: home.neoPromo?.align ?? 'left',
      image: home.neoPromo?.image?.id ?? null,
      mobileImage: home.neoPromo?.mobileImage?.id ?? null,
    };

    /* --------------------------------------------------------- TECHNOLOGY */
    const existingCards = home.technology?.cards ?? [];
    const cardUpdates = [
      {
        tag: '01 / Battery',
        title: 'Full range, even in every weather condition',
        description:
          'Indian summers, winter chills and monsoon conditions can affect battery performance. Our liquid-cooled battery helps manage heat & cold weather, while the battery system is designed to handle varying weather conditions and keep your business moving.',
      },
      {
        tag: '02 / Comfort & Safety',
        title: 'Comfortable for an 11-hour day.',
        description:
          'Spacious cabin, electronic power steering, comfortable seats, infotainment system, ADAS and reverse camera for a more comfortable, confident drive.',
      },
      {
        tag: '03 / Shepherd App',
        title: 'Your entire fleet, one app.',
        description:
          'Manage real-time vehicle tracking, locate charging stations and book slots, set geofences, manage fleet operations, use digital locks and receive regular service alerts with the Shepherd mobile app.',
      },
      {
        tag: '04 / Performance',
        title: 'Climbs a slope on a full load.',
        description:
          'Industry-leading torque and selectable driving modes deliver strong pulling power across steep slopes, flyovers and rough roads, even with a full load.',
      },
    ];

    const technology = {
      eyebrow: home.technology?.eyebrow ?? 'MADE FOR THE MILES',
      title: home.technology?.title ?? 'Built for Indian roads.',
      description:
        home.technology?.description ??
        'Full range in every weather condition. Purpose-built technology, thoughtful engineering, and safety-focused design for commercial mobility.',
      subheading: home.technology?.subheading ?? null,
      cta: home.technology?.cta
        ? {
            label: home.technology.cta.label,
            href: home.technology.cta.href,
            variant: home.technology.cta.variant,
            isExternal: home.technology.cta.isExternal,
          }
        : undefined,
      cards: cardUpdates.map((update, idx) => ({
        tag: update.tag,
        title: update.title,
        description: update.description,
        image: existingCards[idx]?.image?.id ?? null,
        mobileImage: existingCards[idx]?.mobileImage?.id ?? null,
      })),
    };

    /* -------------------------------------------------------------- WRITE */
    await app.documents('api::home-page.home-page').update({
      documentId: home.documentId,
      data: { statsBanner, neoPromo, technology },
      status: 'published',
    });
    console.log('🎉 home-page updated & published');
  } finally {
    await app.destroy();
  }
}

main().catch((e) => {
  console.error('SEED FAILED:', e);
  process.exit(1);
});
