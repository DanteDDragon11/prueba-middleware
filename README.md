# catalog-middleware

API en Node.js que consume productos de DummyJSON, aplica un impuesto del 16% y expone los resultados ordenados por precio.

## Requisitos

- Node.js v18+
- npm v9+
- Docker (opcional)

## Instalación

```bash
git clone https://github.com/DanteDDragon11/catalog-middleware.git
cd catalog-middleware
npm install
```

Copia el archivo de entorno:

```bash
# Windows
copy .env.example .env

# Mac/Linux
cp .env.example .env
```

## Variables de entorno

| Variable | Descripción | Default |
|---|---|---|
| PORT | Puerto del servidor | 3000 |
| EXTERNAL_API_BASE_URL | URL base de la API externa | https://dummyjson.com |
| EXTERNAL_API_TIMEOUT_MS | Timeout en ms | 5000 |
| TAX_RATE | Impuesto aplicado al precio | 0.16 |
| LOW_STOCK_THRESHOLD | Limite para marcar bajo stock | 10 |

## Uso

Desarrollo:

```bash
npm run dev
```

Producción:

```bash
npm start
```

## Endpoint