# Architecture

## Product Shape

Creator Perk CRM is split into two surfaces.

- Admin: private operations for tracking fans, perks, note links and delivery status
- Public: fan-facing information such as current benefits, schedule, songs and note home link

This split is intentional. The portfolio demonstrates that private operational data and public content are modeled separately.

## Data Flow

Current demo:

1. `src/lib/sample-data.ts` provides fictional assignments
2. `/admin` renders the operational dashboard
3. `/` renders only public-safe data
4. CSV export is generated in the browser

Future DB version:

1. PostgreSQL stores fans, support records, benefits, assignments and note links
2. Prisma Client reads and writes data
3. Auth.js protects `/admin`
4. Public pages query only data marked safe for publication

## Privacy Rules

- Never show `Fan.internalMemo` on public routes
- Never show non-public `NoteLink` entries on public routes
- Use fictional data in the public repository
- Keep real ColorSing data outside the GitHub project

