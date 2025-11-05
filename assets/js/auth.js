function getCurrentUser() {
  try { return JSON.parse(localStorage.getItem('currentUser') || 'null'); } catch { return null; }
}

function requireAuth() {
  const user = getCurrentUser();
  if (!user) window.location.href = 'login.html';
}

function isAdmin() {
  const user = getCurrentUser();
  return !!(user && user.role === 'admin');
}

function requireAdminAuth() {
  if (!isAdmin()) {
    window.location.href = 'login.html';
  }
}

function logout(e) {
  e?.preventDefault();
  localStorage.removeItem('currentUser');
  window.location.href = 'index.html';
}

// Login
document.getElementById('login-form')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.target;
  const msg = document.getElementById('login-msg');
  msg.textContent = 'Entrando...';
  const data = { email: form.email.value, password: form.password.value };
  const res = await api.post('/auth/login', data);
  if (res.ok) {
    msg.textContent = 'Sucesso! Redirecionando...';
    setTimeout(() => window.location.href = 'dashboard.html', 600);
  } else {
    msg.textContent = res.message || 'Falha no login';
  }
});

// Signup
document.getElementById('signup-form')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.target;
  const msg = document.getElementById('signup-msg');
  msg.textContent = 'Cadastrando...';
  if (form.password.value !== form.confirm.value) {
    msg.textContent = 'As senhas não coincidem';
    return;
  }
  const data = { name: form.name.value, email: form.email.value, password: form.password.value };
  const res = await api.post('/auth/signup', data);
  if (res.ok) {
    msg.textContent = 'Conta criada! Redirecionando...';
    setTimeout(() => window.location.href = 'dashboard.html', 600);
  } else {
    msg.textContent = res.message || 'Falha no cadastro';
  }
});

async function loadClientSubscription() {
  const sub = await api.get('/subscriptions/me');
  document.getElementById('sub-status').textContent = sub.status || '-';
  document.getElementById('sub-plan').textContent = sub.plan || '-';
  document.getElementById('sub-renewal').textContent = sub.renewalDate || '-';

  document.getElementById('btn-renew')?.addEventListener('click', async () => {
    const plan = localStorage.getItem('selectedPlan') || sub.plan || 'monthly';
    await startCheckout(plan);
    alert('Checkout iniciado (placeholder).');
  });
  document.getElementById('btn-cancel')?.addEventListener('click', async () => {
    await api.post('/subscriptions/update', { status: 'cancelada' });
    alert('Assinatura cancelada (mock).');
    loadClientSubscription();
  });
  document.getElementById('btn-update-payment')?.addEventListener('click', async () => {
    alert('Atualização de pagamento via gateway (placeholder).');
  });
  document.getElementById('recurrence-toggle')?.addEventListener('change', async (e) => {
    await api.post('/subscriptions/update', { recurrence: e.target.checked });
    alert('Cobrança recorrente ' + (e.target.checked ? 'ativada' : 'desativada') + ' (mock).');
  });

  // Faturas mock
  const invoicesBody = document.getElementById('invoices-body');
  invoicesBody.innerHTML = '';
  const invoices = [
    { date: '01/10/2025', status: 'paga', amount: 'R$ 29,90', receipt: '#' },
    { date: '01/09/2025', status: 'paga', amount: 'R$ 29,90', receipt: '#' }
  ];
  invoices.forEach(i => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${i.date}</td><td>${i.status}</td><td>${i.amount}</td><td><a href="${i.receipt}">Baixar</a></td>`;
    invoicesBody.appendChild(tr);
  });
}

async function loadAdminData() {
  const m = await api.get('/admin/metrics');
  document.getElementById('sales-today').textContent = m.salesToday;
  document.getElementById('active-clients').textContent = m.activeClients;
  document.getElementById('mrr').textContent = `R$ ${m.mrr.toLocaleString('pt-BR')},00`;
  const ctx = document.getElementById('salesChart');
  if (ctx && window.Chart) {
    new Chart(ctx, { type: 'line', data: { labels: ['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'], datasets: [{ label: 'Vendas', data: m.salesSeries, borderColor: '#4f7cff' }] } });
  }
  const subs = await api.get('/admin/subscriptions');
  const body = document.getElementById('subs-body');
  body.innerHTML = '';
  subs.forEach(s => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${s.name}</td><td>${s.email}</td><td>${s.plan}</td><td>${s.status}</td><td>${s.renewalDate}</td>`;
    body.appendChild(tr);
  });
  document.getElementById('export-csv')?.addEventListener('click', () => {
    const rows = [['Cliente','Email','Plano','Status','Renova em'], ...subs.map(s => [s.name, s.email, s.plan, s.status, s.renewalDate])];
    const csv = rows.map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'assinaturas.csv'; a.click();
    URL.revokeObjectURL(url);
  });
}

// Expor funções no escopo global para uso em páginas
window.getCurrentUser = getCurrentUser;
window.requireAuth = requireAuth;
window.isAdmin = isAdmin;
window.requireAdminAuth = requireAdminAuth;
window.logout = logout;
window.loadClientSubscription = loadClientSubscription;
window.loadAdminData = loadAdminData;