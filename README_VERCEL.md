Vercel deployment notes:
- Serverless functions are under /api/*.js files.
- Data is persisted in /data/*.json (file-based storage).
- Vercel installs dependencies on deploy; package.json includes fs-extra.
- Deploy: push to GitHub and import repo into Vercel. No additional env vars required for demo.
