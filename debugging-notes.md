# Debugging Notes

## Issue: package manager incompatibility

The system npm 6 failed under Node 22 with `cb.apply is not a function`. I inspected installed NVM versions and used Node 20's npm 10 for installation and validation. This was an environment fix, not an application change.

## Issue: Prisma generation required a database URL

Prisma 7 config initially required `DATABASE_URL` even for client generation. I added a non-secret local development fallback matching `.env.example`, while actual migration/seed commands still use the environment value.
