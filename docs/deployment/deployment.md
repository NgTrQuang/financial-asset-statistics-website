# Deployment

## Required Services

- Node.js >= 18
- npm or yarn
- AlphaVantage API key (free tier): https://www.alphavantage.co/support/#api-key

## Environment Configuration

Create a `.env` file in the project root:

```
VITE_ALPHAVANTAGE_KEY=your_api_key_here
```

CoinGecko does not require an API key for the free public endpoints.

## Local Development

```bash
npm install
npm run dev
```

Application will be available at `http://localhost:5173`.

## Production Build

```bash
npm run build
npm run preview
```

## Deploying to Vercel

1. Push the project to a GitHub repository.
2. Go to https://vercel.com and connect your repository.
3. In the Vercel project settings, add the environment variable:
   - Key: `VITE_ALPHAVANTAGE_KEY`
   - Value: your AlphaVantage API key
4. Vercel will auto-deploy on every push to the main branch.

## Deploying to Cloudflare Pages

1. Push the project to a GitHub repository.
2. Go to https://pages.cloudflare.com and create a new project.
3. Build settings:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Add environment variable `VITE_ALPHAVANTAGE_KEY` in the Cloudflare Pages settings.
5. Save and deploy.
