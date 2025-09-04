# SOAP Stub Service (Node.js, layered)

Simula un endpoint SOAP con Express y responde con XML de fixtures.

## Setup
```bash
npm install
cp .env.example .env || echo -e "PORT=3000\nLOG_LEVEL=dev" > .env
npm run start
```

## Endpoints
- **POST** `http://localhost:3000/soap`  (envía XML SOAP en el body)
- **GET**  `http://localhost:3000/soap?wsdl` (sirve el WSDL opcional)

## Probar
```bash
curl -s http://localhost:3000/soap \\
  -H 'Content-Type: text/xml; charset=utf-8' \\
  -H 'SOAPAction: "http://ejb.ws.civil.oficinavirtual.pjud.com/getConsultaRut"' \\
  --data-binary @fixtures/request.xml
```

## Cómo mapea respuestas
- `fixtures/mapping.json`
  - `bySoapAction`: por header `SOAPAction`
  - `byOperation`: por nombre de operación dentro del Body (ej. `ejb:getConsultaRut`)
  - `byRequestEquals`: igualdad exacta del XML normalizado
  - `default`: respuesta por defecto

Reemplaza `fixtures/response.xml` por tu XML real de salida si lo tienes.
