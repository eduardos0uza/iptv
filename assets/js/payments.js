async function startCheckout(planId) {
  // Placeholder de integração com gateways
  // Em produção, crie uma preferência/session no backend e redirecione para o checkout do gateway
  const res = await api.post('/payments/checkout', { planId });
  if (res.checkoutUrl) {
    // Para Mercado Pago/PagSeguro, use a URL retornada do backend
    window.location.href = res.checkoutUrl;
  } else {
    alert('Checkout indisponível (placeholder). Configure o backend.');
  }
}

function buildPixCode(planId) {
  const key = window.APP_CONFIG.paymentGateways.pix.key;
  const amount = planId === 'monthly' ? '29.90' : planId === 'quarterly' ? '79.90' : '249.90';
  const desc = `HidenSystems IPTV - ${planId}`;
  // Código simplificado para demonstração (não é EMVCo oficial)
  return `PIX;KEY=${key};AMOUNT=${amount};DESC=${desc};TS=${Date.now()}`;
}

function startPixPayment(planId) {
  const modal = document.getElementById('pix-modal');
  const codeEl = document.getElementById('pix-code');
  const qrEl = document.getElementById('pix-qr');
  const code = buildPixCode(planId);
  if (codeEl && qrEl && modal) {
    codeEl.value = code;
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(code)}`;
    qrEl.src = qrUrl;
    qrEl.onerror = () => { qrEl.style.display = 'none'; };
    modal.removeAttribute('hidden');
  } else {
    alert(code);
  }
}