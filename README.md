# Personal portfolio

Next.js portfolio for projects, experience, education, interests, and an on-site Q&A chat.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment (optional)

Create `.env.local` for chat and GitHub features:

| Variable | Purpose |
| --- | --- |
| `OPENAI_API_KEY` | Powers the “Ask me” chat |
| `OPENAI_MODEL` | Model name (defaults to `gpt-4o-mini`) |
| `GITHUB_USERNAME` | Shows recent public repos on the projects page |
| `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` | Rate limits chat in production |

## Project layout

| Path | Role |
| --- | --- |
| `src/app/` | Pages and API routes |
| `src/components/` | UI |
| `content/` | Site copy (projects, jobs, education, interests, chat context) |
| `public/` | Images and static assets |

Edit files under `content/` to update what visitors see and what the chat can answer.

## Deploy

Works on [Vercel](https://vercel.com) or any Node host that supports Next.js. Set the env vars above in the dashboard for production chat and GitHub integration.
