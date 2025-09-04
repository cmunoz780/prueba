import { parseStringPromise } from 'xml2js';

/** Return 'prefix:localName' or 'localName' for the first element inside SOAP Body */
export async function extractOperationQName(xml) {
  try {
    const obj = await parseStringPromise(xml, { explicitArray: false, xmlns: true, explicitRoot: false });
    const env = obj['soapenv:Envelope'] || obj['soap:Envelope'] || obj['env:Envelope'] || obj.Envelope || obj;
    const body = env?.['soapenv:Body'] || env?.['soap:Body'] || env?.['env:Body'] || env?.Body || env;
    if (!body) return null;
    const keys = Object.keys(body).filter(k => typeof body[k] === 'object' && !k.startsWith('$'));
    if (!keys.length) return null;
    return keys[0];
  } catch {
    return null;
  }
}

export function normalizeXml(xml) {
  return String(xml).replace(/>\s+</g, '><').replace(/\s+/g, ' ').trim();
}
