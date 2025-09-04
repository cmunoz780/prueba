import express from 'express';
import morgan from 'morgan';
import dotenv from 'dotenv';
import soapRouter from './routes/soap.routes.js';

dotenv.config();
const app = express();
const PORT = Number(process.env.PORT || 3000);
const LOG_LEVEL = process.env.LOG_LEVEL || 'dev';

// Raw XML body for SOAP endpoint
app.use('/soap', express.raw({ type: ['text/xml', 'application/soap+xml', 'application/xml'], limit: '5mb' }));
app.use(morgan(LOG_LEVEL));

app.get('/', (_req, res) => res.status(200).send('SOAP Stub Service up'));

// SOAP routes
app.use('/soap', soapRouter);

// 404
app.use((req, res) => res.status(404).send('Not found'));
app.use((err, req, res, next) => {
  console.error('[ERROR]', err);
  res.status(500).send('Internal server error');
});

app.listen(PORT, () => console.log(`SOAP stub listening on http://localhost:${PORT}`));
