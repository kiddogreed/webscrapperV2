"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.extractQuotes = extractQuotes;
// Import the PlaywrightCrawler and Dataset from Crawlee for web scraping
const playwright_1 = require("@crawlee/playwright");
// Import the Zod schema and type for validating quotes
const quote_1 = require("../schemas/quote");
// Import a helper to export quotes to a CSV file
const exportToXlsx_1 = require("../utils/exportToXlsx");
// Main function to extract quotes from a website
// Main function to extract quotes from a website and export to XLSX
async function extractQuotes(startUrl, xlsxOutputPath = 'quotes.xlsx', maxItem = 100) {
    // This variable keeps track of how many quotes we've saved so far.
    let itemCount = 0;
    // This flag tells the crawler to stop if we've reached our quote limit.
    let stopCrawl = false;
    // Here we create a new PlaywrightCrawler, which is the main tool that visits web pages and runs our code on them.
    const crawler = new playwright_1.PlaywrightCrawler({
        // This section tells the crawler how to start the browser.
        launchContext: {
            launchOptions: {
                headless: true, // 'true' means the browser runs in the background (no window pops up)
                args: ['--no-sandbox'], // This argument helps avoid some security restrictions in some environments
            },
        },
        // This hook runs before each page loads. We use it to set a custom User-Agent so the website thinks we're a real browser.
        preNavigationHooks: [
            async ({ page }) => {
                await page.setExtraHTTPHeaders({
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
                });
            },
        ],
        // This is the main function that runs on every page the crawler visits.
        async requestHandler({ page, enqueueLinks, log, crawler }) {
            // Wait until at least one element with the class 'quote' appears on the page (or timeout after 1 second).
            await page.waitForSelector('.quote', { timeout: 1000 });
            // This line grabs all elements with the class 'quote' and extracts their text, author, and tags.
            // It runs inside the browser context, so it can access the page's DOM directly.
            const quoteRaw = await page.$$eval('.quote', (nodes) => nodes.map(el => ({
                text: el.querySelector('.text')?.textContent?.trim() || '', // Get the quote text, or empty string if missing
                author: el.querySelector('.author')?.textContent?.trim() || '', // Get the author, or empty string if missing
                tags: Array.from(el.querySelectorAll('.tags .tag')).map(tagEl => tagEl.textContent?.trim() || ''), // Get all tags as an array of strings
            })));
            // Loop through each quote object we just extracted from the page.
            for (const quote of quoteRaw) {
                // If we've already collected enough quotes, set the stop flag and break out of the loop.
                if (itemCount >= maxItem) {
                    stopCrawl = true;
                    break;
                }
                // Use Zod to check if the quote has the right structure (text, author, tags).
                const result = quote_1.QuoteSchema.safeParse(quote);
                if (result.success) {
                    // If the quote is valid, save it to the dataset (like a temporary database).
                    await playwright_1.Dataset.pushData(result.data);
                    itemCount++;
                }
                else {
                    // If the quote is invalid, log a warning and skip it.
                    log.warning('Invalid quote skipped', { quote, errors: result.error.issues });
                }
            }
            // If we haven't reached our quote limit, tell the crawler to follow the 'next' page link and keep going.
            if (!stopCrawl) {
                await enqueueLinks({ selector: '.pager .next a', label: 'NEXT' });
            }
            else {
                // If we've reached the limit, log a message and stop the crawler.
                log.info(`Item limit of ${maxItem} reached, stopping crawl.`);
                if (crawler.autoscaledPool) {
                    await crawler.autoscaledPool.abort();
                }
            }
        },
        // This sets the maximum number of pages the crawler will visit.
        maxRequestsPerCrawl: maxItem,
    });
    // Start the crawling process at the given URL. The crawler will keep visiting pages and running the requestHandler.
    await crawler.run([startUrl]);
    // After crawling is done, get all the quotes we saved from the dataset.
    const allQuotes = await playwright_1.Dataset.getData();
    // Export the quotes to an XLSX file
    // This line takes all the quotes collected (allQuotes.items) and writes them into an XLSX file
    // at the location specified by xlsxOutputPath. This makes it easy to open the results in Excel or
    // another spreadsheet program for further analysis or sharing.
    await (0, exportToXlsx_1.exportQuotesToXlsx)(allQuotes.items, xlsxOutputPath);
}
//# sourceMappingURL=quotesExtractor.js.map