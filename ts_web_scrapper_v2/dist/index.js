#!/usr/bin/env node
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const quotesExtractor_1 = require("./extractors/quotesExtractor"); // Import the main scraping function
const args = process.argv.slice(2); // Get command-line arguments (skip the first two: node and script path)
const usage = () => {
    console.log('Usage: ts_web_scraper <target-link-to-scrape> [--maxItem N]');
    process.exit(1);
};
let targetUrl = 'https://quotes.toscrape.com/js/'; // Default URL to scrape if none provided
let maxItems = 100; // Default maximum number of items to scrape
// Parse command-line arguments
if (args.length > 0) {
    const firstArg = args[0]; // Get the first argument
    // If the first argument looks like a URL, use it as the target URL
    if (typeof firstArg === 'string' && firstArg.startsWith('http')) {
        targetUrl = firstArg; // Set the target URL
        args.shift(); // Remove the URL from the arguments list
    }
    // Look for the --maxItem flag in the arguments
    const maxIdx = args.findIndex(arg => arg === '--maxItem');
    const maxItemArg = args[maxIdx + 1]; // Get the value after --maxItem
    // If --maxItem is found and the next argument is a string, try to parse it as a number
    if (maxIdx !== -1 && typeof maxItemArg === 'string') {
        const parsed = parseInt(maxItemArg, 10); // Convert the string to a number
        // If the parsed value is a valid positive number, use it as the maxItems
        if (!isNaN(parsed) && parsed > 0) {
            maxItems = parsed;
        }
    }
}
// Main async function to run the scraper
(async () => {
    try {
        // Call the extractQuotes function with the chosen URL and maxItems
        await (0, quotesExtractor_1.extractQuotes)(targetUrl, 'quotes.xlsx', maxItems);
        // Print a success message when done
        console.log(`Scraping complete. Output: quotes.xlsx (limit: ${maxItems})`);
    }
    catch (err) {
        // If an error occurs, print it and exit with error code
        console.error('Scraping failed:', err);
        process.exit(1);
    }
})();
//# sourceMappingURL=index.js.map