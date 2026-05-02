import * as XLSX from 'xlsx';
import { Quote } from '../schemas/quote';
import { promises as fs } from 'fs';
import * as path from 'path';

/**
 * Exports an array of quotes to an XLSX file.
 * @param quotes Array of Quote objects to export
 * @param xlsxOutputPath Path to the output XLSX file
 */
export async function exportQuotesToXlsx(quotes: Quote[], xlsxOutputPath: string): Promise<void> {
  // Convert quotes to worksheet data (array of objects)
  const worksheet = XLSX.utils.json_to_sheet(quotes);
  // Create a new workbook and append the worksheet
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Quotes');

  // Write workbook to buffer
  const xlsxBuffer = XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' });

  // Ensure output directory exists
  await fs.mkdir(path.dirname(xlsxOutputPath), { recursive: true });
  // Write buffer to file
  await fs.writeFile(xlsxOutputPath, xlsxBuffer);
}
