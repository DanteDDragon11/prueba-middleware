function transformProduct(rawProduct) {
  return {
    id:       rawProduct.id       ?? null,
    title:    rawProduct.title    ?? 'Sin título',
    price:    rawProduct.price    ?? 0,
    stock:    rawProduct.stock    ?? 0,
    brand:    rawProduct.brand    ?? 'Sin marca',
    category: rawProduct.category ?? 'Sin categoría',
  };
}

function transformProducts(rawData) {
  const products = rawData?.products;

  // Si la API devuelve un formato inesperado, lanzamos error claro
  if (!Array.isArray(products)) {
    throw new Error('El formato de respuesta de la API externa es inesperado');
  }

  return products.map(transformProduct);
}

module.exports = { transformProducts };