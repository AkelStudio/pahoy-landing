# Pa·Hoy — Landing

Static marketing site for Pa'Hoy, served at **https://pahoy.online** through
S3 + CloudFront (provisioned by `pahoy-infra`).

No framework, no build step: plain `index.html` + `styles.css` + `main.js`.

## Contents

```text
pahoy-landing/
├── index.html      # Single page (markup + inline sections)
├── styles.css      # All styles
├── main.js         # Small interactions (nav, animations)
├── Logos/          # Brand assets
├── Photos/         # Section imagery
└── BRAND.md        # Brand guidelines (voice, colors, logo usage)
```

The only external product link is **https://app.pahoy.online**; the page has no
API coupling, so backend/contract changes do not affect it (content and branding
review only).

## Local preview

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

## Deployment

`.github/workflows/deploy.yml` runs on push to `main`:

1. Assume the AWS role via **GitHub OIDC** (no static credentials).
2. `aws s3 sync . s3://$LANDING_BUCKET_NAME --delete` — only `index.html`,
   `styles.css`, `main.js`, `Logos/*` and `Photos/*` are uploaded.
3. Invalidate CloudFront `/*`.

Repository secrets (values from `pahoy-infra` stack outputs):

| Secret | Source output |
| ------ | ------------- |
| `AWS_LANDING_ROLE_ARN` | `PaHoyGitHubActionsLandingRoleArn` |
| `LANDING_BUCKET_NAME` | `PaHoyLandingBucketName` |
| `LANDING_CLOUDFRONT_ID` | `PaHoyLandingCloudFrontDistributionId` |

## Brand

Voice, palette, typography and logo rules live in [`BRAND.md`](./BRAND.md).
