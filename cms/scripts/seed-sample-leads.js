/**
 * Seed realistic SAMPLE leads into the five lead collection types so the
 * Strapi admin list views can be reviewed with data.
 *
 * Behavior:
 *   - skips a collection type if it already contains any lead (safe to re-run)
 *   - marks nothing specially: entries are plain rows, status/notes fields are
 *     varied so you can see how follow-up states differentiate in the admin
 *
 * Run from cms/:  node scripts/seed-sample-leads.js
 */
const { createStrapi } = require('@strapi/strapi');

const SAMPLES = {
  'api::general-enquiry.general-enquiry': [
    { name: 'Anil Kumar', mobile: '9820011201', city: 'Mumbai', vehicle: 'Storm EV LongRange 200', customLabel: 'Kilometres per day', customValue: '150', enquiryTab: 'test-drive', consent: true, sourcePage: '/', status: 'new' },
    { name: 'Priya Nair', mobile: '9845022345', city: 'Bengaluru', vehicle: 'HiLoad EV', customLabel: 'Quantity of vehicles', customValue: '5', enquiryTab: 'price-enquiry', consent: true, sourcePage: '/products', status: 'contacted', notes: 'Called 9 Dec — wants price list by email, decide after RTO check.' },
    { name: 'Suresh Patil', mobile: '9730033412', city: 'Pune', vehicle: 'Turbo EV 1000', customLabel: 'Fleet size', customValue: '25', enquiryTab: 'fleet-solutions', consent: true, sourcePage: '/faq', status: 'converted', notes: 'Signed LOI for 25 Turbo units. Handover to onboarding team.' },
    { name: 'Meena Iyer', mobile: '9884044523', city: 'Chennai', vehicle: 'Storm EV T1500', customLabel: 'Kilometres per day', customValue: '80', enquiryTab: 'test-drive', consent: false, sourcePage: '/technology', status: 'closed', notes: 'Not reachable after 3 attempts.' },
  ],
  'api::neo-test-drive.neo-test-drive': [
    { name: 'Arjun Reddy', mobile: '9701044567', city: 'Hyderabad', vehicle: 'Neo HiRANGE', kilometresPerDay: '110', enquiryTab: 'test-drive', consent: true, sourcePage: '/neo', status: 'new' },
    { name: 'Faizan Khan', mobile: '9833055678', city: 'Mumbai', vehicle: 'Neo HiCITY', kilometresPerDay: '65', enquiryTab: 'price-enquiry', consent: true, sourcePage: '/neo/product', status: 'contacted', notes: 'Depot visit scheduled Friday 11 am with Neo HiCITY demo unit.' },
    { name: 'Deepa Menon', mobile: '9846066789', city: 'Kochi', vehicle: 'Neo HiCITY', kilometresPerDay: '45', enquiryTab: 'test-drive', consent: true, sourcePage: '/neo/about', status: 'new' },
  ],
  'api::dealer-enquiry.dealer-enquiry': [
    { name: 'Vikram Singh', mobile: '9811077890', city: 'Jaipur', vehicle: 'HiLoad EV', customLabel: 'Fleet size', customValue: '12', enquiryTab: 'fleet-solutions', consent: true, sourcePage: '/dealer-locator', status: 'new' },
    { name: 'Rakesh Yadav', mobile: '9911088901', city: 'Lucknow', vehicle: 'Storm EV LongRange 200', customLabel: 'Kilometres per day', customValue: '170', enquiryTab: 'test-drive', consent: true, sourcePage: '/dealer-locator', status: 'contacted', notes: 'Routed to Kanpur dealer — Maharashtra Motors.' },
    { name: 'Sneha Deshmukh', mobile: '9822099012', city: 'Nashik', vehicle: 'Turbo EV 1000', customLabel: 'Quantity of vehicles', customValue: '3', enquiryTab: 'price-enquiry', consent: false, sourcePage: '/dealer-locator', status: 'new' },
  ],
  'api::charging-enquiry.charging-enquiry': [
    { name: 'Ravi Teja', mobile: '9666045123', city: 'Hyderabad', whatYouHave: 'Petrol Pump', consent: true, sourcePage: '/charging-stations', status: 'new' },
    { name: 'Harish Gupta', mobile: '9871056234', city: 'Surat', whatYouHave: 'Warehouse', consent: true, sourcePage: '/charging-stations', status: 'contacted', notes: 'Has 2 depots on Surat–Mumbai highway. Site survey next week.' },
    { name: 'Kavita Joshi', mobile: '9822067345', city: 'Nagpur', whatYouHave: 'Land', consent: false, sourcePage: '/charging-stations', status: 'new' },
  ],
  'api::insights-enquiry.insights-enquiry': [
    { name: 'Nitin Verma', mobile: '9871084567', city: 'Delhi', vehicle: 'HiLoad EV', kilometresPerDay: '140', enquiryTab: 'test-drive', deviceVariant: 'desktop', consent: true, sourcePage: '/insights/depot-charging-guide', status: 'new' },
    { name: 'Shalini Rao', mobile: '9845095678', city: 'Bengaluru', state: 'Karnataka', pincode: '560001', vehicle: 'Storm EV T1500', product: 'Storm EV T1500', enquiryTab: 'fleet-solutions', deviceVariant: 'mobile', consent: true, sourcePage: '/insights/ev-subsidies', status: 'contacted', notes: 'Mobile-form lead. Shared state subsidy PDF.' },
    { name: 'Imran Sheikh', mobile: '9701076789', city: 'Pune', vehicle: 'Turbo EV', kilometresPerDay: '200', enquiryTab: 'price-enquiry', deviceVariant: 'desktop', consent: true, sourcePage: '/insights/real-cost-electric', status: 'new' },
  ],
};

async function main() {
  process.env.SKIP_SEED = 'true';
  const app = await createStrapi({ distDir: './dist' }).load();

  try {
    for (const [uid, leads] of Object.entries(SAMPLES)) {
      const existing = await app.documents(uid).findFirst({});
      if (existing) {
        console.log(`↷ ${uid}: already has leads — skipped (delete them first if you want fresh samples)`);
        continue;
      }
      for (const data of leads) {
        await app.documents(uid).create({ data });
      }
      console.log(`✅ ${uid}: seeded ${leads.length} sample leads`);
    }
    console.log('\nDone. Open Strapi admin → Content Manager to review them.');
  } finally {
    await app.destroy();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
