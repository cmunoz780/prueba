import { getSoapResponse } from '../services/soap.service.js';

export const handleSoapRequest = async (req, res) => {
  try {
    const jsonResponse = await getSoapResponse();
    res.json(jsonResponse); // Responde JSON
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error procesando el request' });
  }
};
