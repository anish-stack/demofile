# HoverDeploy demo (Next.js)

Minimal Next.js app to test the HoverDeploy pipeline end to end.
The homepage is SSR and shows: hostname, the PORT it actually runs on,
env vars loaded from the panel, and server time. `/api/health` for the health check.

## Push to your Git
```bash
git init && git add . && git commit -m "demo"
git remote add origin https://github.com/<you>/hoverdeploy-demo.git
git push -u origin main
```

## HoverDeploy project settings
| Field          | Value                                  |
|----------------|----------------------------------------|
| Type           | Next.js                                |
| Branch         | main                                   |
| Install        | npm install                            |
| Build          | npm run build                          |
| Start          | npm start -- -p {PORT}                 |
| Env vars       | DEMO_MESSAGE=hello from panel          |
|                | DEMO_SECRET=anything                   |

After deploy, the page should show your assigned port (e.g. 3001) under
"Listening port" and both env vars loaded. If it shows 3000, the start
command isn't pinning the port.
