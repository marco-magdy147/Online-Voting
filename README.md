# Online Voting

Online voting system with a Next.js and TypeScript frontend, an Express API, and a SQL Server database schema for elections, candidates, and votes.

## Overview

The repository contains:

- A Next.js frontend in `src/app` with pages for login, registration, a voter dashboard, candidate listings, and administration.
- An Express API in `src/index.js` with route modules for authentication, users, candidates, and administration in `src/routes`.
- A SQL schema in `P_SQLQuery.sql` defining tables for states, users, candidates, candidate programs, and votes, together with sample data.

## Tech Stack

- Next.js and TypeScript (`src/app`, `next.config.ts`, `tsconfig.json`)
- Node.js and Express (`package.json`, `src/index.js`)
- SQL Server (`P_SQLQuery.sql`, `src/config/db.js`)
- Supporting libraries listed in `package.json`, including bcryptjs, jsonwebtoken, cors, dotenv, nodemailer, multer, and zod

## Running the API

1. Install the dependencies listed in `package.json`:

   ```bash
   npm install
   ```

2. Set up the database using `P_SQLQuery.sql`, and create a `.env` file with the database settings used in `src/config/db.js`: `DB_USER`, `DB_PASSWORD`, `DB_SERVER`, and `DB_NAME`.

3. Start the API in development mode:

   ```bash
   npm run dev
   ```

   Or start it directly:

   ```bash
   npm start
   ```
