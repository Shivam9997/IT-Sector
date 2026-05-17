# TODO - Digital Village Portal

## Step 0: Gather Project Context
- [x] Created project folder `digital-village-portal`.
- [x] Scaffolded Vite React client (`client/`).
- [x] Initialized Node/Express server (`server/`).
- [x] Installed server dependencies.

## Step 1: Backend API + DB
- [x] Create server entry (`server/index.js`).
- [x] Add config (`server/.env.example`).
- [x] Create Mongo connection.
- [x] Create auth middleware (JWT) + role checks.
- [x] Create Mongoose models.
- [x] Create CRUD routes for:
  - [x] Schemes
  - [x] Complaints (user create, admin update)
  - [x] Jobs
  - [x] Education (notes/material/video links)
  - [x] Health (hospitals/vaccination/posts/emergency contacts)
  - [x] Announcements (admin add)
- [x] Seed: add extra demo data (10–20 items) without changing any UI/design.


## Step 2: Frontend Pages (React)
- [x] Implement routing (Home, Schemes, Complaints, Jobs, Education, Health, Admin).
- [x] Build UI components.
- [ ] Implement remaining API integration/testing.

## Step 3: Admin Panel
- [ ] Add admin dashboards.

## Step 4: Build/Run
- [ ] Add root scripts to run client+server concurrently.
- [ ] Test end-to-end flows.

