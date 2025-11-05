const api = {
  async get(path) {
    if (window.APP_CONFIG.useMock) return mockGet(path);
    const res = await fetch(`${window.APP_CONFIG.apiBaseUrl}${path}`, { credentials: 'include' });
    return res.json();
  },
  async post(path, body) {
    if (window.APP_CONFIG.useMock) return mockPost(path, body);
    const res = await fetch(`${window.APP_CONFIG.apiBaseUrl}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(body)
    });
    return res.json();
  }
};

// Mock simples para navegação sem backend
function mockGet(path) {
  if (path === '/subscriptions/me') {
    const sub = JSON.parse(localStorage.getItem('mockSubscription') || 'null');
    return Promise.resolve(sub || { status: 'inativa', plan: '-', renewalDate: '-' });
  }
  if (path === '/admin/metrics') {
    return Promise.resolve({ salesToday: 7, activeClients: 128, mrr: 7990, salesSeries: [3,5,2,7,9,6,4] });
  }
  if (path === '/admin/subscriptions') {
    const users = JSON.parse(localStorage.getItem('mockUsers') || '[]');
    return Promise.resolve(users.map(u => ({ name: u.name, email: u.email, plan: u.plan || '-', status: u.status || 'inativa', renewalDate: u.renewalDate || '-' })));
  }
  return Promise.resolve({ ok: true });
}

function mockPost(path, body) {
  if (path === '/auth/login') {
    // Credenciais de administrador (mock)
    if (body.email === 'admin@hidensystems.com' && body.password === 'admin123') {
      const adminUser = { name: 'Administrador', email: body.email, role: 'admin' };
      localStorage.setItem('currentUser', JSON.stringify(adminUser));
      return Promise.resolve({ ok: true, user: adminUser });
    }
    const users = JSON.parse(localStorage.getItem('mockUsers') || '[]');
    const user = users.find(u => u.email === body.email && u.password === body.password);
    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
      return Promise.resolve({ ok: true, user });
    }
    return Promise.resolve({ ok: false, message: 'Credenciais inválidas' });
  }
  if (path === '/auth/signup') {
    const users = JSON.parse(localStorage.getItem('mockUsers') || '[]');
    users.push({ name: body.name, email: body.email, password: body.password, plan: localStorage.getItem('selectedPlan') || 'monthly', status: 'ativa', renewalDate: nextRenewal(localStorage.getItem('selectedPlan') || 'monthly') });
    localStorage.setItem('mockUsers', JSON.stringify(users));
    localStorage.setItem('currentUser', JSON.stringify(users[users.length - 1]));
    localStorage.setItem('mockSubscription', JSON.stringify({ status: 'ativa', plan: localStorage.getItem('selectedPlan') || 'monthly', renewalDate: nextRenewal(localStorage.getItem('selectedPlan') || 'monthly') }));
    return Promise.resolve({ ok: true });
  }
  if (path === '/subscriptions/update') {
    const sub = JSON.parse(localStorage.getItem('mockSubscription') || '{}');
    Object.assign(sub, body);
    localStorage.setItem('mockSubscription', JSON.stringify(sub));
    return Promise.resolve({ ok: true, sub });
  }
  if (path === '/payments/checkout') {
    return Promise.resolve({ ok: true, checkoutUrl: '#checkout-placeholder' });
  }
  return Promise.resolve({ ok: true });
}

function nextRenewal(planId) {
  const now = new Date();
  const addDays = planId === 'monthly' ? 30 : planId === 'quarterly' ? 90 : 365;
  const renewal = new Date(now.getTime() + addDays * 24 * 60 * 60 * 1000);
  return renewal.toLocaleDateString('pt-BR');
}