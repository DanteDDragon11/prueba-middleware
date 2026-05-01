const { getCatalogWithPricing } = require('../services/products.service');

async function getProducts(req, res, next) {
  try {
    const query = req.query.q || 'phone';
    const products = await getCatalogWithPricing(query);

    res.json({
      success: true,
      total:   products.length,
      data:    products,
    });

  } catch (error) {
    // Pasa el error al middleware global, no lo manejamos aquí
    next(error);
  }
}

module.exports = { getProducts };