# CloudFront Document Distribution

When presenting documents for review, ALWAYS upload to CloudFront and share accessible links.
Never share only file paths. Every approval gate must include a CloudFront URL.

## Configuration

| Item | Value |
|------|-------|
| Domain | `{{CLOUDFRONT_DOMAIN}}` |
| S3 Bucket | `{{S3_BUCKET_NAME}}` |
| Distribution ID | `{{CLOUDFRONT_DISTRIBUTION_ID}}` |
| CloudFront Function | `md-renderer-redirect` |

> **NOTE**: Replace `{{...}}` placeholders with actual values during Bootstrap (Step 9).

## Behavior

- `.md` files auto-redirect to viewer.html for GitHub-style rendering
- Append `?raw` to view raw source

## Upload Flow

```bash
# 1. Upload (MUST specify content-type or Chinese characters garble)
aws s3 cp file.md s3://{{S3_BUCKET_NAME}}/<project>/aidlc-docs/... \
  --content-type "text/markdown; charset=utf-8"

# 2. Invalidate cache when updating existing files
aws cloudfront create-invalidation \
  --distribution-id {{CLOUDFRONT_DISTRIBUTION_ID}} \
  --paths "/<path>"

# 3. Include CloudFront URL in approval messages
```
