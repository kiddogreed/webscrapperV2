"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.exportQuotesToCsv = exportQuotesToCsv;
// Import the 'fs' module for writing files (using promises for async/await)
const fs_1 = require("fs");
// This function takes an array of quotes and a file path, and writes the quotes to a CSV file
async function exportQuotesToCsv(quotes, filePath) {
    // This is the first line of the CSV file (the column names)
    const header = 'text,author,tags\n';
    // For each quote, create a line in the CSV
    const rows = quotes.map(q => {
        // Escape double quotes in the text, author, and tags so the CSV format stays valid
        const text = '""' + q.text.replace(/"/g, '""') + '""'; // Surround with double quotes and escape any inside
        const author = '""' + q.author.replace(/"/g, '""') + '""'; // Same for author
        const tags = '""' + q.tags.join(',').replace(/"/g, '""') + '""'; // Join tags with commas and escape
        // Join the three fields with commas to make a CSV row
        return [text, author, tags].join(',');
    });
    // Combine the header and all rows into one string, separated by newlines
    const csvContent = [header, ...rows].join('\n');
    // Write the CSV string to the file at the given path
    await fs_1.promises.writeFile(filePath, csvContent, 'utf-8');
}
//# sourceMappingURL=exportToCsv.js.map