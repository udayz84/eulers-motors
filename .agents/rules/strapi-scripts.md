---
trigger: always_on
description: Clean up temporary Strapi seed or helper scripts immediately after running them.
---

# Strapi Script Hygiene

- Do not keep one-off Strapi seed scripts or temporary Strapi setup/migration scripts in the repository.
- Whenever you create or run a one-off Strapi script (seeding, importing, data fixing, etc.), delete the script file immediately after it finishes running so it is never left behind or committed.
