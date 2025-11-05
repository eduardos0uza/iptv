document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  navToggle?.addEventListener('click', () => {
    nav?.classList.toggle('open');
  });

  // Seleção de planos -> direciona para login/cadastro ou checkout
  document.querySelectorAll('.select-plan').forEach(btn => {
    btn.addEventListener('click', () => {
      const planId = btn.getAttribute('data-plan-id');
      const user = getCurrentUser();
      if (!user) {
        // Guardar plano escolhido e enviar para cadastro/login
        localStorage.setItem('selectedPlan', planId || 'monthly');
        window.location.href = 'signup.html';
      } else {
        startCheckout(planId || 'monthly');
      }
    });
  });

  // Pagamento PIX
  document.querySelectorAll('.pay-pix').forEach(btn => {
    btn.addEventListener('click', () => {
      const planId = btn.getAttribute('data-plan-id') || 'monthly';
      startPixPayment(planId);
    });
  });

  // Modal PIX: copiar e fechar
  document.getElementById('copy-pix')?.addEventListener('click', () => {
    const ta = document.getElementById('pix-code');
    ta.select();
    document.execCommand('copy');
  });
  document.getElementById('close-pix')?.addEventListener('click', () => {
    document.getElementById('pix-modal')?.setAttribute('hidden', '');
  });
});