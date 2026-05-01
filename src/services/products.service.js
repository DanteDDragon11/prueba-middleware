const { searchProducts }    = require('../repositories/dummyjson.repository');
const { transformProducts } = require('../transformers/product.transformer');
const { TAX_RATE, LOW_STOCK_THRESHOLD } = require('../config/env');

function applyBusinessRules(product) {
  return {
    ...product,
    finalPrice: parseFloat((product.price * (1 + TAX_RATE)).toFixed(2)),
    isLowStock: product.stock < LOW_STOCK_THRESHOLD,
  };
}

async function getCatalogWithPricing(query = 'phone') {
  // Paso 1: Traer datos crudos de la API externa
  const rawData = await searchProducts(query);

  // Paso 2: Limpiar y extraer solo los campos que necesitamos
  const cleanProducts = transformProducts(rawData);

  // Paso 3: Aplicar impuesto e isLowStock
  const enrichedProducts = cleanProducts.map(applyBusinessRules);

  // Paso 4: Ordenar por finalPrice de mayor a menor
  enrichedProducts.sort((a, b) => b.finalPrice - a.finalPrice);

  return enrichedProducts;
}

module.exports = { getCatalogWithPricing };