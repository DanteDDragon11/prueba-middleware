const axios = require('axios');
const { EXTERNAL_API_BASE_URL, EXTERNAL_API_TIMEOUT_MS } = require('../config/env');

// Cliente HTTP configurado con base URL y timeout
const httpClient = axios.create({
  baseURL: EXTERNAL_API_BASE_URL,
  timeout: EXTERNAL_API_TIMEOUT_MS,
});

async function searchProducts(query = 'phone') {
  try {
    const response = await httpClient.get('/products/search', {
      params: { q: query },
    });
    return response.data;

  } catch (error) {

    // Caso 1: La API tardó demasiado
    if (error.code === 'ECONNABORTED') {
      throw new Error('La API externa no respondió a tiempo (timeout)');
    }

    // Caso 2: La API respondió pero con error (404, 500, etc.)
    if (error.response) {
      throw new Error(`Error de la API externa: status ${error.response.status}`);
    }

    // Caso 3: Sin conexión, DNS caído, etc.
    throw new Error('No se pudo conectar con la API externa');
  }
}

module.exports = { searchProducts };