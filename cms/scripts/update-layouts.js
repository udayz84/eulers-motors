/**
 * Script to align Strapi Content Manager edit layout order with UI order and place SEO last.
 */
const { createStrapi } = require('@strapi/strapi');

async function updateLayouts() {
  process.env.SKIP_SEED = 'true';
  const app = await createStrapi({ distDir: './dist' }).load();

  try {
    // 1. Home Page
    const homeKey = 'plugin_content_manager_configuration_content_types::api::home-page.home-page';
    const homeConfigRow = await app.db.query('strapi::core-store').findOne({ where: { key: homeKey } });
    if (homeConfigRow) {
      const config = JSON.parse(homeConfigRow.value);
      const homeOrder = [
        'hero',
        'statsBanner',
        'productShowcase',
        'neoPromo',
        'savingsCalculator',
        'talkPromo',
        'compareSection',
        'technology',
        'reviewsSection',
        'primeBanner',
        'insightsSection',
        'enterpriseDealer',
        'contactSection',
        'socialWall',
        'seo',
      ];
      config.layouts.edit = homeOrder.map((name) => [{ name, size: 12 }]);
      await app.db.query('strapi::core-store').update({
        where: { key: homeKey },
        data: { value: JSON.stringify(config) },
      });
      console.log('✅ Updated Home Page Content Manager layout in core_store');
    }

    // 2. Technology Page
    const techKey = 'plugin_content_manager_configuration_content_types::api::technology-page.technology-page';
    const techConfigRow = await app.db.query('strapi::core-store').findOne({ where: { key: techKey } });
    if (techConfigRow) {
      const config = JSON.parse(techConfigRow.value);
      const techOrder = [
        'hero',
        'loadSection',
        'indianRoads',
        'manufacturing',
        'knowVehicle',
        'chargingSection',
        'faqSection',
        'shepherdSection',
        'proofSection',
        'reviewsSection',
        'contactSection',
        'seo',
      ];
      config.layouts.edit = techOrder.map((name) => [{ name, size: 12 }]);
      await app.db.query('strapi::core-store').update({
        where: { key: techKey },
        data: { value: JSON.stringify(config) },
      });
      console.log('✅ Updated Technology Page Content Manager layout in core_store');
    }

    // 3. Careers Page
    const careersKey = 'plugin_content_manager_configuration_content_types::api::careers-page.careers-page';
    const careersConfigRow = await app.db.query('strapi::core-store').findOne({ where: { key: careersKey } });
    if (careersConfigRow) {
      const config = JSON.parse(careersConfigRow.value);
      const careersOrder = [
        'hero',
        'benefitsSection',
        'supportSection',
        'gallerySection',
        'testimonialsSection',
        'seo',
      ];
      config.layouts.edit = careersOrder.map((name) => [{ name, size: 12 }]);
      await app.db.query('strapi::core-store').update({
        where: { key: careersKey },
        data: { value: JSON.stringify(config) },
      });
      console.log('✅ Updated Careers Page Content Manager layout in core_store');
    }

    // 4. Product (Showcase only: title, tabLabel, slug, image, specsRange, specsCapacity, specsChargeTime, productUrl, order)
    const productKey = 'plugin_content_manager_configuration_content_types::api::product.product';
    const productConfigRow = await app.db.query('strapi::core-store').findOne({ where: { key: productKey } });
    if (productConfigRow) {
      const config = JSON.parse(productConfigRow.value);
      config.layouts.edit = [
        [{ name: 'title', size: 6 }, { name: 'tabLabel', size: 6 }],
        [{ name: 'slug', size: 6 }, { name: 'image', size: 6 }],
        [{ name: 'specsRange', size: 6 }, { name: 'specsCapacity', size: 6 }],
        [{ name: 'specsChargeTime', size: 6 }, { name: 'productUrl', size: 6 }],
        [{ name: 'order', size: 6 }],
      ];
      // Clean up metadatas
      const allowedFields = new Set([
        'id', 'documentId', 'createdAt', 'updatedAt', 'createdBy', 'updatedBy',
        'title', 'tabLabel', 'slug', 'image', 'specsRange', 'specsCapacity', 'specsChargeTime', 'productUrl', 'order'
      ]);
      for (const field of Object.keys(config.metadatas)) {
        if (!allowedFields.has(field)) {
          delete config.metadatas[field];
        }
      }
      await app.db.query('strapi::core-store').update({
        where: { key: productKey },
        data: { value: JSON.stringify(config) },
      });
      console.log('✅ Updated Product Content Manager layout in core_store (clean showcase layout)');
    }

    // 5. About Page
    const aboutKey = 'plugin_content_manager_configuration_content_types::api::about-page.about-page';
    const aboutConfigRow = await app.db.query('strapi::core-store').findOne({ where: { key: aboutKey } });
    if (aboutConfigRow) {
      const config = JSON.parse(aboutConfigRow.value);
      const aboutOrder = [
        'hero',
        'eulerSection',
        'beliefSection',
        'timelineSection',
        'factorySection',
        'leadershipSection',
        'leadershipMembers',
        'partnersSection',
        'recognitionSection',
        'esgSection',
        'reportsSection',
        'hiringSection',
        'contactSection',
        'faqSection',
        'seo',
      ];
      config.layouts.edit = aboutOrder.map((name) => [{ name, size: 12 }]);
      if (config.metadatas) delete config.metadatas.faqs;
      await app.db.query('strapi::core-store').update({
        where: { key: aboutKey },
        data: { value: JSON.stringify(config) },
      });
      console.log('✅ Updated About Page Content Manager layout in core_store');
    }

    // 6. Charging Stations Page
    const chargingKey = 'plugin_content_manager_configuration_content_types::api::charging-stations-page.charging-stations-page';
    const chargingConfigRow = await app.db.query('strapi::core-store').findOne({ where: { key: chargingKey } });
    if (chargingConfigRow) {
      const config = JSON.parse(chargingConfigRow.value);
      const chargingOrder = [
        'pageHero',
        'partnersSection',
        'faqSection',
        'chargingContactSection',
        'seo',
      ];
      config.layouts.edit = chargingOrder.map((name) => [{ name, size: 12 }]);
      if (config.metadatas) {
        delete config.metadatas.faqs;
        delete config.metadatas.hero;
        if (config.metadatas.pageHero?.edit) config.metadatas.pageHero.edit.label = 'Hero (Charging Stations)';
        if (config.metadatas.partnersSection?.edit) config.metadatas.partnersSection.edit.label = 'Trusted Partners Section';
        if (config.metadatas.faqSection?.edit) config.metadatas.faqSection.edit.label = 'FAQ Section';
        if (config.metadatas.chargingContactSection?.edit) config.metadatas.chargingContactSection.edit.label = 'Host a Charging Point (Contact Section)';
      }
      await app.db.query('strapi::core-store').update({
        where: { key: chargingKey },
        data: { value: JSON.stringify(config) },
      });
      console.log('✅ Updated Charging Stations Page Content Manager layout in core_store');
    }

    // 7. Shared Partners Section component (place multi-upload `logos` right under eyebrow/title)
    const partnersCompKey = 'plugin_content_manager_configuration_components::shared.partners-section';
    const partnersCompRow = await app.db.query('strapi::core-store').findOne({ where: { key: partnersCompKey } });
    if (partnersCompRow) {
      const config = JSON.parse(partnersCompRow.value);
      config.layouts.edit = [
        [{ name: 'eyebrow', size: 6 }, { name: 'title', size: 6 }],
        [{ name: 'logos', size: 12 }],
      ];
      config.metadatas = config.metadatas || {};
      delete config.metadatas.partners;
      config.metadatas.logos = {
        edit: {
          label: 'Brand Logos (Bulk Upload)',
          description: 'Upload all partner/brand logos at once.',
          placeholder: '',
          visible: true,
          editable: true,
        },
        list: {
          label: 'logos',
          searchable: false,
          sortable: false,
        },
      };
      await app.db.query('strapi::core-store').update({
        where: { key: partnersCompKey },
        data: { value: JSON.stringify(config) },
      });
      console.log('✅ Updated Shared Partners Section layout in core_store');
    }

    // 8. Service Centers Page
    const serviceKey = 'plugin_content_manager_configuration_content_types::api::service-centers-page.service-centers-page';
    const serviceConfigRow = await app.db.query('strapi::core-store').findOne({ where: { key: serviceKey } });
    if (serviceConfigRow) {
      const config = JSON.parse(serviceConfigRow.value);
      const serviceOrder = [
        'hero',
        'nextStep',
        'preventiveAdvice',
        'primeBanner',
        'supportSection',
        'faqSection',
        'guidelines',
        'seo',
      ];
      config.layouts.edit = serviceOrder.map((name) => [{ name, size: 12 }]);
      if (config.metadatas) {
        delete config.metadatas.faqs;
      }
      await app.db.query('strapi::core-store').update({
        where: { key: serviceKey },
        data: { value: JSON.stringify(config) },
      });
      console.log('✅ Updated Service Centers Page Content Manager layout in core_store');
    }

    console.log('🎉 All Content Manager layouts successfully updated to match UI order with SEO last!');
  } finally {
    await app.destroy();
  }
}

updateLayouts();

