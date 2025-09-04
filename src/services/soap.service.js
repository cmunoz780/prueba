import fs from 'fs';
import path from 'path';
import { parseStringPromise } from 'xml2js';

export const getSoapResponse = async () => {
  const xmlPath = path.join(process.cwd(), 'fixtures', 'response.xml');
  const xmlData = fs.readFileSync(xmlPath, 'utf8');

  // Convierte XML a JSON
  const jsonData = await parseStringPromise(xmlData, { explicitArray: false });

  return jsonData; // <-- ahora es JSON
};
