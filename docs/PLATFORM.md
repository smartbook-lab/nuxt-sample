# Nuxt setup

Start with [clone-to-run setup](SETUP.md) for installation, app registration and .env values.

A Vue/Nuxt view and a private Node SDK backend.

```sh
# Terminal 1
npm start
# Terminal 2
npm run dev
# Open http://localhost:3000
npm run build
npm run serve
```

app/app.vue calls same-origin APIs. nuxt.config.ts configures only the development proxy. For production, configure the ingress proxy for /api, /login, /callback and /mobile to port 3001; serving .output alone does not start the separate SDK backend.

Keep app secrets in the backend environment or private Nuxt runtimeConfig if adapting this flow into Nitro server routes. runtimeConfig.public and NUXT_PUBLIC_* are client-visible and must not contain secrets. Preserve the backend's state/PKCE handling, HttpOnly session, CSRF validation and fixed server-side order ownership checks when porting routes.
