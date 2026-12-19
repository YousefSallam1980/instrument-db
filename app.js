/* Instrument DB - frontend
 * Token lives in memory only. Every API call is a POST with the token in the body.
 * Every visible string comes from I18N below.
 */
'use strict';

var CONFIG = {
  clientId: '118328281080-agh9snkhm9qcembt8ggatqph10g90r27.apps.googleusercontent.com',
  apiUrl: 'https://script.google.com/macros/s/AKfycbw6ypiCQqNqfcjXqNFlXCnQiY4KVWekPCLPVLxKRgwakbjmLyFrW-ysjQvG6hR5Nw14/exec',
  appVersion: '1.0.0-m1'
};

var I18N = {
  ar: {
    dir: 'rtl', lang: 'ar',
    brand: 'قاعدة بيانات الأجهزة', brandSub: 'إدارة أجهزة المساحة',
    signinTitle: 'تسجيل الدخول',
    signinSub: 'ادخل بحساب Google المسجل عند المدير. مفيش تسجيل ذاتي.',
    signinHint: 'لو الحساب مش مسجل هيظهرلك إن الدخول غير مصرح.',
    signedInAs: 'مسجل الدخول',
    roleAdmin: 'مدير', roleLeader: 'قائد فريق',
    signOut: 'تسجيل الخروج',
    shellNote: 'الشاشات جاية في الخطوة الجاية: أجهزتي، تفاصيل الجهاز، تسجيل معايرة.',
    footer: 'الإصدار',
    authRequired: 'محتاج تسجيل دخول.', notAuthorized: 'غير مصرح لك بالدخول.',
    userInactive: 'حسابك موقوف.', network: 'مشكلة في الاتصال. جرّب تاني.',
    generic: 'حصل خطأ.',
    langBtn: 'EN', themeBtn: '◐'
  },
  en: {
    dir: 'ltr', lang: 'en',
    brand: 'Instrument DB', brandSub: 'Survey instrument management',
    signinTitle: 'Sign in',
    signinSub: 'Use the Google account your manager registered. There is no self sign-up.',
    signinHint: 'An account that is not registered will be refused.',
    signedInAs: 'Signed in',
    roleAdmin: 'Admin', roleLeader: 'Team leader',
    signOut: 'Sign out',
    shellNote: 'Next: my devices, device detail, and the calibration form.',
    footer: 'Version',
    authRequired: 'Sign-in required.', notAuthorized: 'You are not authorised to sign in.',
    userInactive: 'Your account is suspended.', network: 'Connection problem. Try again.',
    generic: 'Something went wrong.',
    langBtn: 'ع', themeBtn: '◐'
  }
};

var state = { token: null, user: null, lang: 'ar', theme: 'light' };

function t(key) {
  var table = I18N[state.lang] || I18N.ar;
  return Object.prototype.hasOwnProperty.call(table, key) ? table[key] : key;
}

function el(id) { return document.getElementById(id); }

function applyLang(lang) {
  state.lang = lang;
  var html = document.documentElement;
  html.lang = I18N[lang].lang;
  html.dir = I18N[lang].dir;
  el('brand').firstChild.nodeValue = t('brand') + ' ';
  el('brandSub').textContent = t('brandSub');
  el('signinTitle').textContent = t('signinTitle');
  el('signinSub').textContent = t('signinSub');
  el('langBtn').textContent = t('langBtn');
  el('signOutBtn').textContent = t('signOut');
  el('shellNote').textContent = t('shellNote');
  el('footer').textContent = t('footer') + ' ' + CONFIG.appVersion;
  if (state.user) renderUser();
  try { localStorage.setItem('instrumentdb.lang', lang); } catch (e) {}
}

function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  el('themeBtn').textContent = theme === 'dark' ? '☀' : '☾';
  el('themeBtn').setAttribute('aria-label', theme === 'dark' ? 'Light' : 'Dark');
  try { localStorage.setItem('instrumentdb.theme', theme); } catch (e) {}
}

function renderUser() {
  var u = state.user;
  el('whoami').innerHTML = '';
  var label = document.createElement('span');
  label.textContent = t('signedInAs') + ': ';
  var b = document.createElement('b');
  b.textContent = u.email;
  el('whoami').appendChild(label);
  el('whoami').appendChild(b);
  el('roleBadge').textContent = u.role === 'Admin' ? t('roleAdmin') : t('roleLeader');
  el('signinCard').classList.add('hidden');
  el('appCard').classList.remove('hidden');
}

function showError(message) {
  var box = el('signinMsg');
  box.textContent = message;
  box.classList.remove('hidden');
}

function clearError() { el('signinMsg').classList.add('hidden'); }

function errorText(code) {
  if (code === 'NOT_AUTHORIZED' || code === 'FORBIDDEN') return t('notAuthorized');
  if (code === 'USER_INACTIVE') return t('userInactive');
  if (code === 'AUTH_REQUIRED' || code === 'TOKEN_REJECTED' || code === 'TOKEN_EXPIRED') return t('authRequired');
  if (code === 'NETWORK') return t('network');
  return t('generic') + ' (' + code + ')';
}

/** One POST, token in the body, response is always JSON with ok/code. */
function api(action, payload) {
  var body = JSON.stringify({
    idToken: state.token, action: action, payload: payload || {}, appVersion: CONFIG.appVersion
  });
  return fetch(CONFIG.apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: body,
    redirect: 'follow'
  }).then(function (res) { return res.json(); }).catch(function () {
    return { ok: false, code: 'NETWORK' };
  });
}

function afterSignIn(credential) {
  state.token = credential;
  clearError();
  api('whoami', {}).then(function (res) {
    if (res && res.ok) {
      state.user = { email: res.data.email, role: res.data.role, openProject: res.data.openProject };
      renderUser();
    } else {
      state.token = null;
      showError(errorText(res && res.code));
    }
  });
}

function signOut() {
  state.token = null;
  state.user = null;
  el('appCard').classList.add('hidden');
  el('signinCard').classList.remove('hidden');
  if (window.google && google.accounts && google.accounts.id) {
    google.accounts.id.disableAutoSelect();
    renderGoogleButton();
  }
}

function renderGoogleButton() {
  if (!window.google || !google.accounts || !google.accounts.id) return;
  google.accounts.id.initialize({
    client_id: CONFIG.clientId,
    callback: function (response) { afterSignIn(response.credential); },
    auto_select: false,
    ux_mode: 'popup'
  });
  google.accounts.id.renderButton(el('gsi'), {
    theme: state.theme === 'dark' ? 'filled_black' : 'outline',
    size: 'large',
    text: 'signin_with',
    locale: state.lang === 'ar' ? 'ar' : 'en'
  });
}

function boot() {
  var lang = 'ar';
  var theme = 'light';
  try {
    var savedLang = localStorage.getItem('instrumentdb.lang');
    var savedTheme = localStorage.getItem('instrumentdb.theme');
    if (savedLang === 'ar' || savedLang === 'en') lang = savedLang;
    if (savedTheme === 'dark' || savedTheme === 'light') theme = savedTheme;
    else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) theme = 'dark';
  } catch (e) {}
  applyTheme(theme);
  applyLang(lang);

  el('langBtn').addEventListener('click', function () {
    applyLang(state.lang === 'ar' ? 'en' : 'ar');
    if (!state.user) renderGoogleButton();
  });
  el('themeBtn').addEventListener('click', function () {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    if (!state.user) renderGoogleButton();
  });
  el('signOutBtn').addEventListener('click', signOut);

  var tries = 0;
  var timer = setInterval(function () {
    tries++;
    if (window.google && google.accounts && google.accounts.id) {
      clearInterval(timer);
      renderGoogleButton();
    } else if (tries > 40) {
      clearInterval(timer);
      showError(t('generic'));
    }
  }, 250);
}

document.addEventListener('DOMContentLoaded', boot);
