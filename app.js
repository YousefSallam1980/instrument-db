/* Instrument DB - frontend
 * Token lives in memory only. Every API call is a POST with the token in the body.
 * Every visible string comes from I18N below.
 */
'use strict';

var CONFIG = {
  clientId: '118328281080-agh9snkhm9qcembt8ggatqph10g90r27.apps.googleusercontent.com',
  apiUrl: 'https://script.google.com/macros/s/AKfycbw6ypiCQqNqfcjXqNFlXCnQiY4KVWekPCLPVLxKRgwakbjmLyFrW-ysjQvG6hR5Nw14/exec',
  appVersion: '1.0.0-m2'
};

var I18N = {
  ar: {
    dir: 'rtl', lang: 'ar',
    brand: 'قاعدة بيانات الأجهزة', brandSub: 'إدارة أجهزة المساحة',
    signinTitle: 'تسجيل الدخول',
    signinSub: 'ادخل بحساب Google المسجل عند المدير. مفيش تسجيل ذاتي.',
    signedInAs: 'مسجل الدخول',
    roleAdmin: 'مدير', roleLeader: 'قائد فريق',
    signOut: 'تسجيل الخروج',
    myDevices: 'أجهزتي', openProject: 'المشروع', storeAvailable: 'متاح في المخزن',
    noDevices: 'مفيش أجهزة في مشروعك.',
    assetTag: 'رقم الملصق', serial: 'السيريال', type: 'النوع', maker: 'الشركة', model: 'الموديل',
    status: 'الحالة', holder: 'الحيازة', lastCal: 'آخر معايرة', nextCal: 'المعايرة القادمة',
    notes: 'ملاحظات', contract: 'العقد', purchase: 'تاريخ الشراء', warranty: 'نهاية الضمان',
    back: 'رجوع', details: 'تفاصيل الجهاز', calibrations: 'سجل المعايرات',
    newCalibration: 'تسجيل معايرة', sendToVendor: 'إرسال للوكالة',
    certNumber: 'رقم الشهادة', calDate: 'تاريخ المعايرة', nextDate: 'المعايرة القادمة',
    vendor: 'الوكالة', sentDate: 'تاريخ الخروج للوكالة', receiptDate: 'تاريخ استلام الإيصال',
    deliveryDate: 'تاريخ الاستلام من الوكالة', maintenance: 'فيه صيانة؟', yes: 'نعم', no: 'لا',
    cost: 'تكلفة الصيانة', currency: 'العملة', maintNotes: 'ملاحظات الصيانة',
    certificate: 'صورة الشهادة (JPG أو PNG أو PDF حتى 5 ميجا)',
    save: 'حفظ', saving: 'جاري الحفظ...', cancel: 'إلغاء',
    latinOnly: 'هذا الحقل بالإنجليزي فقط (حروف لاتينية).',
    required: 'مطلوب.', badDate: 'التاريخ لازم يكون yyyy-mm-dd.',
    nextAfterCal: 'تاريخ المعايرة القادمة لازم يكون بعد تاريخ المعايرة.',
    saved: 'اتسجلت المعايرة.',
    stateNone: 'غير مسجلة', stateOk: 'سارية', stateDue30: 'بعد ٣٠ يوم', stateDue60: 'بعد ٦٠ يوم', stateOverdue: 'فاتت',
    stActive: 'شغال', stInTransit: 'في التحويل', stInCalibration: 'عند الوكالة', stRetired: 'خارج الخدمة',
    voided: 'ملغاة', days: 'يوم',
    authRequired: 'محتاج تسجيل دخول.', notAuthorized: 'غير مصرح لك بالدخول.',
    userInactive: 'حسابك موقوف.', network: 'مشكلة في الاتصال. جرّب تاني.',
    generic: 'حصل خطأ.', noOpenProject: 'مش عندك مشروع مفتوح، بتشوف الأرشيف فقط.',
    forbidden: 'العملية دي مش مسموحة لحسابك.', fileTooBig: 'الملف أكبر من ٥ ميجا.',
    footer: 'الإصدار'
  },
  en: {
    dir: 'ltr', lang: 'en',
    brand: 'Instrument DB', brandSub: 'Survey instrument management',
    signinTitle: 'Sign in',
    signinSub: 'Use the Google account your manager registered. There is no self sign-up.',
    signedInAs: 'Signed in',
    roleAdmin: 'Admin', roleLeader: 'Team leader',
    signOut: 'Sign out',
    myDevices: 'My devices', openProject: 'Project', storeAvailable: 'Available in store',
    noDevices: 'No devices in your project.',
    assetTag: 'Asset tag', serial: 'Serial', type: 'Type', maker: 'Manufacturer', model: 'Model',
    status: 'Status', holder: 'Holder', lastCal: 'Last calibration', nextCal: 'Next calibration',
    notes: 'Notes', contract: 'Contract', purchase: 'Purchase date', warranty: 'Warranty end',
    back: 'Back', details: 'Device detail', calibrations: 'Calibration history',
    newCalibration: 'Record calibration', sendToVendor: 'Send to vendor',
    certNumber: 'Certificate number', calDate: 'Calibration date', nextDate: 'Next calibration',
    vendor: 'Vendor', sentDate: 'Sent date', receiptDate: 'Receipt date',
    deliveryDate: 'Delivery date', maintenance: 'Had maintenance?', yes: 'Yes', no: 'No',
    cost: 'Maintenance cost', currency: 'Currency', maintNotes: 'Maintenance notes',
    certificate: 'Certificate image (JPG, PNG or PDF up to 5 MB)',
    save: 'Save', saving: 'Saving...', cancel: 'Cancel',
    latinOnly: 'This field accepts Latin characters only.',
    required: 'Required.', badDate: 'Date must be yyyy-mm-dd.',
    nextAfterCal: 'Next calibration must be after the calibration date.',
    saved: 'Calibration recorded.',
    stateNone: 'Not recorded', stateOk: 'Valid', stateDue30: 'Due in 30 days', stateDue60: 'Due in 60 days', stateOverdue: 'Overdue',
    stActive: 'Active', stInTransit: 'In transit', stInCalibration: 'At vendor', stRetired: 'Retired',
    voided: 'Voided', days: 'days',
    authRequired: 'Sign-in required.', notAuthorized: 'You are not authorised to sign in.',
    userInactive: 'Your account is suspended.', network: 'Connection problem. Try again.',
    generic: 'Something went wrong.', noOpenProject: 'You have no open project; archive only.',
    forbidden: 'Your account cannot do this.', fileTooBig: 'The file is larger than 5 MB.',
    footer: 'Version'
  }
};

var state = { token: null, user: null, lang: 'ar', theme: 'light', devices: [], device: null, calibrations: [], view: 'list', busy: false };

function t(key) {
  var table = I18N[state.lang] || I18N.ar;
  return Object.prototype.hasOwnProperty.call(table, key) ? table[key] : key;
}

function el(id) { return document.getElementById(id); }

function clear(node) { while (node && node.firstChild) node.removeChild(node.firstChild); }

function make(tag, cls, text) {
  var n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined && text !== null) n.textContent = String(text);
  return n;
}

function applyLang(lang) {
  state.lang = lang;
  var html = document.documentElement;
  html.lang = I18N[lang].lang;
  html.dir = I18N[lang].dir;
  el('brand').firstChild.nodeValue = t('brand') + ' ';
  el('brandSub').textContent = t('brandSub');
  el('signinTitle').textContent = t('signinTitle');
  el('signinSub').textContent = t('signinSub');
  el('langBtn').textContent = lang === 'ar' ? 'EN' : 'ع';
  el('signOutBtn').textContent = t('signOut');
  el('footer').textContent = t('footer') + ' ' + CONFIG.appVersion;
  if (state.user) {
    renderUser();
    if (state.view === 'detail' && state.device) renderDetail();
    else renderList();
  }
  try { localStorage.setItem('instrumentdb.lang', lang); } catch (e) {}
}

function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  el('themeBtn').textContent = theme === 'dark' ? '☀' : '☾';
  try { localStorage.setItem('instrumentdb.theme', theme); } catch (e) {}
}

function renderUser() {
  var u = state.user;
  clear(el('whoami'));
  el('whoami').appendChild(make('span', '', t('signedInAs') + ': '));
  el('whoami').appendChild(make('b', '', u.email));
  el('roleBadge').textContent = u.role === 'Admin' ? t('roleAdmin') : t('roleLeader');
  el('signinCard').classList.add('hidden');
  el('appCard').classList.remove('hidden');
  el('workArea').classList.remove('hidden');
}

function showError(message) {
  var box = el('signinMsg');
  box.textContent = message;
  box.classList.remove('hidden');
}

function clearError() { el('signinMsg').classList.add('hidden'); }

function errorText(code) {
  if (code === 'NOT_AUTHORIZED') return t('notAuthorized');
  if (code === 'FORBIDDEN') return t('forbidden');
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

/* ---------------------------------- shell --------------------------------- */

function afterSignIn(credential) {
  state.token = credential;
  clearError();
  api('whoami', {}).then(function (res) {
    if (res && res.ok) {
      state.user = { email: res.data.email, role: res.data.role, openProject: res.data.openProject };
      renderUser();
      loadDevices();
    } else {
      state.token = null;
      showError(errorText(res && res.code));
    }
  });
}

function signOut() {
  state.token = null;
  state.user = null;
  state.devices = [];
  state.device = null;
  state.view = 'list';
  el('appCard').classList.add('hidden');
  el('workArea').classList.add('hidden');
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

/* ------------------------------- device list ------------------------------ */

function stateLabel(device) {
  if (device.Status === 'Retired') return t('stRetired');
  if (device.Status === 'InTransit') return t('stInTransit');
  if (device.Status === 'InCalibration') return t('stInCalibration');
  return t('stActive');
}

function calLabel(device) {
  var map = { none: 'stateNone', ok: 'stateOk', due30: 'stateDue30', due60: 'stateDue60', overdue: 'stateOverdue' };
  var text = t(map[device.calibrationState] || 'stateNone');
  if (device.calibrationState === 'due30' || device.calibrationState === 'due60') {
    return text + ' (' + device.calibrationDays + ' ' + t('days') + ')';
  }
  if (device.calibrationState === 'overdue') {
    return text + ' (' + Math.abs(device.calibrationDays) + ' ' + t('days') + ')';
  }
  return text;
}

function calClass(device) {
  if (device.calibrationState === 'overdue') return 'chip danger';
  if (device.calibrationState === 'due30' || device.calibrationState === 'due60') return 'chip warn';
  if (device.calibrationState === 'ok') return 'chip ok';
  return 'chip';
}

function loadDevices() {
  el('listMsg').textContent = '';
  api('device.list', {}).then(function (res) {
    if (!res || !res.ok) { el('listMsg').textContent = errorText(res && res.code); return; }
    state.devices = res.data.devices || [];
    state.storeAvailable = res.data.storeAvailable || 0;
    state.project = res.data.project;
    state.view = 'list';
    renderList();
  });
}

function renderList() {
  el('detailCard').classList.add('hidden');
  el('listCard').classList.remove('hidden');
  el('listTitle').textContent = t('myDevices');
  var sub = el('listSub');
  clear(sub);
  if (state.project) {
    sub.appendChild(make('span', '', t('openProject') + ': ' + state.project.ProjectName + ' (' + state.project.ProjectID + ')'));
  }
  if (state.storeAvailable) {
    sub.appendChild(make('span', 'chip', t('storeAvailable') + ': ' + state.storeAvailable));
  }
  var body = el('listBody');
  clear(body);
  if (!state.devices.length) {
    body.appendChild(make('p', 'sub', t('noDevices')));
    return;
  }
  var table = make('table', 'grid');
  var thead = make('thead');
  var hr = make('tr');
  ['assetTag', 'model', 'serial', 'status', 'nextCal'].forEach(function (k) {
    hr.appendChild(make('th', '', t(k)));
  });
  thead.appendChild(hr);
  table.appendChild(thead);
  var tbody = make('tbody');
  state.devices.forEach(function (d) {
    var tr = make('tr', 'rowlink');
    tr.appendChild(make('td', '', d.AssetTag || d.DeviceID));
    tr.appendChild(make('td', '', (d.Manufacturer ? d.Manufacturer + ' ' : '') + (d.Model || '')));
    tr.appendChild(make('td', 'mono', d.SerialNumber));
    tr.appendChild(make('td', '', stateLabel(d)));
    var td = make('td');
    td.appendChild(make('span', calClass(d), calLabel(d)));
    tr.appendChild(td);
    tr.addEventListener('click', function () { openDevice(d.DeviceID); });
    tbody.appendChild(tr);
  });
  table.appendChild(tbody);
  body.appendChild(table);
}

/* ------------------------------ device detail ----------------------------- */

function openDevice(deviceId) {
  api('device.get', { DeviceID: deviceId }).then(function (res) {
    if (!res || !res.ok) { el('listMsg').textContent = errorText(res && res.code); return; }
    state.device = res.data.device;
    state.calibrations = res.data.calibrations || [];
    state.view = 'detail';
    renderDetail();
  });
}

function fieldRow(labelKey, value) {
  var row = make('div', 'field');
  row.appendChild(make('span', 'k', t(labelKey)));
  var v = make('span', 'v');
  v.setAttribute('dir', 'auto');
  v.textContent = value === '' || value === null || value === undefined ? '—' : String(value);
  row.appendChild(v);
  return row;
}

function renderDetail() {
  var d = state.device;
  el('listCard').classList.add('hidden');
  el('detailCard').classList.remove('hidden');
  el('detailTitle').textContent = t('details') + ' — ' + (d.AssetTag || d.DeviceID);
  var body = el('detailBody');
  clear(body);

  var grid = make('div', 'fields');
  grid.appendChild(fieldRow('assetTag', d.AssetTag));
  grid.appendChild(fieldRow('serial', d.SerialNumber));
  grid.appendChild(fieldRow('type', d.DeviceType));
  grid.appendChild(fieldRow('maker', d.Manufacturer));
  grid.appendChild(fieldRow('model', d.Model));
  grid.appendChild(fieldRow('status', stateLabel(d)));
  grid.appendChild(fieldRow('nextCal', d.NextCalibrationDate));
  grid.appendChild(fieldRow('lastCal', d.LastCalibrationDate));
  grid.appendChild(fieldRow('contract', d.ContractID));
  grid.appendChild(fieldRow('notes', d.Notes));
  body.appendChild(grid);

  var chips = make('div', 'row');
  chips.appendChild(make('span', calClass(d), calLabel(d)));
  body.appendChild(chips);

  body.appendChild(make('h3', '', t('calibrations')));
  if (!state.calibrations.length) {
    body.appendChild(make('p', 'sub', t('stateNone')));
  } else {
    var table = make('table', 'grid');
    var thead = make('thead');
    var hr = make('tr');
    ['certNumber', 'calDate', 'nextDate', 'vendor', 'maintenance', 'notes'].forEach(function (k) {
      hr.appendChild(make('th', '', t(k)));
    });
    thead.appendChild(hr);
    table.appendChild(thead);
    var tbody = make('tbody');
    state.calibrations.forEach(function (c) {
      var tr = make('tr');
      tr.appendChild(make('td', 'mono', c.CertificateNumber));
      tr.appendChild(make('td', 'mono', c.CalibrationDate));
      tr.appendChild(make('td', 'mono', c.NextCalibrationDate));
      tr.appendChild(make('td', '', c.Vendor));
      tr.appendChild(make('td', '', c.HadMaintenance === 'Y' ? (c.MaintenanceCost + ' ' + (c.MaintenanceCurrency || '')) : t('no')));
      var notes = make('td');
      notes.setAttribute('dir', 'auto');
      notes.textContent = c.Voided === 'TRUE' ? t('voided') + ' — ' + (c.VoidReason || '') : (c.MaintenanceNotes || '');
      tr.appendChild(notes);
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    body.appendChild(table);
  }

  var actions = make('div', 'row');
  var back = make('button', 'ghost', t('back'));
  back.type = 'button';
  back.addEventListener('click', function () { state.view = 'list'; renderList(); });
  actions.appendChild(back);
  var add = make('button', 'primary', t('newCalibration'));
  add.type = 'button';
  add.addEventListener('click', function () { openCalibrationForm(); });
  actions.appendChild(add);
  body.appendChild(actions);

  el('calCard').classList.add('hidden');
}

/* ----------------------------- calibration form --------------------------- */

var calDraft = null;

function latinOnly(value) { return /^[\x20-\x7E]*$/.test(value); }

function dateOk(value) { return /^\d{4}-\d{2}-\d{2}$/.test(value); }

function openCalibrationForm() {
  calDraft = {};
  el('calCard').classList.remove('hidden');
  el('calTitle').textContent = t('newCalibration');
  var body = el('calBody');
  clear(body);
  el('calMsg').textContent = '';
  el('calMsg').className = 'msg hidden';

  function input(key, type, latin) {
    var wrap = make('label', 'field vertical');
    wrap.appendChild(make('span', 'k', t(key)));
    var inp = make('input', '');
    inp.type = type || 'text';
    if (type === 'date') inp.placeholder = 'yyyy-mm-dd';
    inp.dataset.key = key;
    inp.dataset.latin = latin ? '1' : '0';
    wrap.appendChild(inp);
    body.appendChild(wrap);
    return inp;
  }

  var cert = input('certNumber', 'text', true);
  var calDate = input('calDate', 'date', false);
  var nextDate = input('nextDate', 'date', false);
  var vendor = input('vendor', 'text', true);
  var sentDate = input('sentDate', 'date', false);
  var receiptDate = input('receiptDate', 'date', false);
  var deliveryDate = input('deliveryDate', 'date', false);

  var maintWrap = make('label', 'field vertical');
  maintWrap.appendChild(make('span', 'k', t('maintenance')));
  var maint = make('select', '');
  maint.dataset.key = 'HadMaintenance';
  var optN = make('option', '', t('no')); optN.value = 'N';
  var optY = make('option', '', t('yes')); optY.value = 'Y';
  maint.appendChild(optN); maint.appendChild(optY);
  maintWrap.appendChild(maint);
  body.appendChild(maintWrap);

  var cost = input('cost', 'number', false);
  var maintNotes = input('maintNotes', 'text', false);

  var fileWrap = make('label', 'field vertical');
  fileWrap.appendChild(make('span', 'k', t('certificate')));
  var file = make('input', '');
  file.type = 'file';
  file.accept = 'image/jpeg,image/png,application/pdf';
  file.dataset.key = 'file';
  fileWrap.appendChild(file);
  body.appendChild(fileWrap);

  cost.disabled = true;
  maint.addEventListener('change', function () { cost.disabled = maint.value !== 'Y'; });

  var actions = make('div', 'row');
  var save = make('button', 'primary', t('save'));
  save.type = 'button';
  var cancel = make('button', 'ghost', t('cancel'));
  cancel.type = 'button';
  cancel.addEventListener('click', function () { el('calCard').classList.add('hidden'); });
  actions.appendChild(save);
  actions.appendChild(cancel);
  body.appendChild(actions);

  save.addEventListener('click', function () {
    var msg = el('calMsg');
    msg.className = 'msg error';
    var payload = { DeviceID: state.device.DeviceID, HadMaintenance: maint.value };

    var latinFields = [[cert, 'certNumber'], [vendor, 'vendor']];
    for (var i = 0; i < latinFields.length; i++) {
      var value = latinFields[i][0].value.trim();
      if (value && !latinOnly(value)) { msg.textContent = t('latinOnly') + ' (' + t(latinFields[i][1]) + ')'; return; }
      payload[latinFields[i][1] === 'certNumber' ? 'CertificateNumber' : 'Vendor'] = value;
    }
    if (!payload.CertificateNumber) { msg.textContent = t('required') + ' (' + t('certNumber') + ')'; return; }

    var dates = [[calDate, 'CalibrationDate'], [nextDate, 'NextCalibrationDate'], [sentDate, 'SentDate'], [receiptDate, 'ReceiptDate'], [deliveryDate, 'DeliveryDate']];
    for (var j = 0; j < dates.length; j++) {
      var dv = dates[j][0].value.trim();
      if (!dv) continue;
      if (!dateOk(dv)) { msg.textContent = t('badDate'); return; }
      payload[dates[j][1]] = dv;
    }
    if (!payload.CalibrationDate) { msg.textContent = t('required') + ' (' + t('calDate') + ')'; return; }
    if (!payload.NextCalibrationDate) { msg.textContent = t('required') + ' (' + t('nextDate') + ')'; return; }
    if (payload.NextCalibrationDate <= payload.CalibrationDate) { msg.textContent = t('nextAfterCal'); return; }

    if (maint.value === 'Y') {
      var costValue = Number(cost.value);
      if (!(costValue > 0)) { msg.textContent = t('required') + ' (' + t('cost') + ')'; return; }
      payload.MaintenanceCost = costValue;
    }
    var notesValue = maintNotes.value.trim();
    if (notesValue) payload.MaintenanceNotes = notesValue;

    var finish = function () {
      payload.IdempotencyKey = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : String(Date.now()) + Math.random();
      save.disabled = true;
      save.textContent = t('saving');
      api('calibration.record', payload).then(function (res) {
        save.disabled = false;
        save.textContent = t('save');
        if (res && res.ok) {
          msg.className = 'msg ok';
          msg.textContent = t('saved');
          openDevice(state.device.DeviceID);
          setTimeout(function () { el('calMsg').textContent = t('saved'); el('calMsg').className = 'msg ok'; }, 50);
        } else {
          msg.className = 'msg error';
          msg.textContent = errorText(res && res.code);
        }
      });
    };

    var chosen = file.files && file.files[0];
    if (!chosen) { finish(); return; }
    if (chosen.size > 5 * 1024 * 1024) { msg.textContent = t('fileTooBig'); return; }
    var reader = new FileReader();
    reader.onload = function () {
      var result = String(reader.result || '');
      var comma = result.indexOf(',');
      payload.CertificateBase64 = comma >= 0 ? result.slice(comma + 1) : result;
      payload.CertificateMimeType = chosen.type;
      payload.CertificateFileName = chosen.name;
      finish();
    };
    reader.onerror = function () { msg.textContent = t('generic'); };
    reader.readAsDataURL(chosen);
  });
}

/* ----------------------------------- boot --------------------------------- */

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
