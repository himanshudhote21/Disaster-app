// ── STORAGE HELPERS ──────────────────────────────────────────
function getAlerts() {
  return JSON.parse(localStorage.getItem('alerts') || '[]');
}
function saveAlerts(alerts) {
  localStorage.setItem('alerts', JSON.stringify(alerts));
}
function getUsers() {
  return JSON.parse(localStorage.getItem('users') || '[]');
}
function saveUsers(users) {
  localStorage.setItem('users', JSON.stringify(users));
}
function getCurrentUser() {
  return JSON.parse(localStorage.getItem('current_user') || 'null');
}
function getSosHistory() {
  return JSON.parse(localStorage.getItem('sos_history') || '[]');
}
function saveSosHistory(list) {
  localStorage.setItem('sos_history', JSON.stringify(list));
}

// ── HAVERSINE DISTANCE (km) ──────────────────────────────────
function distanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2)**2 +
    Math.cos(lat1*Math.PI/180) * Math.cos(lat2*Math.PI/180) * Math.sin(dLon/2)**2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}

// ── TOAST NOTIFICATION ───────────────────────────────────────
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

// ── NAV: update links based on login state ───────────────────
function updateNav() {
  const user = getCurrentUser();
  const authLinks = document.getElementById('auth-links');
  if (!authLinks) return;
  if (user) {
    authLinks.innerHTML = `
      <a href="profile.html">${user.name}</a>
      <a href="#" onclick="logout()">Logout</a>
    `;
  } else {
    authLinks.innerHTML = `
      <a href="login.html">Login</a>
      <a href="register.html">Register</a>
    `;
  }
}

function logout() {
  localStorage.removeItem('current_user');
  window.location.href = 'index.html';
}