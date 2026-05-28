# Personal Portfolio Full-Stack Project

This folder contains a full-stack personal portfolio website built with:
- Frontend: React + Vite
- Backend: Express.js + MongoDB

## Run the backend API

```bash
cd portfolio/server
npm install
cp .env.example .env
# update MONGODB_URI if needed
npm run dev
```

## Run the frontend site

```bash
cd portfolio/client
npm install
npm run dev
```

## Project structure

- `portfolio/server` - Express API with project and skill endpoints
- `portfolio/client` - React portfolio app consuming the API

## Deployment notes

- Deploy the backend to a Node.js host like Heroku, Railway or Render.
- Deploy the frontend to Vercel or Netlify.
- Use environment variables to point the frontend to the deployed backend URL.
