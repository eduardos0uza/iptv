// Configurações de ambiente (ajuste para o seu backend)
window.APP_CONFIG = {
  apiBaseUrl: 'http://localhost:3000', // Endpoint do backend a ser implementado
  useMock: true, // true: usa mock local; false: faz chamadas reais
  paymentGateways: {
    mercadoPago: { publicKey: 'SUA_CHAVE_PUBLICA', enabled: false },
    pagSeguro: { sessionId: 'SUA_SESSION_ID', enabled: false },
    pix: { key: 'chave-pix@hidensystems.com', enabled: true }
  }
};