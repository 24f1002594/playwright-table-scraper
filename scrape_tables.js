const { chromium } = require("playwright");

const URLS = [
  "https://sanand0.github.io/tdsdata/js_table/?seed=65",
  "https://sanand0.github.io/tdsdata/js_table/?seed=66",
  "https://sanand0.github.io/tdsdata/js_table/?seed=67",
  "https://sanand0.github.io/tdsdata/js_table/?seed=68",
  "https://sanand0.github.io/tdsdata/js_table/?seed=69",
  "https://sanand0.github.io/tdsdata/js_table/?seed=70",
  "https://sanand0.github.io/tdsdata/js_table/?seed=71",
  "https://sanand0.github.io/tdsdata/js_table/?seed=72",
  "https://sanand0.github.io/tdsdata/js_table/?seed=73",
  "https://sanand0.github.io/tdsdata/js_table/?seed=74",
];

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  let grandTotal = 0;

  for (const url of URLS) {
    await page.goto(url, { waitUntil: "networkidle" });
    // Wait for at least one table to appear
    await page.waitForSelector("table");

    const pageSum = await page.evaluate(() => {
      let sum = 0;
      const cells = document.querySelectorAll("table td");
      for (const cell of cells) {
        const text = cell.textContent.trim();
        const num = parseFloat(text);
        if (!isNaN(num)) {
          sum += num;
        }
      }
      return sum;
    });

    console.log(`Sum for ${url}: ${pageSum}`);
    grandTotal += pageSum;
  }

  console.log(`\nGrand Total: ${grandTotal}`);
  await browser.close();
})();
