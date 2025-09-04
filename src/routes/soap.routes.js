import { Router } from 'express';
import { handleSoap } from '../controllers/soap.controller.js';

const router = Router();
//router.get('/', getWsdl);     // GET /soap?wsdl
router.post('/', handleSoap); // POST /soap

export default router;
