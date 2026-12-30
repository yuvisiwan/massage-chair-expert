const fs = require('node:fs');
const path = require('node:path');

const queuePath = path.join(__dirname, '..', 'content', 'blog-queue.json');
const blogRoot = path.join(__dirname, '..', 'blog');
const indexPath = path.join(blogRoot, 'index.html');
const sitemapPath = path.join(__dirname, '..', 'sitemap.xml');
const siteUrl = 'https://www.massagechairexpert.life';

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

function assertPost(post, position) {
  const required = ['slug', 'title', 'description', 'category', 'intro'];
  for (const key of required) {
    if (typeof post[key] !== 'string' || !post[key].trim()) {
      throw new Error(`Queue item ${position + 1} is missing a valid ${key}.`);
    }
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(post.slug)) {
    throw new Error(`Invalid slug on queue item ${position + 1}: ${post.slug}`);
  }
  if (!Array.isArray(post.sections) || post.sections.length < 3) {
    throw new Error(`Queue item ${post.slug} needs at least three sections.`);
  }
  if (!Array.isArray(post.faqs) || post.faqs.length < 2) {
    throw new Error(`Queue item ${post.slug} needs at least two FAQs.`);
  }
}

function articleHtml(post, url) {
  const title = escapeHtml(post.title);
  const description = escapeHtml(post.description);
  const category = escapeHtml(post.category);
  const publishedAt = new Date().toISOString();
  const publishedLabel = new Intl.DateTimeFormat('en-IN', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata'
  }).format(new Date(publishedAt));
  const sections = post.sections.map((section) => {
    if (!section.heading || !section.body) throw new Error(`Incomplete section in ${post.slug}.`);
    return `<h2>${escapeHtml(section.heading)}</h2><p>${escapeHtml(section.body)}</p>`;
  }).join('');
  const faqs = post.faqs.map((faq) => {
    if (!faq.question || !faq.answer) throw new Error(`Incomplete FAQ in ${post.slug}.`);
    return `<h3>${escapeHtml(faq.question)}</h3><p>${escapeHtml(faq.answer)}</p>`;
  }).join('');
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    mainEntityOfPage: url,
    datePublished: publishedAt,
    dateModified: publishedAt,
    author: { '@type': 'Organization', name: 'Massage Chair Expert', url: `${siteUrl}/` },
    publisher: { '@type': 'Organization', name: 'Massage Chair Expert', url: `${siteUrl}/` },
    inLanguage: 'en-IN'
  };

  return `<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} | Massage Chair Expert</title><meta name="description" content="${description}"><link rel="canonical" href="${url}"><link rel="stylesheet" href="/styles.css"><link rel="icon" type="image/svg+xml" href="/public/favicon.svg"><meta property="og:type" content="article"><meta property="og:url" content="${url}"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta name="twitter:card" content="summary"><script type="application/ld+json">${JSON.stringify(structuredData)}</script></head><body><div class="new-year-banner"><span class="sale-spark" aria-hidden="true">✦</span><span><strong>NEW YEAR SALE</strong> &nbsp; Up to 40% off selected massage chairs</span><a href="/new-year-sale/">Explore the offer →</a></div><header><a class="brand" href="/">MASSAGE CHAIR <b>EXPERT</b></a><nav><a href="/#chairs">Chairs</a><a href="/blog/">Blog</a><a href="/compare/">Compare</a><a href="/about/">Our story</a><a href="/contact/">Contact</a></nav></header><main><article class="moments"><p class="eyebrow">${category}</p><h1>${title}</h1><p class="article-meta">By Massage Chair Expert · Published ${escapeHtml(publishedLabel)}</p><p>${escapeHtml(post.intro)}</p>${sections}<h2>Frequently asked questions</h2>${faqs}<p class="disclaimer">Massage chairs are relaxation products, not medical devices. Follow the exact model’s user manual and consult a qualified healthcare professional about personal health concerns.</p><p><a class="button" href="/book-demo/">Request a free consultation</a> <a class="textlink" href="/compare/">Compare massage chairs →</a></p></article></main><footer><a href="/blog/">All massage chair guides</a> · <a href="/contact/">Contact</a> · <a href="/warranty/">Warranty and returns</a></footer><script src="/config.js"></script><script src="/main.js" defer></script></body></html>`;
}

const queue = JSON.parse(fs.readFileSync(queuePath, 'utf8'));
if (!Array.isArray(queue)) throw new Error('content/blog-queue.json must contain an array.');

let post;
while (queue.length && !post) {
  const candidate = queue[0];
  assertPost(candidate, 0);
  const destination = path.join(blogRoot, candidate.slug, 'index.html');
  if (fs.existsSync(destination)) {
    console.log(`Skipping ${candidate.slug}: that article is already published.`);
    queue.shift();
  } else {
    post = queue.shift();
  }
}

if (!post) {
  console.log('No unpublished articles remain in the queue.');
  process.exit(0);
}

const articleUrl = `${siteUrl}/blog/${post.slug}/`;
const articleDirectory = path.join(blogRoot, post.slug);
fs.mkdirSync(articleDirectory, { recursive: true });
fs.writeFileSync(path.join(articleDirectory, 'index.html'), articleHtml(post, articleUrl) + '\n');

let blogIndex = fs.readFileSync(indexPath, 'utf8');
const card = `<article><p class="eyebrow">${escapeHtml(post.category)}</p><h2>${escapeHtml(post.title)}</h2><p>${escapeHtml(post.description)}</p><a class="textlink" href="/blog/${post.slug}/">Read the guide →</a></article>`;
const gridMarker = '<div class="grid three blog-cards">';
if (!blogIndex.includes(gridMarker)) throw new Error(`Could not find the blog card grid in ${indexPath}.`);
blogIndex = blogIndex.replace(gridMarker, `${gridMarker}${card}`);
blogIndex = blogIndex.replace(/All massage chair guides \((\d+)\)/, (match, count) => `All massage chair guides (${Number(count) + 1})`);
fs.writeFileSync(indexPath, blogIndex);

let sitemap = fs.readFileSync(sitemapPath, 'utf8');
if (!sitemap.includes('</urlset>')) throw new Error(`Could not find the sitemap closing tag in ${sitemapPath}.`);
sitemap = sitemap.replace('</urlset>', `<url><loc>${articleUrl}</loc></url></urlset>`);
fs.writeFileSync(sitemapPath, sitemap);
fs.writeFileSync(queuePath, `${JSON.stringify(queue, null, 2)}\n`);
console.log(`Published ${post.slug}; ${queue.length} queued articles remain.`);
if (process.env.GITHUB_OUTPUT) {
  fs.appendFileSync(process.env.GITHUB_OUTPUT, `slug=${post.slug}\n`);
}
