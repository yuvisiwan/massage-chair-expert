<<<<<<< HEAD
# Massage Chair Expert static site

Static HTML, CSS and JavaScript for a Render Static Site. No server runtime or database. Replace bracketed placeholders with verified business details before launch.

## Local build

Requirements: Node.js and npm. Run `npm install`, then `npm run build`. The output is `dist/`. Render Blueprint uses build command `npm install && npm run build` and publish directory `dist`.

## Publish with GitHub and Render

1. Create a GitHub repository and push this project (`git init`, `git add .`, `git commit -m "Build static site"`, then add the repository remote and push).
2. In Render, choose **New → Blueprint**, connect the repository, and review `render.yaml`. Alternatively create a **Static Site** and set the build command to `npm install && npm run build` and publish directory to `dist`.
3. After deploy, open the Render URL and verify pages, form configuration and redirects. Add the custom domain in Render settings, then follow Render’s DNS instructions at your registrar and enable HTTPS.
4. Replace `[YOUR-DOMAIN]` consistently in canonical metadata, sitemap, robots, render routes and Zoho return URL.

## Configuration and launch checklist

- Edit `config.js` for GA4 Measurement ID, phone, WhatsApp, email, city, hours and Zoho action URL. These are public values; never place secrets there.
- Add the exact Zoho-generated hidden fields and field IDs to `book-demo/index.html`, including CRM Web-to-Lead action URL, return URL, captcha markup and custom field mappings. The current form is a marked scaffold; it will not submit to Zoho until configured. Test that submission redirects to `/thank-you/`.
- Add real models, specs, prices, warranty, showroom details and approved testimonials. Add licensed WebP/AVIF photos with responsive sizes and meaningful alt text. The current photography elements are placeholders.
- Add consent-aware GA4 ID and test with DebugView/Realtime. This implementation only emits click tracking and consent; complete recommended events and attribution after setting the real ID and test. Do not send personal data to GA4.
- Check mobile layout, keyboard access, 404 page, domain redirects, sitemap, analytics consent behavior and Lighthouse mobile scores before launch.

## GA4 tracking plan

| Event | Parameters | Setup status |
| --- | --- | --- |
| `generate_lead` | chair, traffic source | Add to form submit and confirmed thank-you page after Zoho setup |
| `click_to_call` | page_location, button_location, chair, traffic source | Click handler scaffold included |
| `click_whatsapp` | page_location, button_location, chair, traffic source | Click handler scaffold included |
| `view_item` | chair, traffic source | Add on each chair page |
| `select_item` | chair, traffic source | Add to chair card links |
| `scroll` | percent_scrolled (50 or 90), page_location, traffic source | Add scroll listener |
| `click` (outbound) | link_url, page_location, traffic source | Add outbound link listener |

In GA4 Admin → Events, mark `generate_lead` and `click_to_call` as key events after they arrive. Consent defaults deny analytics and advertising storage until acceptance. No GTM or advertising pixel is installed.

## Content and limits

Only the supplied “15 years” statement is used as a company statistic. Other business figures, product specifications, reviews and prices remain placeholders. Blog entries are starter skeletons. Privacy and legal pages need business-specific review. Image assets should be optimized to keep each page under 1.5 MB. The form currently has no Zoho field IDs or CAPTCHA because none were supplied.
=======
# massage-chair-expert
Massage chair
>>>>>>> de03d26629f2941136a8cf736d946fecec46fda3
