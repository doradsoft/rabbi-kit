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

## 4. Continuous deployment

Each site runs `Verify` for PRs and pushes. On `main` the site archives the checked static page and assets. The caller pins the [shared publisher](../../.github/workflows/publish-site.yml) to a reviewed commit. A manual run on the current `main` can retry a deployment. Neither caller deploys the directory or the other site.

The publisher transfers the checked archive in a temporary GitHub pre-release. Its short-lived AWS role can only send the site's fixed SSM command to the existing host. The command validates the archive, switches `current` atomically, and compares the marker, home page and portrait over local HTTPS. A failed probe restores the previous link. The workflow checks the public URLs against the build before removing the pre-release.

### Provision a site

Use the existing GitHub OIDC provider and managed instance in `il-central-1`. Confirm the immutable repository subject and verify that `ec2-user` can write the tenant directory and its `releases` directory. The existing `current` symlink must point directly to one of those releases. Run the following on Linux from the repository root with the verified host ID in `INSTANCE_ID`. Repeat for each site.

```sh
python3 -B -m unittest discover -s infra/nginx/deploy
site=barhaim
stack="harav-$site-publish"
repo="doradsoft/$site.harav.fans"
gh api "repos/$repo/actions/oidc/customization/sub"
python3 infra/nginx/deploy/stack.py "$site" "/tmp/$stack.json"
aws cloudformation validate-template --region il-central-1 --template-body "file:///tmp/$stack.json"
aws cloudformation deploy --region il-central-1 --stack-name "$stack" \
  --template-file "/tmp/$stack.json" --capabilities CAPABILITY_NAMED_IAM \
  --parameter-overrides "InstanceId=$INSTANCE_ID"
role=$(aws cloudformation describe-stacks --region il-central-1 --stack-name "$stack" \
  --query 'Stacks[0].Outputs[0].OutputValue' --output text)
gh variable set RABBI_DEPLOY_ROLE_ARN --repo "$repo" --body "$role"
gh variable set RABBI_HOST_INSTANCE --repo "$repo" --body "$INSTANCE_ID"
```

The [stack generator](deploy/stack.py) embeds [the installer](deploy/install.py). Update the relevant stack after changing either file. Changes to the shared workflow require updating the pinned commit in each caller.

### Check a deployment or roll back

Compare `https://<site>.harav.fans/release.txt` with the full commit on `main`. The server writes `deployment.txt` after it verifies the new site over HTTPS. Its value is `web-<run ID>.<attempt>`, which distinguishes repeated deployments of one commit. For server-side details, inspect the command ID in Systems Manager using an operator session.

Revert a problematic change on `main` to publish a corrected build. For an urgent rollback, pause the site's publishing jobs, confirm the previous release on the host and switch back under the same lock. Use a verified directory name for `PREVIOUS`.

```sh
cd "/var/www/rabbis/$site"
(
  flock -x 9
  test -d "releases/$PREVIOUS" && test -f "releases/$PREVIOUS/index.html" || exit 1
  ln -s "$PWD/releases/$PREVIOUS" .rollback && mv -Tf .rollback current
) 9>.deploy.lock
```

To withdraw CD, remove the caller from that site's workflow, then remove the two repository variables and its dedicated stack. The static files, shared nginx configuration, instance role and other sites remain in place.
