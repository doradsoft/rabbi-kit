# `harav.fans` setup on nginx EC2 host (`<EC2_INSTANCE_ID>`, `<NGINX_HOST_IP>`)

Baseline (verified via SSM, Amazon Linux 2023, `il-central-1`):
- Instance: **`<EC2_INSTANCE_ID>`** (`t4g.micro`, ARM64, 910 MiB RAM + 1 GiB swap, 8 GiB disk)
- OS / web server: **Amazon Linux 2023**, **`nginx/1.30.8`**, worker user **`nginx`**
- Existing vhosts: `dorad.fyi.conf` (sets `ipv6only=on` on `[::]:443`), `ulpan.games.conf`, `00-default.conf`, `gzip.conf`
- Certbot: `2.6.0`, ECDSA certs, `certbot-renew.timer` active

---

## 1. Namecheap DNS (Advanced DNS tab)

| Type | Host | Value | TTL |
|---|---|---|---|
| A Record | `@` | `<NGINX_HOST_IP>` | Automatic |
| A Record | `www` | `<NGINX_HOST_IP>` | Automatic |
| A Record | `barhaim` | `<NGINX_HOST_IP>` | Automatic |
| A Record | `lior` | `<NGINX_HOST_IP>` | Automatic |
| A Record | `*` | `<NGINX_HOST_IP>` | Automatic |

*(Later in Phase 2, add `CNAME media -> <dist>.cloudfront.net` — explicit CNAME overrides `*`.)*

---

## 2. Files installed on `dorad-web`

- `/etc/nginx/conf.d/00-rk-bot-map.conf` (from `conf.d/00-rk-bot-map.conf`)
- `/etc/nginx/snippets/rabbi-site-common.conf` (from `snippets/rabbi-site-common.conf`)
- `/etc/nginx/conf.d/harav-fans.conf` (from `conf.d/harav-fans.conf`, after certbot succeeds)
- `/var/www/rabbis/{_hub,barhaim,lior}/releases/init/` with `current` symlink (owned by `ec2-user:nginx`)
- `/var/www/certbot/` (ACME webroot for HTTP-01)

---

## 3. Certbot

**Option A — Namecheap BasicDNS (HTTP-01 multi-SAN, matches `dorad.fyi` & `ulpan.games`):**
```bash
sudo certbot certonly --webroot -w /var/www/certbot \
  --cert-name harav.fans \
  --key-type ecdsa \
  -d harav.fans \
  -d www.harav.fans \
  -d barhaim.harav.fans \
  -d lior.harav.fans
```
*(When adding another rabbi later, re-run with `--expand -d <new>.harav.fans`.)*

**Option B — AWS Route 53 (Wildcard `*.harav.fans`, \$0.50/mo, zero future cert steps):**
1. Create a Route 53 hosted zone for `harav.fans`, delegate Namecheap Custom DNS to its 4 NS records, add `A @` and `A *` → `<NGINX_HOST_IP>`.
2. Grant `dorad-web-instance` IAM role `route53:ListHostedZones`, `route53:GetChange`, `route53:ChangeResourceRecordSets` scoped to that hosted zone.
3. Install `python3-certbot-dns-route53` and run:
```bash
sudo certbot certonly --dns-route53 \
  --cert-name harav.fans \
  --key-type ecdsa \
  -d harav.fans -d '*.harav.fans'
```

*(Note: `certbot-renew.timer` is already active and will auto-renew `harav.fans` alongside `dorad.fyi` and `ulpan.games`.)*

---

## 4. Atomic deploy helper (when real Next.js exports are ready)

```bash
TENANT=barhaim
BUILD_ID=$(date -u +%Y%m%dT%H%M%SZ)
DEST=/var/www/rabbis/$TENANT/releases/$BUILD_ID

sudo mkdir -p "$DEST"
sudo tar -xzf "/tmp/${TENANT}-${BUILD_ID}.tar.gz" -C "$DEST"
sudo chown -R ec2-user:nginx "$DEST"
sudo ln -sfn "$DEST" "/var/www/rabbis/$TENANT/.current.next"
sudo mv -Tf "/var/www/rabbis/$TENANT/.current.next" "/var/www/rabbis/$TENANT/current"

# Keep only the newest 2 releases
ls -1dt /var/www/rabbis/$TENANT/releases/* | tail -n +3 | xargs -r sudo rm -rf
```
