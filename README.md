# Massage Chair Expert

Static HTML, CSS and JavaScript site published by Render from the `main` branch. Run `npm run build` to generate `dist/`.

## Hourly blog publishing

GitHub Actions runs `.github/workflows/hourly-blog-publish.yml` at 17 minutes past each hour (UTC). It publishes the first item in `content/blog-queue.json`, creates its article page, adds a card to the blog index, updates the sitemap and pushes the change to `main`. Render redeploys when it receives the push. The schedule is intentionally offset from the top of the hour because GitHub notes that scheduled workflows can be delayed during high load at :00.

To add more posts, append an article object to the end of `content/blog-queue.json`. Each object needs a unique lowercase `slug`, `title`, search-friendly `description`, `category`, `intro`, at least three `sections` with `heading` and `body`, and `faqs` with `question` and `answer`. Keep claims specific to verified products and business details; avoid medical promises, unsupported specifications, invented prices or fabricated customer experiences. Queue items are published in file order. A manual run is available from GitHub Actions → **Hourly blog publishing** → **Run workflow**.

The queue contains 38 drafts after the first guide is published. After the queue is empty, scheduled runs safely make no changes until more articles are added. Review article accuracy and value before adding each item; publishing frequency alone does not guarantee rankings.

## Local build

Requirements: Node.js and npm. Run `npm install`, then `npm run build`. Render Blueprint uses build command `npm install && npm run build` and publish directory `dist`.

## Configuration and launch notes

- Edit `config.js` for public contact details and the GA4 Measurement ID. Never put secrets in client-side files.
- Connect the `main` branch to Render with auto-deploy enabled. Git pushes then trigger a fresh build and deployment.
- Keep model specifications, prices, warranty, service coverage, legal claims and offers accurate and approved before publishing.
- Privacy and legal pages should receive business-specific review.
