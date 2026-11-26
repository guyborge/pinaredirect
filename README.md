# Vercel → VPS redirect

**GitHub → Vercel:** see **[GITHUB.md](./GITHUB.md)**.

PIN A PARCEL runs on your **VPS** at the **root domain** (`PUBLIC_DOMAIN`). This project only **redirects** traffic that hits Vercel (usually **`www`**) to that URL with **308** and the same path/query.

You **cannot** attach the apex and the VPS to Vercel at the same time. Standard layout:

| DNS | Target | Serves |
|-----|--------|--------|
| **A / AAAA `@`** | VPS IP | Live app (Node + SQLite + worker) |
| **CNAME `www`** | Vercel | 308 → `https://your-root-domain/...` |

## Vercel setup

1. **New project** → root folder = `cloud_app/vercel-redirect` (this directory).
2. **Environment variables** (Production **and** Preview):
   - `REDIRECT_TARGET` = your VPS public URL, **no trailing slash** — same value as `PUBLIC_DOMAIN` on the server.
3. **Domains** (Vercel → Project → Settings → Domains):
   - Add **`www.yourdomain.com` only**
   - Do **not** attach the apex here if DNS `@` already points to the VPS.
4. Deploy. Build runs `build-config.js` (needs `REDIRECT_TARGET` at build time).

## DNS (registrar or Cloudflare)

1. **A** (and **AAAA** if offered) **`@`** → VPS IPv4/IPv6.
2. **CNAME** **`www`** → value Vercel shows (often `cname.vercel-dns.com`).
3. On the VPS: TLS for **apex** (and optionally **www** if you ever terminate it there).

## If the apex is still on Vercel

The tracker **must** be on the VPS at the root URL. To migrate:

1. Deploy PIN A PARCEL on the VPS; confirm `https://yourdomain.com` works via the VPS IP or a temporary host.
2. Change DNS **A/AAAA `@`** from Vercel to the **VPS**.
3. Remove the apex domain from any old Vercel app (leave this redirect project on **`www` only**).

Putting the apex on this redirect project while `REDIRECT_TARGET` is the same hostname would loop — avoid that.

## Verify

- `https://yourdomain.com` → tracker (VPS).
- `https://www.yourdomain.com/shop?x=1` → **308** to `https://yourdomain.com/shop?x=1`.

## CLI deploy

```bash
cd cloud_app/vercel-redirect
```

Set `REDIRECT_TARGET` in the Vercel dashboard, or for a one-off:

```bash
# PowerShell
$env:REDIRECT_TARGET="https://yourdomain.com"; npx vercel --prod
```