# SkyWatch

The React and Vite app lives in `frontend/`. The .NET solution lives in `backend/SkyWatch.slnx`.

## Run the frontend

Set `VITE_API_KEY` in `frontend/.env.local`. From the repository root, run

```sh
cd frontend
npm ci
npm run dev
```

Run `npm run lint` and `npm run build` from the same directory. Vite writes the production build to `frontend/dist/`.

For Git deployments on Vercel, set the project's Root Directory to `frontend`.
