# Deploy this project with GitHub → Vercel

Vercel **cannot** run `server.js` (SQLite + Find My worker). When you connect GitHub, deploy **only** this folder as a **redirect** from `www` to your VPS root domain.

The **tracker** itself is deployed on a **VPS** (see `../DEPLOY.md`).

## 1. Push to GitHub

Push the repository that contains:

```text
cloud_app/
  vercel-redirect/    ← Vercel root (this folder)
  server.js           ← runs on VPS only
  ...
```

Example remote: `https://github.com/<you>/<repo>.git`

## 2. Import in Vercel

1. [vercel.com](https://vercel.com) → **Add New…** → **Project**
2. **Import** your GitHub repository (install the GitHub app if prompted).
3. **Configure Project:**

   | Setting | Value |
   |--------|--------|
   | **Framework Preset** | Other |
   | **Root Directory** | `cloud_app/vercel-redirect` (click Edit, set to this path) |
   | **Build Command** | `node build-config.js` (default from `vercel.json`) |
   | **Output Directory** | `public` |
   | **Install Command** | leave empty |

4. **Environment Variables** (add **before** the first production deploy):

   | Name | Value | Environments |
   |------|--------|--------------|
   | `REDIRECT_TARGET` | Same as VPS `PUBLIC_DOMAIN`, e.g. `https://yourdomain.com` (no trailing slash) | Production, Preview |

5. **Deploy**.

Each push to the connected branch triggers a new Vercel deployment (Settings → Git to change branch).

## 3. Custom domain on Vercel

**Settings → Domains:**

- Add **`www.yourdomain.com`**
- Do **not** add the apex (`yourdomain.com`) here if the apex DNS already points at the VPS.

Vercel shows a **CNAME** for `www` → use that at your DNS host.

## 4. DNS summary

| Record | Target |
|--------|--------|
| `A` / `AAAA` `@` | VPS public IP |
| `CNAME` `www` | Vercel DNS target |

VPS `.env`:

```env
PUBLIC_DOMAIN=https://yourdomain.com
API_BASE=https://yourdomain.com
```

## 5. Checklist after deploy

- [ ] GitHub repo linked; latest deployment green on Vercel
- [ ] `REDIRECT_TARGET` set on Vercel (Production)
- [ ] `https://yourdomain.com` serves the tracker (VPS + nginx)
- [ ] `https://www.yourdomain.com` 308-redirects to the same path on apex

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Build fails: `REDIRECT_TARGET` | Add env var in Vercel, **redeploy** |
| Redirect loop | Apex must not be on this Vercel project; only `www` |
| 500 “Set REDIRECT_TARGET” | Env missing on Production or not redeployed after adding |
| Wrong repo root | Root Directory must be `cloud_app/vercel-redirect`, not repo root |