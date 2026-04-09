# Deployment Instructions

To deploy the InvestAI platform to a production environment, follow these steps:

## 1. Environment Variables
Ensure the following environment variables are configured in your production environment (e.g., Cloud Run, Vercel, etc.):
- `GEMINI_API_KEY`: Your Google AI Studio API key.
- `NODE_ENV`: Set to `production`.

## 2. Build and Start
The application is configured to build a static frontend and run a Node.js server.
```bash
npm run build
npm start
```

## 3. Cloud Run Deployment (Recommended)
This application is optimized for containerized environments like Google Cloud Run.
- The `server.ts` is configured to listen on `0.0.0.0:3000`.
- The `package.json` includes a `start` script for production.

## 4. Security Considerations
- Ensure all API keys are stored as secrets.
- Use HTTPS for all communications.
