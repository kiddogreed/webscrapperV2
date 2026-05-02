"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuoteSchema = void 0;
const zod_1 = require("zod");
// Zod Schema for validating the structure of a quote object
// This defines what a "quote" should look like in your app
exports.QuoteSchema = zod_1.z.object({
    text: zod_1.z.string().min(1), // The quote text must be a non-empty string
    author: zod_1.z.string().min(1), // The author must be a non-empty string
    tags: zod_1.z.array(zod_1.z.string()), // Tags must be an array of strings
});
//# sourceMappingURL=quote.js.map