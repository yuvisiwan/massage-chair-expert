const fs = require('node:fs');
const path = require('node:path');

const slug = process.argv[2];
if (!slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
  console.error('Pass the published article slug as the first argument.');
  process.exit(1);
}

const siteUrl = 'https://www.massagechairexpert.life';
const articleUrl = `${siteUrl}/blog/${slug}/`;
const sleep = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

async function main() {
  let live = false;
  for (let attempt = 1; attempt <= 18; attempt += 1) {
    try {
      const response = await fetch(articleUrl, { signal: AbortSignal.timeout(8000) });
      if (response.ok) {
        live = true;
        break;
      }
      console.log(`Render has not served the article yet (HTTP ${response.status}, check ${attempt}/18).`);
    } catch (error) {
      console.log(`Waiting for the Render article deploy (check ${attempt}/18): ${error.message}`);
    }
    if (attempt < 18) await sleep(10000);
  }

  if (!live) {
    console.warn(`Skipping IndexNow because ${articleUrl} did not become reachable during the wait.`);
    return;
  }

  const key = fs.readFileSync(path.join(__dirname, '..', 'indexnow-key.txt'), 'utf8').trim();
  if (!/^[a-f0-9]{32}$/i.test(key)) {
    console.warn('Skipping IndexNow because indexnow-key.txt is invalid.');
    return;
  }

  const keyLocation = `${siteUrl}/indexnow-key.txt`;
  try {
    const keyResponse = await fetch(keyLocation, { signal: AbortSignal.timeout(8000) });
    const liveKey = (await keyResponse.text()).trim();
    if (!keyResponse.ok || liveKey !== key) {
      console.warn(`Skipping IndexNow because the live verification key is not available at ${keyLocation}.`);
      return;
    }
  } catch (error) {
    console.warn(`Skipping IndexNow because the live verification key could not be checked: ${error.message}`);
    return;
  }

  const notification = new URL('https://api.indexnow.org/indexnow');
  notification.searchParams.set('url', articleUrl);
  notification.searchParams.set('key', key);
  notification.searchParams.set('keyLocation', keyLocation);
  try {
    const response = await fetch(notification, { signal: AbortSignal.timeout(15000) });
    if (response.status === 200) console.log(`IndexNow accepted ${articleUrl}.`);
    else if (response.status === 202) console.log(`IndexNow received ${articleUrl}; verification of the key is pending.`);
    else console.warn(`IndexNow returned HTTP ${response.status}; the article remains published.`);
  } catch (error) {
    console.warn(`IndexNow could not be reached: ${error.message}`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
