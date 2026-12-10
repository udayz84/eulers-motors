/**
 * Create the Strapi API token used by the website's lead-capture endpoint.
 *
 * Safe to re-run:
 *   - token missing            → created, access key printed
 *   - token exists, wrong perms → revoked + recreated (access key rotated)
 *   - token exists, perms OK    → left untouched (key NOT printed, already stored)
 *
 * Grants create-only access to the five lead collection types:
 *   general-enquiry, neo-test-drive, dealer-enquiry,
 *   charging-enquiry, insights-enquiry
 *
 * NOTE: the permission rows live in the DB alongside the collection types. If
 * the lead CT source files are ever removed while Strapi runs, Strapi purges
 * the rows; re-running this script restores them (rotating the key).
 *
 * Run from cms/:  node scripts/setup-lead-api.js
 */
const { createStrapi } = require('@strapi/strapi');

const TOKEN_NAME = 'Website Lead Capture';

const LEAD_ACTIONS = [
  'api::general-enquiry.general-enquiry.create',
  'api::neo-test-drive.neo-test-drive.create',
  'api::dealer-enquiry.dealer-enquiry.create',
  'api::charging-enquiry.charging-enquiry.create',
  'api::insights-enquiry.insights-enquiry.create',
];

async function main() {
  process.env.SKIP_SEED = 'true';
  const app = await createStrapi({ distDir: './dist' }).load();

  try {
    const tokenService = app.service('admin::api-token');
    const existing = await tokenService.getByName(TOKEN_NAME);

    if (existing) {
      const current = new Set(existing.permissions || []);
      const desired = new Set(LEAD_ACTIONS);
      const permissionsMatch =
        current.size === desired.size && [...desired].every((a) => current.has(a));

      if (permissionsMatch) {
        console.log(`✅ Token "${TOKEN_NAME}" exists with correct permissions — nothing to do.`);
        console.log('Keep using the access key already stored in the frontend .env.local.');
        return;
      }

      await tokenService.revoke(existing.id);
      console.log(`Existing token "${TOKEN_NAME}" had wrong permissions — recreated (access key rotated).`);
    }

    const token = await tokenService.create({
      name: TOKEN_NAME,
      description: 'Create-only access for the website lead-capture endpoint (/api/leads)',
      kind: 'content-api',
      type: 'custom',
      permissions: LEAD_ACTIONS,
      lifespan: null,
    });

    console.log('\n✅ API token ready. Add this to the frontend .env.local:\n');
    console.log(`STRAPI_LEAD_API_TOKEN=${token.accessKey}`);
    console.log('\n(Shown once — store it now. Re-run this script to rotate.)');
    console.log('\nIMPORTANT: use the STRAPI_LEAD_API_TOKEN name — STRAPI_API_TOKEN is');
    console.log('used for all CMS reads and must stay unset (reads are public).');
  } finally {
    await app.destroy();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

