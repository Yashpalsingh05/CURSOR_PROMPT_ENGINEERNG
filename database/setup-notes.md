# Database Setup

Create a local PostgreSQL database named `support_tickets`, copy `.env.example` to `.env`, and set `DATABASE_URL`. Run:

```bash
npm run db:generate
npm run db:migrate -- --name init
npm run db:seed
```

The schema is `prisma/schema.prisma`; repeatable seed logic is `database/seed.ts`. No database password is committed.
