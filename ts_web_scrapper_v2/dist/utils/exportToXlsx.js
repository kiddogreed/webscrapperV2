"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.exportQuotesToXlsx = exportQuotesToXlsx;
const XLSX = __importStar(require("xlsx"));
const fs_1 = require("fs");
const path = __importStar(require("path"));
/**
 * Exports an array of quotes to an XLSX file.
 * @param quotes Array of Quote objects to export
 * @param xlsxOutputPath Path to the output XLSX file
 */
async function exportQuotesToXlsx(quotes, xlsxOutputPath) {
    // Convert quotes to worksheet data (array of objects)
    const worksheet = XLSX.utils.json_to_sheet(quotes);
    // Create a new workbook and append the worksheet
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Quotes');
    // Write workbook to buffer
    const xlsxBuffer = XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' });
    // Ensure output directory exists
    await fs_1.promises.mkdir(path.dirname(xlsxOutputPath), { recursive: true });
    // Write buffer to file
    await fs_1.promises.writeFile(xlsxOutputPath, xlsxBuffer);
}
//# sourceMappingURL=exportToXlsx.js.map