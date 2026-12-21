/* Instrument DB - frontend
 * Token lives in memory only. Every API call is a POST with the token in the body.
 * Every visible string comes from I18N below.
 */
'use strict';

var CONFIG = {
  clientId: '118328281080-agh9snkhm9qcembt8ggatqph10g90r27.apps.googleusercontent.com',
  apiUrl: 'https://script.google.com/macros/s/AKfycbxKV_-H6FUFjbb_UEazRMUAnnVEJw9Ij0PI3iHP8JIlN2YtyH2dLdaJSwlYr86xavPv/exec',
  appVersion: '1.0.0-m37'
};

var I18N = {
  ar: {
    dir: 'rtl', lang: 'ar',
    brand: 'قاعدة بيانات الأجهزة', brandSub: 'إدارة أجهزة المساحة',
    signinTitle: 'تسجيل الدخول',
    signinSub: 'ادخل بحساب Google المسجل عند المدير. مفيش تسجيل ذاتي.',
    signedInAs: 'مسجل الدخول', roleAdmin: 'مدير', roleLeader: 'قائد فريق', signOut: 'تسجيل الخروج',
    navDevices: 'أجهزتي', navAllDevices: 'كل الأجهزة', navProjects: 'المشاريع',
    navTransfers: 'التحويلات', navMovement: 'سجل الحركة', navAudit: 'سجل العمليات',
    navUpcoming: 'المعايرة القادمة',
    myDevices: 'أجهزتي', allDevices: 'كل الأجهزة', openProject: 'المشروع',
    storeAvailable: 'متاح في المخزن', noDevices: 'مفيش أجهزة.',
    serial: 'السيريال', type: 'النوع', maker: 'المصنّع', model: 'الموديل', company: 'الشركة', companyNone: 'غير محددة', companySet: 'الشركة',
    loading: 'جاري التحميل…', refreshing: 'تحديث…',
    status: 'الحالة', holder: 'الحيازة', lastCal: 'آخر معايرة', nextCal: 'المعايرة القادمة',
    notes: 'ملاحظات', contract: 'العقد', project: 'المشروع', projectName: 'اسم المشروع',
    back: 'رجوع', details: 'تفاصيل الجهاز', calibrations: 'سجل المعايرات',
    newCalibration: 'تسجيل معايرة',
    certNumber: 'رقم الشهادة', calDate: 'تاريخ المعايرة', nextDate: 'المعايرة القادمة',
    vendor: 'التوكيل', sentDate: 'تاريخ التسليم للتوكيل', receiptDate: 'تاريخ استلام الإيصال',
    deliveryDate: 'تاريخ الاستلام من التوكيل', maintenance: 'فيه صيانة؟', yes: 'نعم', no: 'لا',
    cost: 'تكلفة الصيانة', maintNotes: 'ملاحظات الصيانة',
    certificate: 'صورة الشهادة (JPG أو PNG أو PDF حتى 5 ميجا)',
    save: 'حفظ', saving: 'جاري الحفظ...', cancel: 'إلغاء', close: 'قفل', reopen: 'إعادة فتح',
    create: 'إنشاء', add: 'إضافة', assign: 'تعيين', approve: 'موافقة', reject: 'رفض',
    confirmReceipt: 'تأكيد الاستلام', lead: 'القائد', openedAt: 'تاريخ الفتح',
    closedAt: 'تاريخ القفل', closedBy: 'قفله', devices: 'الأجهزة', actions: 'إجراءات',
    noLead: 'بدون قائد', projectClosed: 'مقفول', projectOpen: 'مفتوح',
    requestId: 'رقم الطلب', device: 'الجهاز', from: 'من', to: 'إلى', state: 'الحالة',
    requestedBy: 'طلبه', requestedAt: 'تاريخ الطلب', reason: 'السبب', decisionNote: 'ملاحظة القرار',
    pending: 'بانتظار المدير', approved: 'موافق عليه', completed: 'مكتمل',
    rejectedAdmin: 'مرفوض من المدير', rejectedReceiver: 'مرفوض من المستقبل',
    cancelled: 'ملغي', expired: 'منتهي', noTransfers: 'مفيش تحويلات.',
    movementType: 'نوع الحركة', movedAt: 'الوقت', by: 'بواسطة',
    initialAssignment: 'إسناد أولي', transfer: 'تحويل', correction: 'تصحيح', autoReturn: 'رجوع تلقائي',
    logId: 'رقم', at: 'الوقت', email: 'المستخدم', actorType: 'النوع', action: 'العملية',
    entityType: 'النوع', entityId: 'المعرّف', detailsLabel: 'تفاصيل', noLogs: 'مفيش سجلات.',
    upcomingTitle: 'المعايرة القادمة', overdue: 'فاتت', due30: 'بعد ٣٠ يوم', due60: 'بعد ٦٠ يوم',
    stateNone: 'غير مسجلة', stateOk: 'سارية', stateOverdue: 'فاتت',
    stActive: 'شغال', stInTransit: 'في التحويل', stInCalibration: 'عند التوكيل', stRetired: 'خارج الخدمة',
    voided: 'ملغاة', days: 'يوم',
    latinOnly: 'هذا الحقل بالإنجليزي فقط (حروف لاتينية).', required: 'مطلوب.',
    badDate: 'التاريخ لازم يكون yyyy-mm-dd.', nextAfterCal: 'تاريخ المعايرة القادمة لازم يكون بعد تاريخ المعايرة.',
    saved: 'تم الحفظ.', done: 'تم.', failed: 'فشل: ',
    authRequired: 'محتاج تسجيل دخول.', notAuthorized: 'غير مصرح لك بالدخول.',
    userInactive: 'حسابك موقوف.', network: 'مشكلة في الاتصال. جرّب تاني.',
    generic: 'حصل خطأ.', forbidden: 'العملية دي مش مسموحة لحسابك.',
    fileTooBig: 'الملف أكبر من ٥ ميجا.', footer: 'الإصدار',
    handoverTitle: 'تسليم الجهاز للتوكيل', completeTitle: 'استلام الجهاز من التوكيل',
    receiptNumber: 'رقم إيصال التسليم', vendorAuto: 'التوكيل (من العقد)',
    noContract: 'الجهاز مش مربوط بعقد، فالتوكيل هيتسجل فاضي.',
    openCalExists: 'فيه معايرة مفتوحة للجهاز ده بالفعل.',
    nextAutoHint: 'افتراضي: ٣ شهور ناقص يوم، وتقدر تغيّره.',
    receiptHint: 'افتراضي: نفس تاريخ المعايرة.',
    deliveryToVendor: 'تاريخ التسليم للتوكيل', receiptFromVendor: 'تاريخ الاستلام من التوكيل',
    recordReceipt: 'تسجيل الاستلام', receiptOptional: 'سيبه فاضي لحد ما تستلم الجهاز.',
    futureDate: 'التاريخ مينفعش يكون في المستقبل.',
    completeBtn: 'إتمام المعايرة', handoverBtn: 'تسليم للتوكيل',
    stage1Done: 'تم التسليم. كمّل بيانات الاستلام.',
    newTransfer: 'طلب تحويل', destination: 'المشروع الوجهة', reasonLabel: 'سبب التحويل',
    submit: 'إرسال', requestSent: 'تم إرسال الطلب.', noTargets: 'مفيش مشاريع مفتوحة.',
    rejectReceipt: 'رفض الاستلام', receiverNote: 'ملاحظة الاستلام', requestReason: 'سبب الطلب',
    pickDevice: 'اختار جهاز من مشروعك الأول.',
    addDevice: 'إضافة جهاز', deviceAdded: 'تمت إضافة الجهاز.',
    purchaseDate: 'تاريخ الشراء', warrantyEnd: 'نهاية الضمان',
    chooseProject: 'المشروع', chooseContract: 'العقد', deviceTypeLabel: 'النوع',
    noContracts: 'مفيش عقود مسجلة.', detailsBtn: 'تفاصيل',
    seedTestBtn: 'إضافة بيانات تجريبية', resetDummyBtn: 'مسح البيانات التجريبية',
    confirmReset: 'هيمسح البيانات التجريبية بس (اللي مكتوب عليها TEST FIXTURE). متأكد؟',
    testSeeded: 'تمت إضافة البيانات التجريبية.', testReset: 'تم مسح البيانات التجريبية.'
  },
  en: {
    dir: 'ltr', lang: 'en',
    brand: 'Instrument DB', brandSub: 'Survey instrument management',
    signinTitle: 'Sign in',
    signinSub: 'Use the Google account your manager registered. There is no self sign-up.',
    signedInAs: 'Signed in', roleAdmin: 'Admin', roleLeader: 'Team leader', signOut: 'Sign out',
    navDevices: 'My devices', navAllDevices: 'All devices', navProjects: 'Projects',
    navTransfers: 'Transfers', navMovement: 'Movement log', navAudit: 'Audit log',
    navUpcoming: 'Upcoming calibrations',
    myDevices: 'My devices', allDevices: 'All devices', openProject: 'Project',
    storeAvailable: 'Available in store', noDevices: 'No devices.',
    serial: 'Serial', type: 'Type', maker: 'Manufacturer', model: 'Model', company: 'Company', companyNone: 'Not set', companySet: 'Company',
    loading: 'Loading…', refreshing: 'Refreshing…',
    status: 'Status', holder: 'Holder', lastCal: 'Last calibration', nextCal: 'Next calibration',
    notes: 'Notes', contract: 'Contract', project: 'Project', projectName: 'Project name',
    back: 'Back', details: 'Device detail', calibrations: 'Calibration history',
    newCalibration: 'Record calibration',
    certNumber: 'Certificate number', calDate: 'Calibration date', nextDate: 'Next calibration',
    vendor: 'Vendor', sentDate: 'Sent date', receiptDate: 'Receipt date',
    deliveryDate: 'Delivery date', maintenance: 'Had maintenance?', yes: 'Yes', no: 'No',
    cost: 'Maintenance cost', maintNotes: 'Maintenance notes',
    certificate: 'Certificate image (JPG, PNG or PDF up to 5 MB)',
    save: 'Save', saving: 'Saving...', cancel: 'Cancel', close: 'Close', reopen: 'Reopen',
    create: 'Create', add: 'Add', assign: 'Assign', approve: 'Approve', reject: 'Reject',
    confirmReceipt: 'Confirm receipt', lead: 'Lead', openedAt: 'Opened',
    closedAt: 'Closed', closedBy: 'Closed by', devices: 'Devices', actions: 'Actions',
    noLead: 'No lead', projectClosed: 'Closed', projectOpen: 'Open',
    requestId: 'Request', device: 'Device', from: 'From', to: 'To', state: 'State',
    requestedBy: 'Requested by', requestedAt: 'Requested', reason: 'Reason', decisionNote: 'Decision note',
    pending: 'Waiting for admin', approved: 'Approved', completed: 'Completed',
    rejectedAdmin: 'Rejected by admin', rejectedReceiver: 'Rejected by receiver',
    cancelled: 'Cancelled', expired: 'Expired', noTransfers: 'No transfers.',
    movementType: 'Movement', movedAt: 'When', by: 'By',
    initialAssignment: 'Initial assignment', transfer: 'Transfer', correction: 'Correction', autoReturn: 'Auto return',
    logId: '#', at: 'When', email: 'User', actorType: 'Actor', action: 'Action',
    entityType: 'Entity type', entityId: 'Entity id', detailsLabel: 'Details', noLogs: 'No log rows.',
    upcomingTitle: 'Upcoming calibrations', overdue: 'Overdue', due30: 'Due in 30 days', due60: 'Due in 60 days',
    stateNone: 'Not recorded', stateOk: 'Valid', stateOverdue: 'Overdue',
    stActive: 'Active', stInTransit: 'In transit', stInCalibration: 'At vendor', stRetired: 'Retired',
    voided: 'Voided', days: 'days',
    latinOnly: 'This field accepts Latin characters only.', required: 'Required.',
    badDate: 'Date must be yyyy-mm-dd.', nextAfterCal: 'Next calibration must be after the calibration date.',
    saved: 'Saved.', done: 'Done.', failed: 'Failed: ',
    authRequired: 'Sign-in required.', notAuthorized: 'You are not authorised to sign in.',
    userInactive: 'Your account is suspended.', network: 'Connection problem. Try again.',
    generic: 'Something went wrong.', forbidden: 'Your account cannot do this.',
    handoverTitle: 'Hand device to vendor', completeTitle: 'Receive device from vendor',
    receiptNumber: 'Hand-over receipt number', vendorAuto: 'Vendor (from contract)',
    noContract: 'This device has no contract, so the vendor will be stored empty.',
    openCalExists: 'This device already has a calibration in progress.',
    nextAutoHint: 'Default: 3 months minus one day, editable.',
    receiptHint: 'Default: same as the calibration date.',
    deliveryToVendor: 'Delivery date to vendor', receiptFromVendor: 'Receipt date from vendor',
    recordReceipt: 'Record receipt', receiptOptional: 'Leave empty until the device comes back.',
    futureDate: 'The date cannot be in the future.',
    completeBtn: 'Complete calibration', handoverBtn: 'Hand over to vendor',
    stage1Done: 'Handed over. Now fill in the return details.',
    newTransfer: 'Request transfer', destination: 'Destination project', reasonLabel: 'Reason',
    submit: 'Send', requestSent: 'Request sent.', noTargets: 'No open projects.',
    rejectReceipt: 'Reject receipt', receiverNote: 'Receipt note', requestReason: 'Reason',
    pickDevice: 'Pick a device in one of your projects first.',
    addDevice: 'Add device', deviceAdded: 'Device added.',
    purchaseDate: 'Purchase date', warrantyEnd: 'Warranty end',
    chooseProject: 'Project', chooseContract: 'Contract', deviceTypeLabel: 'Type',
    noContracts: 'No contracts yet.', detailsBtn: 'Details',
    seedTestBtn: 'Add test data', resetDummyBtn: 'Remove test data',
    confirmReset: 'This removes only the test fixtures marked TEST FIXTURE. Continue?',
    testSeeded: 'Test data added.', testReset: 'Test data removed.',
    fileTooBig: 'The file is larger than 5 MB.', footer: 'Version'
  }
};

var state = {
  token: null, user: null, lang: 'ar', theme: 'light',
  view: 'devices', devices: [], device: null, calibrations: [],
  project: null, storeAvailable: 0, users: [], projects: [], transfers: [],
  bootProjects: null, bootFor: null, deviceTab: 'detail'
};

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
function btn(label, cls, onClick) {
  var b = make('button', cls || 'ghost', label);
  b.type = 'button';
  if (onClick) b.addEventListener('click', onClick);
  return b;
}
function textCell(text, mono) {
  var td = make('td', mono ? 'mono' : '');
  td.setAttribute('dir', 'auto');
  td.textContent = text === null || text === undefined || text === '' ? '—' : String(text);
  return td;
}
function table(headers, rows) {
  var tbl = make('table', 'grid');
  var thead = make('thead');
  var hr = make('tr');
  headers.forEach(function (h) { hr.appendChild(make('th', '', h)); });
  thead.appendChild(hr);
  tbl.appendChild(thead);
  var tbody = make('tbody');
  rows.forEach(function (cells) {
    if (cells && cells.nodeType === 1) { tbody.appendChild(cells); return; }
    var tr = make('tr');
    cells.forEach(function (c) {
      if (c && c.nodeType === 1) tr.appendChild(c); else tr.appendChild(textCell(c));
    });
    tbody.appendChild(tr);
  });
  tbl.appendChild(tbody);
  return tbl;
}
function card(title, subText) {
  var c = make('div', 'card');
  if (title) c.appendChild(make('h2', '', title));
  if (subText) c.appendChild(make('p', 'sub', subText));
  return c;
}
function setMsg(node, text, ok) {
  node.textContent = text || '';
  node.className = text ? ('msg ' + (ok ? 'ok' : 'error')) : 'msg hidden';
}

function applyLang(lang) {
  state.lang = lang;
  document.documentElement.lang = I18N[lang].lang;
  document.documentElement.dir = I18N[lang].dir;
  el('brand').firstChild.nodeValue = t('brand') + ' ';
  el('brandSub').textContent = t('brandSub');
  el('signinTitle').textContent = t('signinTitle');
  el('signinSub').textContent = t('signinSub');
  el('langBtn').textContent = lang === 'ar' ? 'EN' : 'ع';
  el('signOutBtn').textContent = t('signOut');
  el('footer').textContent = t('footer') + ' ' + CONFIG.appVersion;
  if (state.user) { renderUser(); renderNav(); route(); }
  try { localStorage.setItem('instrumentdb.lang', lang); } catch (e) {}
}

function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  el('themeBtn').textContent = theme === 'dark' ? '☀' : '☾';
  try { localStorage.setItem('instrumentdb.theme', theme); } catch (e) {}
}

function renderUser() {
  clear(el('whoami'));
  el('whoami').appendChild(make('span', '', t('signedInAs') + ': '));
  el('whoami').appendChild(make('b', '', state.user.email));
  el('roleBadge').textContent = state.user.role === 'Admin' ? t('roleAdmin') : t('roleLeader');
  el('signinCard').classList.add('hidden');
  el('appCard').classList.remove('hidden');
  el('workArea').classList.remove('hidden');
}

function showError(message) {
  el('signinMsg').textContent = message;
  el('signinMsg').classList.remove('hidden');
}

function errorText(code) {
  if (code === 'NOT_AUTHORIZED') return t('notAuthorized');
  if (code === 'FORBIDDEN') return t('forbidden');
  if (code === 'USER_INACTIVE') return t('userInactive');
  if (code === 'AUTH_REQUIRED' || code === 'TOKEN_REJECTED' || code === 'TOKEN_EXPIRED') return t('authRequired');
  if (code === 'NETWORK') return t('network');
  return t('generic') + ' (' + code + ')';
}

function api(action, payload) {
  var body = JSON.stringify({ idToken: state.token, action: action, payload: payload || {}, appVersion: CONFIG.appVersion });
  return fetch(CONFIG.apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: body,
    redirect: 'follow'
  }).then(function (res) { return res.json(); }).catch(function () {
    return { ok: false, code: 'NETWORK' };
  });
}

/* ---------------------------------- auth ---------------------------------- */

var TOKEN_KEY = 'idb.token';

function jwtExp(token) {
  try {
    var part = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    var json = JSON.parse(atob(part + '==='.slice((part.length + 3) % 4)));
    return json.exp ? json.exp * 1000 : 0;
  } catch (e) { return 0; }
}

function saveToken(t) {
  try { localStorage.setItem(TOKEN_KEY, JSON.stringify({ token: t, exp: jwtExp(t) })); } catch (e) {}
}

// The token outlives the tab: reopening inside its lifetime boots with no Google round trip.
function readToken() {
  var raw = null;
  try { raw = localStorage.getItem(TOKEN_KEY); } catch (e) { raw = null; }
  if (!raw) {
    try {
      raw = sessionStorage.getItem(TOKEN_KEY);
      if (raw) { localStorage.setItem(TOKEN_KEY, raw); sessionStorage.removeItem(TOKEN_KEY); }
    } catch (e) { raw = null; }
  }
  if (!raw) return null;
  try {
    var o = JSON.parse(raw);
    if (!o || !o.token || !o.exp || o.exp - Date.now() < 60000) { clearToken(); return null; }
    return o.token;
  } catch (e) { return null; }
}

function clearToken() {
  try { localStorage.removeItem(TOKEN_KEY); } catch (e) {}
  try { sessionStorage.removeItem(TOKEN_KEY); } catch (e) {}
}

var BOOT_PREFIX = 'idb.boot.';
var BOOT_MAX_AGE = 86400000;

function bootKeyFor(email) {
  return BOOT_PREFIX + String(email || '').toLowerCase() + '.' + CONFIG.appVersion;
}

/** Purge payloads written by an older release: a new build never shows old shapes. */
function purgeOldBootCaches(keepEmail) {
  try {
    var keep = keepEmail ? bootKeyFor(keepEmail) : null;
    var drop = [];
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i);
      if (k && k.indexOf(BOOT_PREFIX) === 0 && k !== keep) drop.push(k);
    }
    for (var d = 0; d < drop.length; d++) localStorage.removeItem(drop[d]);
    sessionStorage.removeItem('idb.boot');
  } catch (e) {}
}

function applyBoot(d) {
  clearRefreshHint();
  state.user = { email: d.email, role: d.role, openProject: d.openProject };
  state.bootDevices = d.devices || [];
  state.bootStore = d.storeAvailable || 0;
  state.bootProject = d.project || null;
  state.bootProjects = d.projects || null;
  state.view = d.role === 'Admin' ? 'alldevices' : 'devices';
  renderUser();
  renderNav();
  route();
}

function readBootCache(email) {
  try {
    var raw = localStorage.getItem(bootKeyFor(email));
    if (!raw) return null;
    var o = JSON.parse(raw);
    if (!o || !o.at || !o.data || o.v !== CONFIG.appVersion) return null;
    if ((Date.now() - o.at) > BOOT_MAX_AGE) { localStorage.removeItem(bootKeyFor(email)); return null; }
    return o.data;
  } catch (e) { return null; }
}

function writeBootCache(d) {
  try {
    purgeOldBootCaches(d.email);
    localStorage.setItem(bootKeyFor(d.email), JSON.stringify({ v: CONFIG.appVersion, at: Date.now(), data: d }));
  } catch (e) {}
}

function jwtEmail(token) {
  try {
    var part = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    var json = JSON.parse(atob(part + '==='.slice((part.length + 3) % 4)));
    return String(json.email || '').toLowerCase();
  } catch (e) { return ''; }
}

function afterSignIn(credential) {
  if (state.user && state.token === credential) return;
  var who = jwtEmail(credential);
  if (state.user && who && who === String(state.user.email).toLowerCase()) {
    state.token = credential;
    saveToken(credential);
    return;
  }
  // Google Identity Services can deliver the same credential twice; one boot per account.
  if (who && state.bootFor === who) {
    state.token = credential;
    saveToken(credential);
    return;
  }
  if (who) state.bootFor = who;
  state.token = credential;
  saveToken(credential);
  el('signinMsg').classList.add('hidden');
  var cached = readBootCache(who);
  if (cached) { applyBoot(cached); refreshHint(); }
  api('boot', {}).then(function (res) {
    if (res && res.ok) {
      writeBootCache(res.data);
      applyBoot(res.data);
    } else if (!cached) {
      // No cached screen to fall back on: put the sign-in card back so a failed
      // first call never leaves the loading shell with no way forward.
      state.token = null;
      clearToken();
      clearRefreshHint();
      el('appCard').classList.add('hidden');
      el('workArea').classList.add('hidden');
      el('signinCard').classList.remove('hidden');
      el('viewHost').innerHTML = '';
      showError(errorText(res && res.code));
    }
  });
}

function signOut() {
  state.token = null;
  clearToken();
  purgeOldBootCaches(null);
  state.bootDevices = null;
  state.bootProjects = null;
  state.bootFor = null;
  state.user = null;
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
    auto_select: true,
    ux_mode: 'popup'
  });
  google.accounts.id.renderButton(el('gsi'), {
    theme: state.theme === 'dark' ? 'filled_black' : 'outline',
    size: 'large', text: 'signin_with',
    locale: state.lang === 'ar' ? 'ar' : 'en'
  });
}

/* ---------------------------------- nav ----------------------------------- */

var VIEWS = {
  devices: { label: 'navDevices', roles: ['TeamLeader', 'Admin'] },
  alldevices: { label: 'navAllDevices', roles: ['Admin'] },
  projects: { label: 'navProjects', roles: ['Admin'] },
  transfers: { label: 'navTransfers', roles: ['Admin', 'TeamLeader'] },
  movement: { label: 'navMovement', roles: ['Admin'] },
  audit: { label: 'navAudit', roles: ['Admin'] },
  upcoming: { label: 'navUpcoming', roles: ['Admin', 'TeamLeader'] }
};

/* The first frame: header, tabs and an empty table while the first call runs. */
function renderLoadingShell(email) {
  el('signinCard').classList.add('hidden');
  el('appCard').classList.remove('hidden');
  el('workArea').classList.remove('hidden');
  el('whoami').textContent = email ? (t('signedInAs') + ': ' + email) : '';
  el('roleBadge').textContent = '';
  el('signOutBtn').textContent = t('signOut');
  var host = el('viewHost');
  clear(host);
  var c = card('');
  var bar = make('div', 'loading');
  bar.appendChild(make('span', 'spinner'));
  bar.appendChild(make('span', '', t('loading')));
  c.appendChild(bar);
  var rows = [];
  for (var i = 0; i < 4; i++) {
    rows.push([make('div', 'skel'), make('div', 'skel'), make('div', 'skel'), make('div', 'skel')]);
  }
  c.appendChild(table(['', '', '', ''], rows.map(function (cells) {
    var tr = make('tr');
    cells.forEach(function (cell) { var td = make('td'); td.appendChild(cell); tr.appendChild(td); });
    return tr;
  })));
  host.appendChild(c);
}

/* A quiet hint that the cached screen is being refreshed behind it. */
function refreshHint() {
  var host = el('whoami');
  if (!host || el('refreshPill')) return;
  var pill = make('span', 'chip', t('refreshing'));
  pill.id = 'refreshPill';
  host.appendChild(pill);
}

function clearRefreshHint() {
  var pill = el('refreshPill');
  if (pill && pill.parentNode) pill.parentNode.removeChild(pill);
}

function renderNav() {
  var nav = el('nav');
  clear(nav);
  Object.keys(VIEWS).forEach(function (key) {
    var v = VIEWS[key];
    if (!state.user || v.roles.indexOf(state.user.role) === -1) return;
    var b = btn(t(v.label), state.view === key ? 'active' : '', function () {
      state.view = key;
      renderNav();
      route();
    });
    nav.appendChild(b);
  });
}

function route() {
  if (state.view === 'devices') return renderMyDevices();
  if (state.view === 'alldevices') return renderAllDevices();
  if (state.view === 'projects') return renderProjects();
  if (state.view === 'transfers') return renderTransfers();
  if (state.view === 'movement') return renderMovement();
  if (state.view === 'audit') return renderAudit();
  if (state.view === 'upcoming') return renderUpcoming();
  return renderMyDevices();
}

/* ------------------------------- shared bits ------------------------------ */

function stateLabel(device) {
  if (device.Status === 'Retired') return t('stRetired');
  if (device.Status === 'InTransit') return t('stInTransit');
  if (device.Status === 'InCalibration') return t('stInCalibration');
  return t('stActive');
}

function calLabel(device) {
  var map = { none: 'stateNone', ok: 'stateOk', due30: 'due30', due60: 'due60', overdue: 'stateOverdue' };
  var text = t(map[device.calibrationState] || 'stateNone');
  if (device.calibrationState === 'due30' || device.calibrationState === 'due60' || device.calibrationState === 'overdue') {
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

var DEVICE_LABELS = null;

/** Log tables key rows by SerialNumber; the UI shows the serial instead. */
function deviceLabelMap() {
  if (DEVICE_LABELS) return Promise.resolve(DEVICE_LABELS);
  return api('device.list', {}).then(function (res) {
    var map = {};
    ((res && res.ok && res.data.devices) || []).forEach(function (d) { map[d.SerialNumber] = d.SerialNumber || d.SerialNumber; });
    DEVICE_LABELS = map;
    return map;
  }).catch(function () { return {}; });
}

function companyLabel(d) { return d.Company ? d.Company : t('companyNone'); }

function companyOptions(selected, allowEmpty) {
  var sel = make('select', '');
  var list = allowEmpty ? [['', '—']] : [];
  list = list.concat([['DMC', 'DMC'], ['CURVE', 'CURVE']]);
  list.forEach(function (pair) {
    var o = make('option', '', pair[1]);
    o.value = pair[0];
    if (pair[0] === (selected || '')) o.selected = true;
    sel.appendChild(o);
  });
  return sel;
}

function deviceRow(d, onClick) {
  var tr = make('tr', onClick ? 'rowlink' : '');
  tr.appendChild(textCell(d.SerialNumber, true));
  tr.appendChild(textCell(companyLabel(d)));
  tr.appendChild(textCell((d.Manufacturer ? d.Manufacturer + ' ' : '') + (d.Model || '')));
  tr.appendChild(textCell(stateLabel(d)));
  var td = make('td');
  td.appendChild(make('span', calClass(d), calLabel(d)));
  tr.appendChild(td);
  if (onClick) tr.addEventListener('click', onClick);
  return tr;
}

/* ------------------------------ leader views ------------------------------ */

function renderMyDevices() {
  var host = el('viewHost');
  clear(host);
  var c = card(t('myDevices'));
  var sub = make('div', 'row');
  sub.style.margin = '0 0 12px';
  if (state.project) sub.appendChild(make('span', 'chip', t('openProject') + ': ' + state.project.ProjectName + ' (' + state.project.ProjectName + ')'));
  if (state.storeAvailable) sub.appendChild(make('span', 'chip', t('storeAvailable') + ': ' + state.storeAvailable));
  c.appendChild(sub);
  if (state.user && state.user.role === 'Admin') {
    var toolsRow = make('div', 'row');
    toolsRow.style.margin = '0 0 12px';
    toolsRow.appendChild(btn(t('addDevice'), 'primary sm', function () { renderAddDeviceForm(); }));
    c.appendChild(toolsRow);
  }
  var msg = make('div', 'msg hidden');
  c.appendChild(msg);
  host.appendChild(c);
  var bootMy = state.bootDevices ? { ok: true, data: { devices: state.bootDevices, storeAvailable: state.bootStore, project: state.bootProject } } : null;
  state.bootDevices = null;
  (bootMy ? Promise.resolve(bootMy) : api('device.list', {})).then(function (res) {
    if (!res || !res.ok) { setMsg(msg, errorText(res && res.code)); return; }
    state.devices = res.data.devices || [];
    state.storeAvailable = res.data.storeAvailable || 0;
    state.project = res.data.project;
    clear(sub);
    if (state.project) sub.appendChild(make('span', 'chip', t('openProject') + ': ' + state.project.ProjectName + ' (' + state.project.ProjectName + ')'));
    if (state.storeAvailable) sub.appendChild(make('span', 'chip', t('storeAvailable') + ': ' + state.storeAvailable));
    if (!state.devices.length) { c.appendChild(make('p', 'sub', t('noDevices'))); return; }
    c.appendChild(table([t('serial'), t('company'), t('model'), t('status'), t('nextCal')],
      state.devices.map(function (d) { return deviceRow(d, function () { openDevice(d.SerialNumber); }); })));
    try { performance.mark('idb:data'); } catch (e) {}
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

function openDevice(deviceId) {
  return api('device.get', { SerialNumber: deviceId }).then(function (res) {
    if (!res || !res.ok) return;
    state.device = res.data.device;
    state.calibrations = res.data.calibrations || [];
    state.deviceTab = 'detail';
    renderDetail();
  });
}

function renderDetail() {
  var d = state.device;
  var host = el('viewHost');
  clear(host);
  var c = card(t('details') + ' — ' + (d.SerialNumber || d.Model || d.SerialNumber));

  // The device card is tabbed: one panel at a time, never stacked cards.
  var tabBar = make('div', 'tabs');
  var openCal = openCalibrationOf(state.calibrations);
  var tabDefs = [
    ['detail', t('details'), true],
    ['handover', openCal && !String(openCal.ReceiptDate || '').trim() ? t('recordReceipt') : t('handoverBtn'), true],
    ['transfer', t('newTransfer'), d.Status === 'Active'],
    ['calibrate', t('completeBtn'), !!openCal]
  ];
  var active = state.deviceTab || 'detail';
  tabDefs.forEach(function (def) {
    var b = make('button', active === def[0] ? 'tab active' : 'tab', def[1]);
    b.type = 'button';
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-selected', active === def[0] ? 'true' : 'false');
    if (!def[2]) b.disabled = true;
    b.onclick = function () {
      if (!def[2]) return;
      state.deviceTab = def[0];
      renderDetail();
    };
    tabBar.appendChild(b);
  });
  c.appendChild(tabBar);

  var panel = make('div', 'tab-panel');
  panel.id = 'devPanel';
  c.appendChild(panel);

  if (active === 'handover') {
    renderHandoverForm(openCal && !String(openCal.ReceiptDate || '').trim() ? openCal : null, panel);
  } else if (active === 'transfer') {
    renderTransferForm(panel);
  } else if (active === 'calibrate') {
    if (openCal) renderCompleteForm(openCal, panel);
    else panel.appendChild(make('p', 'sub', t('stateNone')));
  } else {
    var grid = make('div', 'fields');
    grid.appendChild(fieldRow('serial', d.SerialNumber));
    grid.appendChild(fieldRow('company', companyLabel(d)));
    grid.appendChild(fieldRow('type', d.DeviceType));
    grid.appendChild(fieldRow('maker', d.Manufacturer));
    grid.appendChild(fieldRow('model', d.Model));
    grid.appendChild(fieldRow('status', stateLabel(d)));
    grid.appendChild(fieldRow('project', d.ProjectName));
    grid.appendChild(fieldRow('nextCal', d.NextCalibrationDate));
    grid.appendChild(fieldRow('lastCal', d.LastCalibrationDate));
    grid.appendChild(fieldRow('contract', d.ContractID));
    grid.appendChild(fieldRow('notes', d.Notes));
    panel.appendChild(grid);
    if (state.user && state.user.role === 'Admin') {
      var cRow = make('div', 'inline-form');
      var cLab = make('label', '', t('companySet'));
      var cSel = companyOptions(d.Company || '', true);
      cLab.appendChild(cSel);
      cRow.appendChild(cLab);
      cRow.appendChild(btn(t('save'), 'primary sm', function () {
        api('device.update', { SerialNumber: d.SerialNumber, Company: cSel.value }).then(function (r) {
          if (r && r.ok) openDevice(d.SerialNumber);
          else alert(errorText(r && r.code));
        });
      }));
      panel.appendChild(cRow);
    }
    var chips = make('div', 'row');
    chips.appendChild(make('span', calClass(d), calLabel(d)));
    panel.appendChild(chips);
    panel.appendChild(make('h3', '', t('calibrations')));
    if (!state.calibrations.length) {
      panel.appendChild(make('p', 'sub', t('stateNone')));
    } else {
      panel.appendChild(table([t('certNumber'), t('calDate'), t('nextDate'), t('vendor'), t('maintenance'), t('notes')],
        state.calibrations.map(function (cal) {
          return [
            textCell(cal.CertificateNumber, true),
            textCell(cal.CalibrationDate, true),
            textCell(cal.NextCalibrationDate, true),
            textCell(cal.Vendor),
            textCell(cal.HadMaintenance === 'Y' ? (cal.MaintenanceCost + ' ' + (cal.MaintenanceCurrency || '')) : t('no')),
            textCell(cal.Voided === 'TRUE' ? t('voided') + ' — ' + (cal.VoidReason || '') : (cal.MaintenanceNotes || ''))
          ];
        })));
    }
    var backRow = make('div', 'row');
    backRow.appendChild(btn(t('back'), 'ghost', function () { route(); }));
    panel.appendChild(backRow);
  }
  host.appendChild(c);
}

/* ----------------------------- calibration form --------------------------- */

function latinOnly(v) { return /^[\x20-\x7E]*$/.test(v); }
function dateOk(v) { return /^\d{4}-\d{2}-\d{2}$/.test(v); }

function openCalibrationOf(list) {
  for (var i = 0; i < (list || []).length; i++) {
    var c = list[i];
    if (String(c.Voided) === 'TRUE') continue;
    if (String(c.Status || '').trim() === 'InProgress') return c;
  }
  return null;
}

/* Default next calibration: the day before the same day three months later. */
function addMonthsMinusDay(v) {
  if (!dateOk(v)) return '';
  var p = v.split('-');
  var y = Number(p[0]), m = Number(p[1]), d = Number(p[2]);
  var tm = m + 3, ty = y + Math.floor((tm - 1) / 12), tmon = ((tm - 1) % 12) + 1;
  var last = new Date(ty, tmon, 0).getDate();
  var dt = new Date(ty, tmon - 1, Math.min(d, last));
  dt.setDate(dt.getDate() - 1);
  var mm = ('0' + (dt.getMonth() + 1)).slice(-2), dd = ('0' + dt.getDate()).slice(-2);
  return dt.getFullYear() + '-' + mm + '-' + dd;
}

function todayIso() {
  var n = new Date(), mm = ('0' + (n.getMonth() + 1)).slice(-2), dd = ('0' + n.getDate()).slice(-2);
  return n.getFullYear() + '-' + mm + '-' + dd;
}

function newIdem() {
  return (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : String(Date.now()) + Math.random();
}

function calField(body, key, type, latin, hint) {
  var wrap = make('label', 'field vertical');
  wrap.appendChild(make('span', 'k', t(key)));
  var inp = make('input', '');
  inp.type = type || 'text';
  inp.dataset.latin = latin ? '1' : '0';
  wrap.appendChild(inp);
  if (hint) wrap.appendChild(make('span', 'sub', hint));
  body.appendChild(wrap);
  return inp;
}

/* Only one action card may be open at a time: pressing the same button again must not stack. */
var FORM_CARD_IDS = ['calCard', 'completeCard', 'transferCard', 'addDeviceCard'];
function dropFormCards() {
  for (var i = 0; i < FORM_CARD_IDS.length; i++) {
    var old = document.getElementById(FORM_CARD_IDS[i]);
    if (old && old.parentNode) old.parentNode.removeChild(old);
  }
}

/* Stage 1: hand the device to the vendor, and record the receipt when it comes back. */
function renderHandoverForm(openCal, panel) {
  var host = panel || el('viewHost');
  if (!panel) dropFormCards();
  var c = panel ? make('div', '') : card(t('handoverTitle'));
  if (!panel) { c.id = 'calCard'; }
  host.appendChild(c);
  var body = make('div');
  c.appendChild(body);
  var msg = make('div', 'msg hidden');
  c.appendChild(msg);

  var isReceipt = !!openCal;

  var receipt = calField(body, 'receiptNumber', 'text', true, null);
  if (isReceipt) {
    receipt.value = openCal.ReceiptNumber || '';
    receipt.disabled = true;
  }

  var delivery = calField(body, 'deliveryToVendor', 'date', false, null);
  if (isReceipt) {
    delivery.value = openCal.SentDate || '';
    delivery.disabled = true;
  } else {
    delivery.value = todayIso();
  }

  var receiptDate = calField(body, 'receiptFromVendor', 'date', false, t('receiptOptional'));
  if (isReceipt && openCal.ReceiptDate) receiptDate.value = openCal.ReceiptDate;

  var actions = make('div', 'row');
  var save = btn(t('save'), 'primary');
  actions.appendChild(save);
  actions.appendChild(btn(t('cancel'), 'ghost', function () { clear(c); route(); }));
  c.appendChild(actions);

  function checkDate(inp, key) {
    var v = inp.value.trim();
    if (!v) return { ok: false, empty: true };
    if (!dateOk(v)) { setMsg(msg, t('badDate')); return { ok: false }; }
    if (v > todayIso()) { setMsg(msg, t('futureDate')); return { ok: false }; }
    return { ok: true, value: v };
  }

  save.addEventListener('click', function () {
    if (isReceipt) {
      var rd = checkDate(receiptDate, 'receiptFromVendor');
      if (!rd.ok) { if (rd.empty) setMsg(msg, t('required') + ' (' + t('receiptFromVendor') + ')'); return; }
      save.disabled = true; save.textContent = t('saving');
      api('calibration.receipt', {
        SerialNumber: state.device.SerialNumber, ReceiptDate: rd.value, IdempotencyKey: newIdem()
      }).then(function (res) {
        save.disabled = false; save.textContent = t('save');
        if (res && res.ok) {
          clear(c);
          openDevice(state.device.SerialNumber).then(function () {
            renderCompleteForm({ ReceiptDate: rd.value, ReceiptNumber: receipt.value });
          });
        } else {
          setMsg(msg, errorText(res && res.code));
        }
      });
      return;
    }

    var rv = receipt.value.trim();
    if (rv && !latinOnly(rv)) { setMsg(msg, t('latinOnly')); return; }
    if (!rv) { setMsg(msg, t('required') + ' (' + t('receiptNumber') + ')'); return; }
    var dv = checkDate(delivery, 'deliveryToVendor');
    if (!dv.ok) { if (dv.empty) setMsg(msg, t('required') + ' (' + t('deliveryToVendor') + ')'); return; }
    var optionalReceipt = null;
    if (receiptDate.value.trim()) {
      var orc = checkDate(receiptDate, 'receiptFromVendor');
      if (!orc.ok) return;
      optionalReceipt = orc.value;
    }
    var payload = {
      SerialNumber: state.device.SerialNumber, ReceiptNumber: rv, DeliveryDate: dv.value, IdempotencyKey: newIdem()
    };
    if (optionalReceipt) payload.ReceiptDate = optionalReceipt;
    save.disabled = true; save.textContent = t('saving');
    api('calibration.handover', payload).then(function (res) {
      save.disabled = false; save.textContent = t('save');
      if (res && res.ok) {
        clear(c);
        if (optionalReceipt) {
          openDevice(state.device.SerialNumber).then(function () {
            renderCompleteForm({ ReceiptDate: optionalReceipt, ReceiptNumber: rv });
          });
        } else {
          state.view = (state.user && state.user.role === 'Admin') ? 'alldevices' : 'devices';
          route();
        }
      } else {
        setMsg(msg, errorText(res && res.code));
      }
    });
  });
}

/* Stage 2: receive the device back and record the calibration. */
function renderCompleteForm(openCal, panel) {
  var host = panel || el('viewHost');
  if (!panel) dropFormCards();
  var c = panel ? make('div', '') : card(t('completeTitle'));
  if (!panel) { c.id = 'calCard'; }
  host.appendChild(c);
  var body = make('div');
  c.appendChild(body);
  var msg = make('div', 'msg hidden');
  c.appendChild(msg);

  var d = state.device || {};
  if (openCal && openCal.ReceiptNumber) {
    body.appendChild(make('p', 'sub', t('receiptNumber') + ': ' + openCal.ReceiptNumber));
  }
  if (!d.ContractID) {
    var warn = make('p', 'msg');
    warn.textContent = t('noContract');
    body.appendChild(warn);
  } else {
    body.appendChild(make('p', 'sub', t('vendorAuto') + ': ' + d.ContractID));
  }

  var calDate = calField(body, 'calDate', 'date', false, null);
  var prefill = (openCal && dateOk(String(openCal.ReceiptDate || ''))) ? String(openCal.ReceiptDate) : todayIso();
  calDate.value = prefill;
  var receiptDate = calField(body, 'receiptDate', 'date', false, t('receiptHint'));
  var nextDate = calField(body, 'nextDate', 'date', false, t('nextAutoHint'));
  var cert = calField(body, 'certNumber', 'text', true, null);

  receiptDate.value = calDate.value;
  nextDate.value = addMonthsMinusDay(calDate.value);

  calDate.addEventListener('change', function () {
    if (!dateOk(calDate.value)) return;
    receiptDate.value = calDate.value;
    nextDate.value = addMonthsMinusDay(calDate.value);
  });

  var maintWrap = make('label', 'field vertical');
  maintWrap.appendChild(make('span', 'k', t('maintenance')));
  var maint = make('select', '');
  var optN = make('option', '', t('no')); optN.value = 'N';
  var optY = make('option', '', t('yes')); optY.value = 'Y';
  maint.appendChild(optN); maint.appendChild(optY);
  maintWrap.appendChild(maint);
  body.appendChild(maintWrap);

  var cost = calField(body, 'cost', 'number', false, null);
  var maintNotes = calField(body, 'maintNotes', 'text', false, null);
  cost.disabled = true;
  maint.addEventListener('change', function () { cost.disabled = maint.value !== 'Y'; });

  var fileWrap = make('label', 'field vertical');
  fileWrap.appendChild(make('span', 'k', t('certificate')));
  var file = make('input', '');
  file.type = 'file';
  file.accept = 'image/jpeg,image/png,application/pdf';
  fileWrap.appendChild(file);
  body.appendChild(fileWrap);

  var actions = make('div', 'row');
  var save = btn(t('save'), 'primary');
  actions.appendChild(save);
  actions.appendChild(btn(t('cancel'), 'ghost', function () { clear(c); }));
  c.appendChild(actions);

  save.addEventListener('click', function () {
    var payload = { SerialNumber: state.device.SerialNumber, HadMaintenance: maint.value };
    var certValue = cert.value.trim();
    if (certValue && !latinOnly(certValue)) { setMsg(msg, t('latinOnly')); return; }
    if (!certValue) { setMsg(msg, t('required') + ' (' + t('certNumber') + ')'); return; }
    payload.CertificateNumber = certValue;
    var dates = [[calDate, 'CalibrationDate'], [nextDate, 'NextCalibrationDate'], [receiptDate, 'ReceiptDate']];
    for (var i = 0; i < dates.length; i++) {
      var v = dates[i][0].value.trim();
      if (!v) continue;
      if (!dateOk(v)) { setMsg(msg, t('badDate')); return; }
      payload[dates[i][1]] = v;
    }
    if (!payload.CalibrationDate) { setMsg(msg, t('required') + ' (' + t('calDate') + ')'); return; }
    if (!payload.NextCalibrationDate) { setMsg(msg, t('required') + ' (' + t('nextDate') + ')'); return; }
    if (payload.NextCalibrationDate <= payload.CalibrationDate) { setMsg(msg, t('nextAfterCal')); return; }
    if (maint.value === 'Y') {
      var costValue = Number(cost.value);
      if (!(costValue > 0)) { setMsg(msg, t('required') + ' (' + t('cost') + ')'); return; }
      payload.MaintenanceCost = costValue;
    }
    if (maintNotes.value.trim()) payload.MaintenanceNotes = maintNotes.value.trim();

    var finish = function () {
      payload.IdempotencyKey = newIdem();
      save.disabled = true; save.textContent = t('saving');
      api('calibration.complete', payload).then(function (res) {
        save.disabled = false; save.textContent = t('save');
        if (res && res.ok) {
          setMsg(msg, t('saved'), true);
          clear(c);
          openDevice(state.device.SerialNumber);
        } else {
          setMsg(msg, errorText(res && res.code));
        }
      });
    };

    var chosen = file.files && file.files[0];
    if (!chosen) { finish(); return; }
    if (chosen.size > 5 * 1024 * 1024) { setMsg(msg, t('fileTooBig')); return; }
    var reader = new FileReader();
    reader.onload = function () {
      var result = String(reader.result || '');
      var comma = result.indexOf(',');
      payload.CertificateBase64 = comma >= 0 ? result.slice(comma + 1) : result;
      payload.CertificateMimeType = chosen.type;
      payload.CertificateFileName = chosen.name;
      finish();
    };
    reader.onerror = function () { setMsg(msg, t('generic')); };
    reader.readAsDataURL(chosen);
  });
}

/* ------------------------------ add device -------------------------------- */

function renderAddDeviceForm() {
  var host = el('viewHost');
  dropFormCards();
  var c = card(t('addDevice'));
  c.id = 'addDeviceCard';
  host.appendChild(c);
  var body = make('div');
  c.appendChild(body);
  var msg = make('div', 'msg hidden');
  c.appendChild(msg);

  var typeWrap = make('label', 'field vertical');
  typeWrap.appendChild(make('span', 'k', t('deviceTypeLabel')));
  var typeSel = make('select', '');
  ['TotalStation', 'Level', 'GNSS', 'Scanner', 'Other'].forEach(function (v) {
    var o = make('option', '', v); o.value = v; typeSel.appendChild(o);
  });
  typeWrap.appendChild(typeSel);
  body.appendChild(typeWrap);

  var coWrap = make('label', 'field vertical');
  coWrap.appendChild(make('span', 'k', t('company')));
  var companySel = companyOptions('', false);
  companySel.selectedIndex = -1;
  coWrap.appendChild(companySel);
  body.appendChild(coWrap);

  var maker = calField(body, 'maker', 'text', true, null);
  var model = calField(body, 'model', 'text', true, null);
  var serial = calField(body, 'serial', 'text', true, null);
  var purchase = calField(body, 'purchaseDate', 'date', false, null);
  var warranty = calField(body, 'warrantyEnd', 'date', false, null);

  var cWrap = make('label', 'field vertical');
  cWrap.appendChild(make('span', 'k', t('chooseContract')));
  var contractSel = make('select', '');
  cWrap.appendChild(contractSel);
  body.appendChild(cWrap);

  var pWrap = make('label', 'field vertical');
  pWrap.appendChild(make('span', 'k', t('chooseProject')));
  var projectSel = null;
  var lockedProject = (state.user && state.user.role !== 'Admin' && state.project) ? state.project : null;
  if (lockedProject) {
    var lockedVal = make('span', 'v', lockedProject.ProjectName + ' — ' + lockedProject.ProjectName);
    lockedVal.setAttribute('dir', 'auto');
    pWrap.appendChild(lockedVal);
  } else {
    projectSel = make('select', '');
    pWrap.appendChild(projectSel);
  }
  body.appendChild(pWrap);

  var notesWrap = make('label', 'field vertical');
  notesWrap.appendChild(make('span', 'k', t('notes')));
  var notes = make('textarea', '');
  notes.setAttribute('dir', 'auto');
  notes.rows = 2;
  notesWrap.appendChild(notes);
  body.appendChild(notesWrap);

  var actions = make('div', 'row');
  var save = btn(t('save'), 'primary');
  actions.appendChild(save);
  actions.appendChild(btn(t('cancel'), 'ghost', function () { clear(c); route(); }));
  c.appendChild(actions);

  api('contract.list', {}).then(function (res) {
    var list = (res && res.ok && res.data.contracts) || [];
    if (!list.length) {
      var o = make('option', '', t('noContracts')); o.value = ''; contractSel.appendChild(o);
      return;
    }
    list.forEach(function (ct) {
      var o = make('option', '', ct.ContractID + ' — ' + (ct.Vendor || ct.ContractNumber));
      o.value = ct.ContractID;
      contractSel.appendChild(o);
    });
  });

  if (projectSel) {
    api('project.list', {}).then(function (res) {
      var list = (res && res.ok && res.data.projects) || [];
      list.forEach(function (pr) {
        if (pr.Status !== 'Open') return;
        if (state.user.role !== 'Admin' && pr.IsStore) return;
        var o = make('option', '', pr.ProjectName + ' — ' + pr.ProjectName);
        o.value = pr.ProjectName;
        projectSel.appendChild(o);
      });
    });
  }

  save.addEventListener('click', function () {
    var payload = { DeviceType: typeSel.value };
    var latin = [[maker, 'Manufacturer'], [model, 'Model'], [serial, 'SerialNumber']];
    for (var i = 0; i < latin.length; i++) {
      var v = latin[i][0].value.trim();
      if (!v) continue;
      if (!latinOnly(v)) { setMsg(msg, t('latinOnly')); return; }
      payload[latin[i][1]] = v;
    }
    if (!payload.SerialNumber) { setMsg(msg, t('required') + ' (' + t('serial') + ')'); return; }
    if (!companySel.value) { setMsg(msg, t('required') + ' (' + t('company') + ')'); return; }
    payload.Company = companySel.value;
    if (lockedProject) {
      payload.ProjectName = lockedProject.ProjectName;
    } else {
      if (!projectSel.value) { setMsg(msg, t('required') + ' (' + t('chooseProject') + ')'); return; }
      payload.ProjectName = projectSel.value;
    }
    if (contractSel.value) payload.ContractID = contractSel.value;
    if (purchase.value.trim()) {
      if (!dateOk(purchase.value.trim())) { setMsg(msg, t('badDate')); return; }
      payload.PurchaseDate = purchase.value.trim();
    }
    if (warranty.value.trim()) {
      if (!dateOk(warranty.value.trim())) { setMsg(msg, t('badDate')); return; }
      payload.WarrantyEndDate = warranty.value.trim();
    }
    if (notes.value.trim()) payload.Notes = notes.value.trim();

    save.disabled = true; save.textContent = t('saving');
    api('device.add', payload).then(function (res) {
      save.disabled = false; save.textContent = t('save');
      if (res && res.ok) {
        clear(c);
        var newId = res.data.device.SerialNumber;
        route();
        setTimeout(function () { openDevice(newId); }, 600);
      } else {
        setMsg(msg, errorText(res && res.code));
      }
    });
  });
}

/* ----------------------------- transfer request --------------------------- */

function renderTransferForm(panel) {
  var host = panel || el('viewHost');
  if (!panel) dropFormCards();
  var c = panel ? make('div', '') : card(t('newTransfer'));
  if (!panel) { c.id = 'transferCard'; }
  host.appendChild(c);
  var body = make('div');
  c.appendChild(body);
  var msg = make('div', 'msg hidden');
  c.appendChild(msg);
  body.appendChild(make('p', 'sub', t('device') + ': ' + (state.device.SerialNumber || state.device.SerialNumber) +
    ' — ' + (state.device.ProjectName || '')));

  var destWrap = make('label', 'field vertical');
  destWrap.appendChild(make('span', 'k', t('destination')));
  var dest = make('select', '');
  destWrap.appendChild(dest);
  body.appendChild(destWrap);

  var reasonWrap = make('label', 'field vertical');
  reasonWrap.appendChild(make('span', 'k', t('reasonLabel')));
  var reason = make('textarea', '');
  reason.setAttribute('dir', 'auto');
  reason.rows = 3;
  reasonWrap.appendChild(reason);
  body.appendChild(reasonWrap);

  var actions = make('div', 'row');
  var send = btn(t('submit'), 'primary');
  actions.appendChild(send);
  actions.appendChild(btn(t('cancel'), 'ghost', function () { clear(c); }));
  c.appendChild(actions);

  api('transfer.targets', {}).then(function (res) {
    var list = (res && res.ok && res.data.targets) || [];
    if (!list.length) { setMsg(msg, t('noTargets')); send.disabled = true; return; }
    list.forEach(function (tg) {
      var o = make('option', '', tg.ProjectName + ' — ' + tg.ProjectName);
      o.value = tg.ProjectName;
      dest.appendChild(o);
    });
  });

  send.addEventListener('click', function () {
    if (!dest.value) { setMsg(msg, t('required') + ' (' + t('destination') + ')'); return; }
    if (!reason.value.trim()) { setMsg(msg, t('required') + ' (' + t('reasonLabel') + ')'); return; }
    send.disabled = true; send.textContent = t('saving');
    api('transfer.request', {
      SerialNumber: state.device.SerialNumber,
      ToProjectName: dest.value,
      Reason: reason.value.trim(),
      IdempotencyKey: newIdem()
    }).then(function (res) {
      send.disabled = false; send.textContent = t('submit');
      if (res && res.ok) {
        clear(c);
        openDevice(state.device.SerialNumber);
        var hostMsg = el('viewHost');
        var note = make('div', 'msg');
        note.textContent = t('requestSent');
        hostMsg.insertBefore(note, hostMsg.firstChild);
      } else {
        setMsg(msg, errorText(res && res.code));
      }
    });
  });
}

/* ------------------------------ admin views ------------------------------- */

function statusOptions(selected) {
  var sel = make('select', '');
  [['', ''], ['Active', 'stActive'], ['InTransit', 'stInTransit'], ['InCalibration', 'stInCalibration'], ['Retired', 'stRetired']]
    .forEach(function (pair) {
      var o = make('option', '', pair[1] ? t(pair[1]) : '—');
      o.value = pair[0];
      if (pair[0] === selected) o.selected = true;
      sel.appendChild(o);
    });
  return sel;
}

function renderAllDevices() {
  var host = el('viewHost');
  clear(host);
  var c = card(t('allDevices'));
  var msg = make('div', 'msg hidden');
  var filters = make('div', 'inline-form');
  var projectSel = make('select', '');
  var statusSel = statusOptions('');
  var projLabel = make('label', '', t('project'));
  projLabel.appendChild(projectSel);
  var statLabel = make('label', '', t('status'));
  statLabel.appendChild(statusSel);
  var coFilter = companyOptions('', true);
  var coLabel = make('label', '', t('company'));
  coLabel.appendChild(coFilter);
  filters.appendChild(projLabel);
  filters.appendChild(statLabel);
  filters.appendChild(coLabel);
  c.appendChild(filters);
  var toolsRow = make('div', 'row');
  toolsRow.appendChild(btn(t('addDevice'), 'primary sm', function () { renderAddDeviceForm(); }));
  if (state.user && state.user.role === 'Admin') {
    toolsRow.appendChild(btn(t('seedTestBtn'), 'ghost sm', function () {
      api('data.seedTest', {}).then(function (r) {
        if (r && r.ok) { setMsg(msg, t('testSeeded'), true); load(); } else { setMsg(msg, errorText(r && r.code)); }
      });
    }));
    toolsRow.appendChild(btn(t('resetDummyBtn'), 'danger sm', function () {
      if (!window.confirm(t('confirmReset'))) return;
      api('data.resetDummy', {}).then(function (r) {
        if (r && r.ok) { setMsg(msg, t('testReset'), true); load(); } else { setMsg(msg, errorText(r && r.code)); }
      });
    }));
  }
  c.appendChild(toolsRow);
  c.appendChild(msg);
  var body = make('div');
  c.appendChild(body);
  host.appendChild(c);

  function load() {
    var payload = {};
    if (projectSel.value) payload.projectName = projectSel.value;
    if (statusSel.value) payload.status = statusSel.value;
    if (coFilter.value) payload.company = coFilter.value;
    var first = state.bootDevices ? { ok: true, data: { devices: state.bootDevices } } : null;
    state.bootDevices = null;
    (first ? Promise.resolve(first) : api('device.list', payload)).then(function (res) {
      clear(body);
      if (!res || !res.ok) { setMsg(msg, errorText(res && res.code)); return; }
      setMsg(msg, '');
      var rows = (res.data.devices || []).map(function (d) {
        var actions = make('td');
        actions.appendChild(btn(d.Status === 'Retired' ? t('reopen') : t('close'), 'ghost sm', function () {
          api(d.Status === 'Retired' ? 'device.unretire' : 'device.retire', { SerialNumber: d.SerialNumber }).then(function (r) {
            if (r && r.ok) { setMsg(msg, t('done'), true); load(); } else { setMsg(msg, errorText(r && r.code)); }
          });
        }));
        var tr = deviceRow(d, null);
        tr.appendChild(textCell(d.ProjectName, true));
        actions.appendChild(btn(t('detailsBtn'), 'ghost sm', function () { openDevice(d.SerialNumber); }));
        tr.appendChild(actions);
        return tr;
      });
      if (!rows.length) { body.appendChild(make('p', 'sub', t('noDevices'))); return; }
      body.appendChild(table([t('serial'), t('company'), t('model'), t('status'), t('nextCal'), t('project'), t('actions')], rows));
      try { performance.mark('idb:data'); } catch (e) {}
    });
  }

  projectSel.addEventListener('change', load);
  statusSel.addEventListener('change', load);
  coFilter.addEventListener('change', load);

  function fillProjects(list) {
    clear(projectSel);
    var all = make('option', '', '—');
    all.value = '';
    projectSel.appendChild(all);
    (list || []).forEach(function (p) {
      var o = make('option', '', p.ProjectName + ' (' + p.ProjectName + ')');
      o.value = p.ProjectName;
      projectSel.appendChild(o);
    });
  }

  // Paint from the boot payload first; the project filter must never gate the table.
  var bootedProjects = state.bootProjects;
  state.bootProjects = null;
  if (bootedProjects) fillProjects(bootedProjects);
  load();
  if (!bootedProjects) {
    api('project.list', {}).then(function (res) {
      if (res && res.ok) fillProjects(res.data.projects);
    });
  }
}

function renderProjects() {
  var host = el('viewHost');
  clear(host);
  var c = card(t('navProjects'));
  var msg = make('div', 'msg hidden');
  c.appendChild(msg);
  var body = make('div');
  c.appendChild(body);

  var form = make('div', 'inline-form');
  var nameLabel = make('label', '', t('projectName'));
  var nameInput = make('input', ''); nameInput.type = 'text';
  nameLabel.appendChild(nameInput);
  var leadLabel = make('label', '', t('lead'));
  var leadSelect = make('select', '');
  leadLabel.appendChild(leadSelect);
  form.appendChild(nameLabel);
  form.appendChild(leadLabel);
  form.appendChild(btn(t('create'), 'primary', function () {
    var payload = { ProjectName: nameInput.value.trim() };
    if (leadSelect.value) payload.LeadEmail = leadSelect.value;
    api('project.create', payload).then(function (r) {
      if (r && r.ok) { setMsg(msg, t('done'), true); nameInput.value = ''; load(); }
      else { setMsg(msg, errorText(r && r.code) + ' ' + ((r && r.message) || '')); }
    });
  }));
  c.appendChild(form);
  host.appendChild(c);

  var leaders = [];
  api('user.list', {}).then(function (res) {
    if (res && res.ok) {
      leaders = (res.data.users || []).filter(function (u) { return u.Role === 'TeamLeader' && String(u.Active).toUpperCase() === 'TRUE'; });
      leaders.forEach(function (u) {
        var o = make('option', '', u.Email);
        o.value = u.Email;
        leadSelect.appendChild(o);
      });
    }
    load();
  });

  function load() {
    api('project.list', {}).then(function (res) {
      clear(body);
      if (!res || !res.ok) { setMsg(msg, errorText(res && res.code)); return; }
      var rows = (res.data.projects || []).map(function (p) {
        var actions = make('td');
        if (!(String(p.IsStore).toUpperCase() === 'TRUE')) {
          actions.appendChild(btn(p.Status === 'Open' ? t('close') : t('reopen'), 'ghost sm', function () {
            api(p.Status === 'Open' ? 'project.close' : 'project.reopen', { ProjectName: p.ProjectName }).then(function (r) {
              if (r && r.ok) { setMsg(msg, t('done'), true); load(); }
              else { setMsg(msg, errorText(r && r.code) + ' ' + ((r && r.message) || '')); }
            });
          }));
          var sel = make('select', '');
          var none = make('option', '', t('noLead')); none.value = '';
          sel.appendChild(none);
          leaders.forEach(function (u) {
            var o = make('option', '', u.Email);
            o.value = u.Email;
            if (u.Email === p.LeadEmail) o.selected = true;
            sel.appendChild(o);
          });
          sel.addEventListener('change', function () {
            api('project.assignLead', { ProjectName: p.ProjectName, LeadEmail: sel.value }).then(function (r) {
              if (r && r.ok) { setMsg(msg, t('done'), true); load(); }
              else { setMsg(msg, errorText(r && r.code) + ' ' + ((r && r.message) || '')); }
            });
          });
          actions.appendChild(sel);
        }
        var tr = make('tr');
        tr.appendChild(textCell(p.ProjectName, true));
        tr.appendChild(textCell(p.ProjectName));
        tr.appendChild(textCell(String(p.IsStore).toUpperCase() === 'TRUE' ? 'STORE' : t(p.Status === 'Open' ? 'projectOpen' : 'projectClosed')));
        tr.appendChild(textCell(p.LeadEmail));
        tr.appendChild(textCell(p.OpenedAt, true));
        tr.appendChild(textCell(p.ClosedAt, true));
        tr.appendChild(actions);
        return tr;
      });
      body.appendChild(table([t('project'), t('projectName'), t('status'), t('lead'), t('openedAt'), t('closedAt'), t('actions')], rows));
    });
  }
}

function transferStateLabel(s) {
  var map = {
    PendingAdmin: 'pending', Approved: 'approved', Completed: 'completed',
    RejectedByAdmin: 'rejectedAdmin', RejectedByReceiver: 'rejectedReceiver',
    Cancelled: 'cancelled', Expired: 'expired'
  };
  return t(map[s] || 'pending');
}

function renderTransfers() {
  var host = el('viewHost');
  clear(host);
  var c = card(t('navTransfers'));
  var msg = make('div', 'msg hidden');
  c.appendChild(msg);
  var body = make('div');
  c.appendChild(body);
  host.appendChild(c);

  function decide(r, decision, note, kind) {
    var action = kind === 'receiver' ? 'transfer.confirm' : 'transfer.decide';
    var payload = kind === 'receiver'
      ? { RequestID: r.RequestID, Decision: decision, ReceiverNote: note }
      : { RequestID: r.RequestID, Decision: decision, DecisionNote: note };
    api(action, payload).then(function (x) {
      if (x && x.ok) { setMsg(msg, t('done'), true); load(); } else { setMsg(msg, errorText(x && x.code)); }
    });
  }

  function load() {
    api('transfer.list', {}).then(function (res) {
      clear(body);
      if (!res || !res.ok) { setMsg(msg, errorText(res && res.code)); return; }
      var list = res.data.requests || [];
      if (!list.length) { body.appendChild(make('p', 'sub', t('noTransfers'))); return; }
      deviceLabelMap().then(function (labels) {
      var rows = list.map(function (r) {
        var noteWrap = make('td');
        var note = make('input', '');
        note.setAttribute('dir', 'auto');
        note.placeholder = t('decisionNote');
        noteWrap.appendChild(note);

        var actions = make('td');
        if (state.user.role === 'Admin' && r.State === 'PendingAdmin') {
          actions.appendChild(btn(t('approve'), 'primary sm', function () { decide(r, 'approve', note.value.trim(), 'admin'); }));
          actions.appendChild(btn(t('reject'), 'danger sm', function () { decide(r, 'reject', note.value.trim(), 'admin'); }));
        }
        if (r.State === 'Approved') {
          actions.appendChild(btn(t('confirmReceipt'), 'primary sm', function () { decide(r, 'confirm', note.value.trim(), 'receiver'); }));
          actions.appendChild(btn(t('rejectReceipt'), 'danger sm', function () { decide(r, 'reject', note.value.trim(), 'receiver'); }));
        }
        var tr = make('tr');
        tr.appendChild(textCell(r.RequestID, true));
        tr.appendChild(textCell(labels[r.SerialNumber] || r.SerialNumber, true));
        tr.appendChild(textCell(r.FromProjectName, true));
        tr.appendChild(textCell(r.ToProjectName, true));
        tr.appendChild(textCell(transferStateLabel(r.State)));
        tr.appendChild(textCell(r.RequestedBy));
        tr.appendChild(textCell(r.Reason || ''));
        tr.appendChild(noteWrap);
        tr.appendChild(actions);
        return tr;
      });
      body.appendChild(table([t('requestId'), t('device'), t('from'), t('to'), t('state'), t('requestedBy'),
        t('requestReason'), t('decisionNote'), t('actions')], rows));
      });
    });
  }
  load();
}

function renderMovement() {
 var host = el('viewHost');
 clear(host);
 var c = card(t('navMovement'));
 var msg = make('div', 'msg hidden');
 c.appendChild(msg);
 var body = make('div');
 c.appendChild(body);
 host.appendChild(c);
 api('movement.list', {}).then(function (res) {
 if (!res || !res.ok) { setMsg(msg, errorText(res && res.code)); return; }
 var list = res.data.movements || [];
 if (!list.length) { body.appendChild(make('p', 'sub', t('noLogs'))); return; }
 var map = { InitialAssignment: 'initialAssignment', Transfer: 'transfer', Correction: 'correction', AutoReturn: 'autoReturn' };
 deviceLabelMap().then(function (labels) {
 body.appendChild(table([t('movementType'), t('device'), t('from'), t('to'), t('movedAt'), t('by'), t('notes')],
 list.map(function (m) {
 return [
 textCell(t(map[m.MovementType] || m.MovementType)),
 textCell(labels[m.SerialNumber] || m.SerialNumber, true),
 textCell(m.FromProjectName, true),
 textCell(m.ToProjectName, true),
 textCell(m.MovedAt, true),
 textCell(m.ConfirmedBy),
 textCell(m.Notes)
 ];
 })));
 });
 });
}

function renderAudit() {
 var host = el('viewHost');
 clear(host);
 var c = card(t('navAudit'));
 var msg = make('div', 'msg hidden');
 c.appendChild(msg);
 var body = make('div');
 c.appendChild(body);
 host.appendChild(c);
 api('audit.list', {}).then(function (res) {
 if (!res || !res.ok) { setMsg(msg, errorText(res && res.code)); return; }
 var list = res.data.logs || [];
 if (!list.length) { body.appendChild(make('p', 'sub', t('noLogs'))); return; }
 list.sort(function (a, b) { return a.At < b.At ? 1 : -1; });
 body.appendChild(table([t('logId'), t('at'), t('email'), t('actorType'), t('action'), t('entityType'), t('entityId'), t('detailsLabel')],
 list.slice(0, 200).map(function (l) {
 return [
 textCell(l.LogID, true), textCell(l.At, true), textCell(l.Email), textCell(l.ActorType),
 textCell(l.Action), textCell(l.EntityType), textCell(l.EntityID, true), textCell(l.Details)
 ];
 })));
 });
}

function renderUpcoming() {
 var host = el('viewHost');
 clear(host);
 var c = card(t('upcomingTitle'));
 var msg = make('div', 'msg hidden');
 c.appendChild(msg);
 var body = make('div');
 c.appendChild(body);
 host.appendChild(c);
 api('reports.upcoming', {}).then(function (res) {
 if (!res || !res.ok) { setMsg(msg, errorText(res && res.code)); return; }
 var list = res.data.devices || [];
 if (!list.length) { body.appendChild(make('p', 'sub', t('stateOk'))); return; }
 body.appendChild(table([t('serial'), t('company'), t('model'), t('nextCal'), t('status')],
 list.map(function (d) {
 var td = make('td');
 td.appendChild(make('span', calClass(d), calLabel(d)));
 return [
 textCell(d.SerialNumber, true),
 textCell(companyLabel(d)),
 textCell((d.Manufacturer ? d.Manufacturer + ' ' : '') + (d.Model || '')),
 textCell(d.NextCalibrationDate, true),
 td
 ];
 })));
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

  var stored = readToken();
  if (stored) {
    var who = jwtEmail(stored);
    var cachedNow = readBootCache(who);
    purgeOldBootCaches(who);
    if (cachedNow) { applyBoot(cachedNow); refreshHint(); }
    else renderLoadingShell(who);
    afterSignIn(stored);
  }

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
/* Instrument DB - frontend
 * Token lives in memory only. Every API call is a POST with the token in the body.
 * Every visible string comes from I18N below.
 */
'use strict';

var CONFIG = {
  clientId: '118328281080-agh9snkhm9qcembt8ggatqph10g90r27.apps.googleusercontent.com',
  apiUrl: 'https://script.google.com/macros/s/AKfycbxKV_-H6FUFjbb_UEazRMUAnnVEJw9Ij0PI3iHP8JIlN2YtyH2dLdaJSwlYr86xavPv/exec',
  appVersion: '1.0.0-m37'
};

var I18N = {
  ar: {
    dir: 'rtl', lang: 'ar',
    brand: 'قاعدة بيانات الأجهزة', brandSub: 'إدارة أجهزة المساحة',
    signinTitle: 'تسجيل الدخول',
    signinSub: 'ادخل بحساب Google المسجل عند المدير. مفيش تسجيل ذاتي.',
    signedInAs: 'مسجل الدخول', roleAdmin: 'مدير', roleLeader: 'قائد فريق', signOut: 'تسجيل الخروج',
    navDevices: 'أجهزتي', navAllDevices: 'كل الأجهزة', navProjects: 'المشاريع',
    navTransfers: 'التحويلات', navMovement: 'سجل الحركة', navAudit: 'سجل العمليات',
    navUpcoming: 'المعايرة القادمة',
    myDevices: 'أجهزتي', allDevices: 'كل الأجهزة', openProject: 'المشروع',
    storeAvailable: 'متاح في المخزن', noDevices: 'مفيش أجهزة.',
    serial: 'السيريال', type: 'النوع', maker: 'المصنّع', model: 'الموديل', company: 'الشركة', companyNone: 'غير محددة', companySet: 'الشركة',
    custodian: 'العهدة', custodianAll: 'العهدة (الكل)', custodianNone: 'بدون عهدة', custodianFilter: 'بحث بالعهدة',
    loading: 'جاري التحميل…', refreshing: 'تحديث…',
    status: 'الحالة', holder: 'الحيازة', lastCal: 'آخر معايرة', nextCal: 'المعايرة القادمة',
    notes: 'ملاحظات', contract: 'العقد', project: 'المشروع', projectName: 'اسم المشروع',
    back: 'رجوع', details: 'تفاصيل الجهاز', calibrations: 'سجل المعايرات',
    newCalibration: 'تسجيل معايرة',
    certNumber: 'رقم الشهادة', calDate: 'تاريخ المعايرة', nextDate: 'المعايرة القادمة',
    vendor: 'التوكيل', sentDate: 'تاريخ التسليم للتوكيل', receiptDate: 'تاريخ استلام الإيصال',
    deliveryDate: 'تاريخ الاستلام من التوكيل', maintenance: 'فيه صيانة؟', yes: 'نعم', no: 'لا',
    cost: 'تكلفة الصيانة', maintNotes: 'ملاحظات الصيانة',
    certificate: 'صورة الشهادة (JPG أو PNG أو PDF حتى 5 ميجا)',
    save: 'حفظ', saving: 'جاري الحفظ...', cancel: 'إلغاء', close: 'قفل', reopen: 'إعادة فتح',
    create: 'إنشاء', add: 'إضافة', assign: 'تعيين', approve: 'موافقة', reject: 'رفض',
    confirmReceipt: 'تأكيد الاستلام', lead: 'القائد', openedAt: 'تاريخ الفتح',
    closedAt: 'تاريخ القفل', closedBy: 'قفله', devices: 'الأجهزة', actions: 'إجراءات',
    noLead: 'بدون قائد', projectClosed: 'مقفول', projectOpen: 'مفتوح',
    requestId: 'رقم الطلب', device: 'الجهاز', from: 'من', to: 'إلى', state: 'الحالة',
    requestedBy: 'طلبه', requestedAt: 'تاريخ الطلب', reason: 'السبب', decisionNote: 'ملاحظة القرار',
    pending: 'بانتظار المدير', approved: 'موافق عليه', completed: 'مكتمل',
    rejectedAdmin: 'مرفوض من المدير', rejectedReceiver: 'مرفوض من المستقبل',
    cancelled: 'ملغي', expired: 'منتهي', noTransfers: 'مفيش تحويلات.',
    movementType: 'نوع الحركة', movedAt: 'الوقت', by: 'بواسطة',
    initialAssignment: 'إسناد أولي', transfer: 'تحويل', correction: 'تصحيح', autoReturn: 'رجوع تلقائي',
    logId: 'رقم', at: 'الوقت', email: 'المستخدم', actorType: 'النوع', action: 'العملية',
    entityType: 'النوع', entityId: 'المعرّف', detailsLabel: 'تفاصيل', noLogs: 'مفيش سجلات.',
    upcomingTitle: 'المعايرة القادمة', overdue: 'فاتت', due30: 'بعد ٣٠ يوم', due60: 'بعد ٦٠ يوم',
    stateNone: 'غير مسجلة', stateOk: 'سارية', stateOverdue: 'فاتت',
    stActive: 'شغال', stInTransit: 'في التحويل', stInCalibration: 'عند التوكيل', stRetired: 'خارج الخدمة',
    voided: 'ملغاة', days: 'يوم',
    latinOnly: 'هذا الحقل بالإنجليزي فقط (حروف لاتينية).', required: 'مطلوب.',
    badDate: 'التاريخ لازم يكون yyyy-mm-dd.', nextAfterCal: 'تاريخ المعايرة القادمة لازم يكون بعد تاريخ المعايرة.',
    saved: 'تم الحفظ.', done: 'تم.', failed: 'فشل: ',
    authRequired: 'محتاج تسجيل دخول.', notAuthorized: 'غير مصرح لك بالدخول.',
    userInactive: 'حسابك موقوف.', network: 'مشكلة في الاتصال. جرّب تاني.',
    generic: 'حصل خطأ.', forbidden: 'العملية دي مش مسموحة لحسابك.',
    fileTooBig: 'الملف أكبر من ٥ ميجا.', footer: 'الإصدار',
    handoverTitle: 'تسليم الجهاز للتوكيل', completeTitle: 'استلام الجهاز من التوكيل',
    receiptNumber: 'رقم إيصال التسليم', vendorAuto: 'التوكيل (من العقد)',
    noContract: 'الجهاز مش مربوط بعقد، فالتوكيل هيتسجل فاضي.',
    openCalExists: 'فيه معايرة مفتوحة للجهاز ده بالفعل.',
    nextAutoHint: 'افتراضي: ٣ شهور ناقص يوم، وتقدر تغيّره.',
    receiptHint: 'افتراضي: نفس تاريخ المعايرة.',
    deliveryToVendor: 'تاريخ التسليم للتوكيل', receiptFromVendor: 'تاريخ الاستلام من التوكيل',
    recordReceipt: 'تسجيل الاستلام', receiptOptional: 'سيبه فاضي لحد ما تستلم الجهاز.',
    futureDate: 'التاريخ مينفعش يكون في المستقبل.',
    completeBtn: 'إتمام المعايرة', handoverBtn: 'تسليم للتوكيل',
    stage1Done: 'تم التسليم. كمّل بيانات الاستلام.',
    newTransfer: 'طلب تحويل', destination: 'المشروع الوجهة', reasonLabel: 'سبب التحويل',
    submit: 'إرسال', requestSent: 'تم إرسال الطلب.', noTargets: 'مفيش مشاريع مفتوحة.',
    rejectReceipt: 'رفض الاستلام', receiverNote: 'ملاحظة الاستلام', requestReason: 'سبب الطلب',
    pickDevice: 'اختار جهاز من مشروعك الأول.',
    addDevice: 'إضافة جهاز', deviceAdded: 'تمت إضافة الجهاز.',
    purchaseDate: 'تاريخ الشراء', warrantyEnd: 'نهاية الضمان',
    chooseProject: 'المشروع', chooseContract: 'العقد', deviceTypeLabel: 'النوع',
    noContracts: 'مفيش عقود مسجلة.', detailsBtn: 'تفاصيل',
    seedTestBtn: 'إضافة بيانات تجريبية', resetDummyBtn: 'مسح البيانات التجريبية',
    confirmReset: 'هيمسح البيانات التجريبية بس (اللي مكتوب عليها TEST FIXTURE). متأكد؟',
    testSeeded: 'تمت إضافة البيانات التجريبية.', testReset: 'تم مسح البيانات التجريبية.'
  },
  en: {
    dir: 'ltr', lang: 'en',
    brand: 'Instrument DB', brandSub: 'Survey instrument management',
    signinTitle: 'Sign in',
    signinSub: 'Use the Google account your manager registered. There is no self sign-up.',
    signedInAs: 'Signed in', roleAdmin: 'Admin', roleLeader: 'Team leader', signOut: 'Sign out',
    navDevices: 'My devices', navAllDevices: 'All devices', navProjects: 'Projects',
    navTransfers: 'Transfers', navMovement: 'Movement log', navAudit: 'Audit log',
    navUpcoming: 'Upcoming calibrations',
    myDevices: 'My devices', allDevices: 'All devices', openProject: 'Project',
    storeAvailable: 'Available in store', noDevices: 'No devices.',
    serial: 'Serial', type: 'Type', maker: 'Manufacturer', model: 'Model', company: 'Company', companyNone: 'Not set', companySet: 'Company',
    custodian: 'Custodian', custodianAll: 'Custodian (all)', custodianNone: 'No custodian', custodianFilter: 'Search custodian',
    loading: 'Loading…', refreshing: 'Refreshing…',
    status: 'Status', holder: 'Holder', lastCal: 'Last calibration', nextCal: 'Next calibration',
    notes: 'Notes', contract: 'Contract', project: 'Project', projectName: 'Project name',
    back: 'Back', details: 'Device detail', calibrations: 'Calibration history',
    newCalibration: 'Record calibration',
    certNumber: 'Certificate number', calDate: 'Calibration date', nextDate: 'Next calibration',
    vendor: 'Vendor', sentDate: 'Sent date', receiptDate: 'Receipt date',
    deliveryDate: 'Delivery date', maintenance: 'Had maintenance?', yes: 'Yes', no: 'No',
    cost: 'Maintenance cost', maintNotes: 'Maintenance notes',
    certificate: 'Certificate image (JPG, PNG or PDF up to 5 MB)',
    save: 'Save', saving: 'Saving...', cancel: 'Cancel', close: 'Close', reopen: 'Reopen',
    create: 'Create', add: 'Add', assign: 'Assign', approve: 'Approve', reject: 'Reject',
    confirmReceipt: 'Confirm receipt', lead: 'Lead', openedAt: 'Opened',
    closedAt: 'Closed', closedBy: 'Closed by', devices: 'Devices', actions: 'Actions',
    noLead: 'No lead', projectClosed: 'Closed', projectOpen: 'Open',
    requestId: 'Request', device: 'Device', from: 'From', to: 'To', state: 'State',
    requestedBy: 'Requested by', requestedAt: 'Requested', reason: 'Reason', decisionNote: 'Decision note',
    pending: 'Waiting for admin', approved: 'Approved', completed: 'Completed',
    rejectedAdmin: 'Rejected by admin', rejectedReceiver: 'Rejected by receiver',
    cancelled: 'Cancelled', expired: 'Expired', noTransfers: 'No transfers.',
    movementType: 'Movement', movedAt: 'When', by: 'By',
    initialAssignment: 'Initial assignment', transfer: 'Transfer', correction: 'Correction', autoReturn: 'Auto return',
    logId: '#', at: 'When', email: 'User', actorType: 'Actor', action: 'Action',
    entityType: 'Entity type', entityId: 'Entity id', detailsLabel: 'Details', noLogs: 'No log rows.',
    upcomingTitle: 'Upcoming calibrations', overdue: 'Overdue', due30: 'Due in 30 days', due60: 'Due in 60 days',
    stateNone: 'Not recorded', stateOk: 'Valid', stateOverdue: 'Overdue',
    stActive: 'Active', stInTransit: 'In transit', stInCalibration: 'At vendor', stRetired: 'Retired',
    voided: 'Voided', days: 'days',
    latinOnly: 'This field accepts Latin characters only.', required: 'Required.',
    badDate: 'Date must be yyyy-mm-dd.', nextAfterCal: 'Next calibration must be after the calibration date.',
    saved: 'Saved.', done: 'Done.', failed: 'Failed: ',
    authRequired: 'Sign-in required.', notAuthorized: 'You are not authorised to sign in.',
    userInactive: 'Your account is suspended.', network: 'Connection problem. Try again.',
    generic: 'Something went wrong.', forbidden: 'Your account cannot do this.',
    handoverTitle: 'Hand device to vendor', completeTitle: 'Receive device from vendor',
    receiptNumber: 'Hand-over receipt number', vendorAuto: 'Vendor (from contract)',
    noContract: 'This device has no contract, so the vendor will be stored empty.',
    openCalExists: 'This device already has a calibration in progress.',
    nextAutoHint: 'Default: 3 months minus one day, editable.',
    receiptHint: 'Default: same as the calibration date.',
    deliveryToVendor: 'Delivery date to vendor', receiptFromVendor: 'Receipt date from vendor',
    recordReceipt: 'Record receipt', receiptOptional: 'Leave empty until the device comes back.',
    futureDate: 'The date cannot be in the future.',
    completeBtn: 'Complete calibration', handoverBtn: 'Hand over to vendor',
    stage1Done: 'Handed over. Now fill in the return details.',
    newTransfer: 'Request transfer', destination: 'Destination project', reasonLabel: 'Reason',
    submit: 'Send', requestSent: 'Request sent.', noTargets: 'No open projects.',
    rejectReceipt: 'Reject receipt', receiverNote: 'Receipt note', requestReason: 'Reason',
    pickDevice: 'Pick a device in one of your projects first.',
    addDevice: 'Add device', deviceAdded: 'Device added.',
    purchaseDate: 'Purchase date', warrantyEnd: 'Warranty end',
    chooseProject: 'Project', chooseContract: 'Contract', deviceTypeLabel: 'Type',
    noContracts: 'No contracts yet.', detailsBtn: 'Details',
    seedTestBtn: 'Add test data', resetDummyBtn: 'Remove test data',
    confirmReset: 'This removes only the test fixtures marked TEST FIXTURE. Continue?',
    testSeeded: 'Test data added.', testReset: 'Test data removed.',
    fileTooBig: 'The file is larger than 5 MB.', footer: 'Version'
  }
};

var state = {
  token: null, user: null, lang: 'ar', theme: 'light',
  view: 'devices', devices: [], device: null, calibrations: [],
  project: null, storeAvailable: 0, users: [], projects: [], transfers: [],
  bootProjects: null, bootFor: null, deviceTab: 'detail'
};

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
function btn(label, cls, onClick) {
  var b = make('button', cls || 'ghost', label);
  b.type = 'button';
  if (onClick) b.addEventListener('click', onClick);
  return b;
}
function textCell(text, mono) {
  var td = make('td', mono ? 'mono' : '');
  td.setAttribute('dir', 'auto');
  td.textContent = text === null || text === undefined || text === '' ? '—' : String(text);
  return td;
}
function table(headers, rows) {
  var tbl = make('table', 'grid');
  var thead = make('thead');
  var hr = make('tr');
  headers.forEach(function (h) { hr.appendChild(make('th', '', h)); });
  thead.appendChild(hr);
  tbl.appendChild(thead);
  var tbody = make('tbody');
  rows.forEach(function (cells) {
    if (cells && cells.nodeType === 1) { tbody.appendChild(cells); return; }
    var tr = make('tr');
    cells.forEach(function (c) {
      if (c && c.nodeType === 1) tr.appendChild(c); else tr.appendChild(textCell(c));
    });
    tbody.appendChild(tr);
  });
  tbl.appendChild(tbody);
  return tbl;
}
function card(title, subText) {
  var c = make('div', 'card');
  if (title) c.appendChild(make('h2', '', title));
  if (subText) c.appendChild(make('p', 'sub', subText));
  return c;
}
function setMsg(node, text, ok) {
  node.textContent = text || '';
  node.className = text ? ('msg ' + (ok ? 'ok' : 'error')) : 'msg hidden';
}

function applyLang(lang) {
  state.lang = lang;
  document.documentElement.lang = I18N[lang].lang;
  document.documentElement.dir = I18N[lang].dir;
  el('brand').firstChild.nodeValue = t('brand') + ' ';
  el('brandSub').textContent = t('brandSub');
  el('signinTitle').textContent = t('signinTitle');
  el('signinSub').textContent = t('signinSub');
  el('langBtn').textContent = lang === 'ar' ? 'EN' : 'ع';
  el('signOutBtn').textContent = t('signOut');
  el('footer').textContent = t('footer') + ' ' + CONFIG.appVersion;
  if (state.user) { renderUser(); renderNav(); route(); }
  try { localStorage.setItem('instrumentdb.lang', lang); } catch (e) {}
}

function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  el('themeBtn').textContent = theme === 'dark' ? '☀' : '☾';
  try { localStorage.setItem('instrumentdb.theme', theme); } catch (e) {}
}

function renderUser() {
  clear(el('whoami'));
  el('whoami').appendChild(make('span', '', t('signedInAs') + ': '));
  el('whoami').appendChild(make('b', '', state.user.email));
  el('roleBadge').textContent = state.user.role === 'Admin' ? t('roleAdmin') : t('roleLeader');
  el('signinCard').classList.add('hidden');
  el('appCard').classList.remove('hidden');
  el('workArea').classList.remove('hidden');
}

function showError(message) {
  el('signinMsg').textContent = message;
  el('signinMsg').classList.remove('hidden');
}

function errorText(code) {
  if (code === 'NOT_AUTHORIZED') return t('notAuthorized');
  if (code === 'FORBIDDEN') return t('forbidden');
  if (code === 'USER_INACTIVE') return t('userInactive');
  if (code === 'AUTH_REQUIRED' || code === 'TOKEN_REJECTED' || code === 'TOKEN_EXPIRED') return t('authRequired');
  if (code === 'NETWORK') return t('network');
  return t('generic') + ' (' + code + ')';
}

function api(action, payload) {
  var body = JSON.stringify({ idToken: state.token, action: action, payload: payload || {}, appVersion: CONFIG.appVersion });
  return fetch(CONFIG.apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: body,
    redirect: 'follow'
  }).then(function (res) { return res.json(); }).catch(function () {
    return { ok: false, code: 'NETWORK' };
  });
}

/* ---------------------------------- auth ---------------------------------- */

var TOKEN_KEY = 'idb.token';

function jwtExp(token) {
  try {
    var part = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    var json = JSON.parse(atob(part + '==='.slice((part.length + 3) % 4)));
    return json.exp ? json.exp * 1000 : 0;
  } catch (e) { return 0; }
}

function saveToken(t) {
  try { localStorage.setItem(TOKEN_KEY, JSON.stringify({ token: t, exp: jwtExp(t) })); } catch (e) {}
}

// The token outlives the tab: reopening inside its lifetime boots with no Google round trip.
function readToken() {
  var raw = null;
  try { raw = localStorage.getItem(TOKEN_KEY); } catch (e) { raw = null; }
  if (!raw) {
    try {
      raw = sessionStorage.getItem(TOKEN_KEY);
      if (raw) { localStorage.setItem(TOKEN_KEY, raw); sessionStorage.removeItem(TOKEN_KEY); }
    } catch (e) { raw = null; }
  }
  if (!raw) return null;
  try {
    var o = JSON.parse(raw);
    if (!o || !o.token || !o.exp || o.exp - Date.now() < 60000) { clearToken(); return null; }
    return o.token;
  } catch (e) { return null; }
}

function clearToken() {
  try { localStorage.removeItem(TOKEN_KEY); } catch (e) {}
  try { sessionStorage.removeItem(TOKEN_KEY); } catch (e) {}
}

var BOOT_PREFIX = 'idb.boot.';
var BOOT_MAX_AGE = 86400000;

function bootKeyFor(email) {
  return BOOT_PREFIX + String(email || '').toLowerCase() + '.' + CONFIG.appVersion;
}

/** Purge payloads written by an older release: a new build never shows old shapes. */
function purgeOldBootCaches(keepEmail) {
  try {
    var keep = keepEmail ? bootKeyFor(keepEmail) : null;
    var drop = [];
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i);
      if (k && k.indexOf(BOOT_PREFIX) === 0 && k !== keep) drop.push(k);
    }
    for (var d = 0; d < drop.length; d++) localStorage.removeItem(drop[d]);
    sessionStorage.removeItem('idb.boot');
  } catch (e) {}
}

function applyBoot(d) {
  clearRefreshHint();
  state.user = { email: d.email, role: d.role, openProject: d.openProject };
  state.bootDevices = d.devices || [];
  state.bootStore = d.storeAvailable || 0;
  state.bootProject = d.project || null;
  state.bootProjects = d.projects || null;
  state.view = d.role === 'Admin' ? 'alldevices' : 'devices';
  renderUser();
  renderNav();
  route();
}

function readBootCache(email) {
  try {
    var raw = localStorage.getItem(bootKeyFor(email));
    if (!raw) return null;
    var o = JSON.parse(raw);
    if (!o || !o.at || !o.data || o.v !== CONFIG.appVersion) return null;
    if ((Date.now() - o.at) > BOOT_MAX_AGE) { localStorage.removeItem(bootKeyFor(email)); return null; }
    return o.data;
  } catch (e) { return null; }
}

function writeBootCache(d) {
  try {
    purgeOldBootCaches(d.email);
    localStorage.setItem(bootKeyFor(d.email), JSON.stringify({ v: CONFIG.appVersion, at: Date.now(), data: d }));
  } catch (e) {}
}

function jwtEmail(token) {
  try {
    var part = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    var json = JSON.parse(atob(part + '==='.slice((part.length + 3) % 4)));
    return String(json.email || '').toLowerCase();
  } catch (e) { return ''; }
}

function afterSignIn(credential) {
  if (state.user && state.token === credential) return;
  var who = jwtEmail(credential);
  if (state.user && who && who === String(state.user.email).toLowerCase()) {
    state.token = credential;
    saveToken(credential);
    return;
  }
  // Google Identity Services can deliver the same credential twice; one boot per account.
  if (who && state.bootFor === who) {
    state.token = credential;
    saveToken(credential);
    return;
  }
  if (who) state.bootFor = who;
  state.token = credential;
  saveToken(credential);
  el('signinMsg').classList.add('hidden');
  var cached = readBootCache(who);
  if (cached) { applyBoot(cached); refreshHint(); }
  api('boot', {}).then(function (res) {
    if (res && res.ok) {
      writeBootCache(res.data);
      applyBoot(res.data);
    } else if (!cached) {
      // No cached screen to fall back on: put the sign-in card back so a failed
      // first call never leaves the loading shell with no way forward.
      state.token = null;
      clearToken();
      clearRefreshHint();
      el('appCard').classList.add('hidden');
      el('workArea').classList.add('hidden');
      el('signinCard').classList.remove('hidden');
      el('viewHost').innerHTML = '';
      showError(errorText(res && res.code));
    }
  });
}

function signOut() {
  state.token = null;
  clearToken();
  purgeOldBootCaches(null);
  state.bootDevices = null;
  state.bootProjects = null;
  state.bootFor = null;
  state.user = null;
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
    auto_select: true,
    ux_mode: 'popup'
  });
  google.accounts.id.renderButton(el('gsi'), {
    theme: state.theme === 'dark' ? 'filled_black' : 'outline',
    size: 'large', text: 'signin_with',
    locale: state.lang === 'ar' ? 'ar' : 'en'
  });
}

/* ---------------------------------- nav ----------------------------------- */

var VIEWS = {
  devices: { label: 'navDevices', roles: ['TeamLeader', 'Admin'] },
  alldevices: { label: 'navAllDevices', roles: ['Admin'] },
  projects: { label: 'navProjects', roles: ['Admin'] },
  transfers: { label: 'navTransfers', roles: ['Admin', 'TeamLeader'] },
  movement: { label: 'navMovement', roles: ['Admin'] },
  audit: { label: 'navAudit', roles: ['Admin'] },
  upcoming: { label: 'navUpcoming', roles: ['Admin', 'TeamLeader'] }
};

/* The first frame: header, tabs and an empty table while the first call runs. */
function renderLoadingShell(email) {
  el('signinCard').classList.add('hidden');
  el('appCard').classList.remove('hidden');
  el('workArea').classList.remove('hidden');
  el('whoami').textContent = email ? (t('signedInAs') + ': ' + email) : '';
  el('roleBadge').textContent = '';
  el('signOutBtn').textContent = t('signOut');
  var host = el('viewHost');
  clear(host);
  var c = card('');
  var bar = make('div', 'loading');
  bar.appendChild(make('span', 'spinner'));
  bar.appendChild(make('span', '', t('loading')));
  c.appendChild(bar);
  var rows = [];
  for (var i = 0; i < 4; i++) {
    rows.push([make('div', 'skel'), make('div', 'skel'), make('div', 'skel'), make('div', 'skel')]);
  }
  c.appendChild(table(['', '', '', ''], rows.map(function (cells) {
    var tr = make('tr');
    cells.forEach(function (cell) { var td = make('td'); td.appendChild(cell); tr.appendChild(td); });
    return tr;
  })));
  host.appendChild(c);
}

/* A quiet hint that the cached screen is being refreshed behind it. */
function refreshHint() {
  var host = el('whoami');
  if (!host || el('refreshPill')) return;
  var pill = make('span', 'chip', t('refreshing'));
  pill.id = 'refreshPill';
  host.appendChild(pill);
}

function clearRefreshHint() {
  var pill = el('refreshPill');
  if (pill && pill.parentNode) pill.parentNode.removeChild(pill);
}

function renderNav() {
  var nav = el('nav');
  clear(nav);
  Object.keys(VIEWS).forEach(function (key) {
    var v = VIEWS[key];
    if (!state.user || v.roles.indexOf(state.user.role) === -1) return;
    var b = btn(t(v.label), state.view === key ? 'active' : '', function () {
      state.view = key;
      renderNav();
      route();
    });
    nav.appendChild(b);
  });
}

function route() {
  if (state.view === 'devices') return renderMyDevices();
  if (state.view === 'alldevices') return renderAllDevices();
  if (state.view === 'projects') return renderProjects();
  if (state.view === 'transfers') return renderTransfers();
  if (state.view === 'movement') return renderMovement();
  if (state.view === 'audit') return renderAudit();
  if (state.view === 'upcoming') return renderUpcoming();
  return renderMyDevices();
}

/* ------------------------------- shared bits ------------------------------ */

function stateLabel(device) {
  if (device.Status === 'Retired') return t('stRetired');
  if (device.Status === 'InTransit') return t('stInTransit');
  if (device.Status === 'InCalibration') return t('stInCalibration');
  return t('stActive');
}

function calLabel(device) {
  var map = { none: 'stateNone', ok: 'stateOk', due30: 'due30', due60: 'due60', overdue: 'stateOverdue' };
  var text = t(map[device.calibrationState] || 'stateNone');
  if (device.calibrationState === 'due30' || device.calibrationState === 'due60' || device.calibrationState === 'overdue') {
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

var DEVICE_LABELS = null;

/** Log tables key rows by SerialNumber; the UI shows the serial instead. */
function deviceLabelMap() {
  if (DEVICE_LABELS) return Promise.resolve(DEVICE_LABELS);
  return api('device.list', {}).then(function (res) {
    var map = {};
    ((res && res.ok && res.data.devices) || []).forEach(function (d) { map[d.SerialNumber] = d.SerialNumber || d.SerialNumber; });
    DEVICE_LABELS = map;
    return map;
  }).catch(function () { return {}; });
}

function companyLabel(d) { return d.Company ? d.Company : t('companyNone'); }

function companyOptions(selected, allowEmpty) {
  var sel = make('select', '');
  var list = allowEmpty ? [['', '—']] : [];
  list = list.concat([['DMC', 'DMC'], ['CURVE', 'CURVE']]);
  list.forEach(function (pair) {
    var o = make('option', '', pair[1]);
    o.value = pair[0];
    if (pair[0] === (selected || '')) o.selected = true;
    sel.appendChild(o);
  });
  return sel;
}

function deviceRow(d, onClick) {
  var tr = make('tr', onClick ? 'rowlink' : '');
  tr.appendChild(textCell(d.SerialNumber, true));
  tr.appendChild(textCell(companyLabel(d)));
  tr.appendChild(textCell((d.Manufacturer ? d.Manufacturer + ' ' : '') + (d.Model || '')));
  tr.appendChild(textCell(stateLabel(d)));
  var td = make('td');
  td.appendChild(make('span', calClass(d), calLabel(d)));
  tr.appendChild(td);
  if (onClick) tr.addEventListener('click', onClick);
  return tr;
}

/* ------------------------------ leader views ------------------------------ */

function renderMyDevices() {
  var host = el('viewHost');
  clear(host);
  var c = card(t('myDevices'));
  var sub = make('div', 'row');
  sub.style.margin = '0 0 12px';
  if (state.project) sub.appendChild(make('span', 'chip', t('openProject') + ': ' + state.project.ProjectName + ' (' + state.project.ProjectName + ')'));
  if (state.storeAvailable) sub.appendChild(make('span', 'chip', t('storeAvailable') + ': ' + state.storeAvailable));
  c.appendChild(sub);
  if (state.user && state.user.role === 'Admin') {
    var toolsRow = make('div', 'row');
    toolsRow.style.margin = '0 0 12px';
    toolsRow.appendChild(btn(t('addDevice'), 'primary sm', function () { renderAddDeviceForm(); }));
    c.appendChild(toolsRow);
  }
  var msg = make('div', 'msg hidden');
  c.appendChild(msg);
  host.appendChild(c);
  var bootMy = state.bootDevices ? { ok: true, data: { devices: state.bootDevices, storeAvailable: state.bootStore, project: state.bootProject } } : null;
  state.bootDevices = null;
  (bootMy ? Promise.resolve(bootMy) : api('device.list', {})).then(function (res) {
    if (!res || !res.ok) { setMsg(msg, errorText(res && res.code)); return; }
    state.devices = res.data.devices || [];
    state.storeAvailable = res.data.storeAvailable || 0;
    state.project = res.data.project;
    clear(sub);
    if (state.project) sub.appendChild(make('span', 'chip', t('openProject') + ': ' + state.project.ProjectName + ' (' + state.project.ProjectName + ')'));
    if (state.storeAvailable) sub.appendChild(make('span', 'chip', t('storeAvailable') + ': ' + state.storeAvailable));
    if (!state.devices.length) { c.appendChild(make('p', 'sub', t('noDevices'))); return; }
    c.appendChild(table([t('serial'), t('company'), t('custodian'), t('model'), t('status'), t('nextCal')],
      state.devices.map(function (d) { return deviceRow(d, function () { openDevice(d.SerialNumber); }); })));
    try { performance.mark('idb:data'); } catch (e) {}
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

function openDevice(deviceId) {
  return api('device.get', { SerialNumber: deviceId }).then(function (res) {
    if (!res || !res.ok) return;
    state.device = res.data.device;
    state.calibrations = res.data.calibrations || [];
    state.deviceTab = 'detail';
    renderDetail();
  });
}

function renderDetail() {
  var d = state.device;
  var host = el('viewHost');
  clear(host);
  var c = card(t('details') + ' — ' + (d.SerialNumber || d.Model || d.SerialNumber));

  // The device card is tabbed: one panel at a time, never stacked cards.
  var tabBar = make('div', 'tabs');
  var openCal = openCalibrationOf(state.calibrations);
  var tabDefs = [
    ['detail', t('details'), true],
    ['handover', openCal && !String(openCal.ReceiptDate || '').trim() ? t('recordReceipt') : t('handoverBtn'), true],
    ['transfer', t('newTransfer'), d.Status === 'Active'],
    ['calibrate', t('completeBtn'), !!openCal]
  ];
  var active = state.deviceTab || 'detail';
  tabDefs.forEach(function (def) {
    var b = make('button', active === def[0] ? 'tab active' : 'tab', def[1]);
    b.type = 'button';
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-selected', active === def[0] ? 'true' : 'false');
    if (!def[2]) b.disabled = true;
    b.onclick = function () {
      if (!def[2]) return;
      state.deviceTab = def[0];
      renderDetail();
    };
    tabBar.appendChild(b);
  });
  c.appendChild(tabBar);

  var panel = make('div', 'tab-panel');
  panel.id = 'devPanel';
  c.appendChild(panel);

  if (active === 'handover') {
    renderHandoverForm(openCal && !String(openCal.ReceiptDate || '').trim() ? openCal : null, panel);
  } else if (active === 'transfer') {
    renderTransferForm(panel);
  } else if (active === 'calibrate') {
    if (openCal) renderCompleteForm(openCal, panel);
    else panel.appendChild(make('p', 'sub', t('stateNone')));
  } else {
    var grid = make('div', 'fields');
    grid.appendChild(fieldRow('serial', d.SerialNumber));
    grid.appendChild(fieldRow('company', companyLabel(d)));
    grid.appendChild(fieldRow('custodian', d.CustodianName || t('custodianNone')));
    grid.appendChild(fieldRow('type', d.DeviceType));
    grid.appendChild(fieldRow('maker', d.Manufacturer));
    grid.appendChild(fieldRow('model', d.Model));
    grid.appendChild(fieldRow('status', stateLabel(d)));
    grid.appendChild(fieldRow('project', d.ProjectName));
    grid.appendChild(fieldRow('nextCal', d.NextCalibrationDate));
    grid.appendChild(fieldRow('lastCal', d.LastCalibrationDate));
    grid.appendChild(fieldRow('contract', d.ContractID));
    grid.appendChild(fieldRow('notes', d.Notes));
    panel.appendChild(grid);
    if (state.user && (state.user.role === 'Admin' || state.user.role === 'TeamLeader')) {
      var cRow = make('div', 'inline-form');
      var cSel = null;
      if (state.user.role === 'Admin') {
        var cLab = make('label', '', t('companySet'));
        cSel = companyOptions(d.Company || '', true);
        cLab.appendChild(cSel);
        cRow.appendChild(cLab);
      }
      var cuLab = make('label', '', t('custodian'));
      var cuInp = make('input', 'inp');
      cuInp.type = 'text';
      cuInp.value = d.CustodianName || '';
      cuInp.setAttribute('dir', 'auto');
      cuLab.appendChild(cuInp);
      cRow.appendChild(cuLab);
      cRow.appendChild(btn(t('save'), 'primary sm', function () {
        var payload = { SerialNumber: d.SerialNumber, CustodianName: cuInp.value };
        if (cSel) payload.Company = cSel.value;
        api('device.update', payload).then(function (r) {
          if (r && r.ok) openDevice(d.SerialNumber);
          else alert(errorText(r && r.code));
        });
      }));
      panel.appendChild(cRow);
    }
    var chips = make('div', 'row');
    chips.appendChild(make('span', calClass(d), calLabel(d)));
    panel.appendChild(chips);
    panel.appendChild(make('h3', '', t('calibrations')));
    if (!state.calibrations.length) {
      panel.appendChild(make('p', 'sub', t('stateNone')));
    } else {
      panel.appendChild(table([t('certNumber'), t('calDate'), t('nextDate'), t('vendor'), t('maintenance'), t('notes')],
        state.calibrations.map(function (cal) {
          return [
            textCell(cal.CertificateNumber, true),
            textCell(cal.CalibrationDate, true),
            textCell(cal.NextCalibrationDate, true),
            textCell(cal.Vendor),
            textCell(cal.HadMaintenance === 'Y' ? (cal.MaintenanceCost + ' ' + (cal.MaintenanceCurrency || '')) : t('no')),
            textCell(cal.Voided === 'TRUE' ? t('voided') + ' — ' + (cal.VoidReason || '') : (cal.MaintenanceNotes || ''))
          ];
        })));
    }
    var backRow = make('div', 'row');
    backRow.appendChild(btn(t('back'), 'ghost', function () { route(); }));
    panel.appendChild(backRow);
  }
  host.appendChild(c);
}

/* ----------------------------- calibration form --------------------------- */

function latinOnly(v) { return /^[\x20-\x7E]*$/.test(v); }
function dateOk(v) { return /^\d{4}-\d{2}-\d{2}$/.test(v); }

function openCalibrationOf(list) {
  for (var i = 0; i < (list || []).length; i++) {
    var c = list[i];
    if (String(c.Voided) === 'TRUE') continue;
    if (String(c.Status || '').trim() === 'InProgress') return c;
  }
  return null;
}

/* Default next calibration: the day before the same day three months later. */
function addMonthsMinusDay(v) {
  if (!dateOk(v)) return '';
  var p = v.split('-');
  var y = Number(p[0]), m = Number(p[1]), d = Number(p[2]);
  var tm = m + 3, ty = y + Math.floor((tm - 1) / 12), tmon = ((tm - 1) % 12) + 1;
  var last = new Date(ty, tmon, 0).getDate();
  var dt = new Date(ty, tmon - 1, Math.min(d, last));
  dt.setDate(dt.getDate() - 1);
  var mm = ('0' + (dt.getMonth() + 1)).slice(-2), dd = ('0' + dt.getDate()).slice(-2);
  return dt.getFullYear() + '-' + mm + '-' + dd;
}

function todayIso() {
  var n = new Date(), mm = ('0' + (n.getMonth() + 1)).slice(-2), dd = ('0' + n.getDate()).slice(-2);
  return n.getFullYear() + '-' + mm + '-' + dd;
}

function newIdem() {
  return (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : String(Date.now()) + Math.random();
}

function calField(body, key, type, latin, hint) {
  var wrap = make('label', 'field vertical');
  wrap.appendChild(make('span', 'k', t(key)));
  var inp = make('input', '');
  inp.type = type || 'text';
  inp.dataset.latin = latin ? '1' : '0';
  wrap.appendChild(inp);
  if (hint) wrap.appendChild(make('span', 'sub', hint));
  body.appendChild(wrap);
  return inp;
}

/* Only one action card may be open at a time: pressing the same button again must not stack. */
var FORM_CARD_IDS = ['calCard', 'completeCard', 'transferCard', 'addDeviceCard'];
function dropFormCards() {
  for (var i = 0; i < FORM_CARD_IDS.length; i++) {
    var old = document.getElementById(FORM_CARD_IDS[i]);
    if (old && old.parentNode) old.parentNode.removeChild(old);
  }
}

/* Stage 1: hand the device to the vendor, and record the receipt when it comes back. */
function renderHandoverForm(openCal, panel) {
  var host = panel || el('viewHost');
  if (!panel) dropFormCards();
  var c = panel ? make('div', '') : card(t('handoverTitle'));
  if (!panel) { c.id = 'calCard'; }
  host.appendChild(c);
  var body = make('div');
  c.appendChild(body);
  var msg = make('div', 'msg hidden');
  c.appendChild(msg);

  var isReceipt = !!openCal;

  var receipt = calField(body, 'receiptNumber', 'text', true, null);
  if (isReceipt) {
    receipt.value = openCal.ReceiptNumber || '';
    receipt.disabled = true;
  }

  var delivery = calField(body, 'deliveryToVendor', 'date', false, null);
  if (isReceipt) {
    delivery.value = openCal.SentDate || '';
    delivery.disabled = true;
  } else {
    delivery.value = todayIso();
  }

  var receiptDate = calField(body, 'receiptFromVendor', 'date', false, t('receiptOptional'));
  if (isReceipt && openCal.ReceiptDate) receiptDate.value = openCal.ReceiptDate;

  var actions = make('div', 'row');
  var save = btn(t('save'), 'primary');
  actions.appendChild(save);
  actions.appendChild(btn(t('cancel'), 'ghost', function () { clear(c); route(); }));
  c.appendChild(actions);

  function checkDate(inp, key) {
    var v = inp.value.trim();
    if (!v) return { ok: false, empty: true };
    if (!dateOk(v)) { setMsg(msg, t('badDate')); return { ok: false }; }
    if (v > todayIso()) { setMsg(msg, t('futureDate')); return { ok: false }; }
    return { ok: true, value: v };
  }

  save.addEventListener('click', function () {
    if (isReceipt) {
      var rd = checkDate(receiptDate, 'receiptFromVendor');
      if (!rd.ok) { if (rd.empty) setMsg(msg, t('required') + ' (' + t('receiptFromVendor') + ')'); return; }
      save.disabled = true; save.textContent = t('saving');
      api('calibration.receipt', {
        SerialNumber: state.device.SerialNumber, ReceiptDate: rd.value, IdempotencyKey: newIdem()
      }).then(function (res) {
        save.disabled = false; save.textContent = t('save');
        if (res && res.ok) {
          clear(c);
          openDevice(state.device.SerialNumber).then(function () {
            renderCompleteForm({ ReceiptDate: rd.value, ReceiptNumber: receipt.value });
          });
        } else {
          setMsg(msg, errorText(res && res.code));
        }
      });
      return;
    }

    var rv = receipt.value.trim();
    if (rv && !latinOnly(rv)) { setMsg(msg, t('latinOnly')); return; }
    if (!rv) { setMsg(msg, t('required') + ' (' + t('receiptNumber') + ')'); return; }
    var dv = checkDate(delivery, 'deliveryToVendor');
    if (!dv.ok) { if (dv.empty) setMsg(msg, t('required') + ' (' + t('deliveryToVendor') + ')'); return; }
    var optionalReceipt = null;
    if (receiptDate.value.trim()) {
      var orc = checkDate(receiptDate, 'receiptFromVendor');
      if (!orc.ok) return;
      optionalReceipt = orc.value;
    }
    var payload = {
      SerialNumber: state.device.SerialNumber, ReceiptNumber: rv, DeliveryDate: dv.value, IdempotencyKey: newIdem()
    };
    if (optionalReceipt) payload.ReceiptDate = optionalReceipt;
    save.disabled = true; save.textContent = t('saving');
    api('calibration.handover', payload).then(function (res) {
      save.disabled = false; save.textContent = t('save');
      if (res && res.ok) {
        clear(c);
        if (optionalReceipt) {
          openDevice(state.device.SerialNumber).then(function () {
            renderCompleteForm({ ReceiptDate: optionalReceipt, ReceiptNumber: rv });
          });
        } else {
          state.view = (state.user && state.user.role === 'Admin') ? 'alldevices' : 'devices';
          route();
        }
      } else {
        setMsg(msg, errorText(res && res.code));
      }
    });
  });
}

/* Stage 2: receive the device back and record the calibration. */
function renderCompleteForm(openCal, panel) {
  var host = panel || el('viewHost');
  if (!panel) dropFormCards();
  var c = panel ? make('div', '') : card(t('completeTitle'));
  if (!panel) { c.id = 'calCard'; }
  host.appendChild(c);
  var body = make('div');
  c.appendChild(body);
  var msg = make('div', 'msg hidden');
  c.appendChild(msg);

  var d = state.device || {};
  if (openCal && openCal.ReceiptNumber) {
    body.appendChild(make('p', 'sub', t('receiptNumber') + ': ' + openCal.ReceiptNumber));
  }
  if (!d.ContractID) {
    var warn = make('p', 'msg');
    warn.textContent = t('noContract');
    body.appendChild(warn);
  } else {
    body.appendChild(make('p', 'sub', t('vendorAuto') + ': ' + d.ContractID));
  }

  var calDate = calField(body, 'calDate', 'date', false, null);
  var prefill = (openCal && dateOk(String(openCal.ReceiptDate || ''))) ? String(openCal.ReceiptDate) : todayIso();
  calDate.value = prefill;
  var receiptDate = calField(body, 'receiptDate', 'date', false, t('receiptHint'));
  var nextDate = calField(body, 'nextDate', 'date', false, t('nextAutoHint'));
  var cert = calField(body, 'certNumber', 'text', true, null);

  receiptDate.value = calDate.value;
  nextDate.value = addMonthsMinusDay(calDate.value);

  calDate.addEventListener('change', function () {
    if (!dateOk(calDate.value)) return;
    receiptDate.value = calDate.value;
    nextDate.value = addMonthsMinusDay(calDate.value);
  });

  var maintWrap = make('label', 'field vertical');
  maintWrap.appendChild(make('span', 'k', t('maintenance')));
  var maint = make('select', '');
  var optN = make('option', '', t('no')); optN.value = 'N';
  var optY = make('option', '', t('yes')); optY.value = 'Y';
  maint.appendChild(optN); maint.appendChild(optY);
  maintWrap.appendChild(maint);
  body.appendChild(maintWrap);

  var cost = calField(body, 'cost', 'number', false, null);
  var maintNotes = calField(body, 'maintNotes', 'text', false, null);
  cost.disabled = true;
  maint.addEventListener('change', function () { cost.disabled = maint.value !== 'Y'; });

  var fileWrap = make('label', 'field vertical');
  fileWrap.appendChild(make('span', 'k', t('certificate')));
  var file = make('input', '');
  file.type = 'file';
  file.accept = 'image/jpeg,image/png,application/pdf';
  fileWrap.appendChild(file);
  body.appendChild(fileWrap);

  var actions = make('div', 'row');
  var save = btn(t('save'), 'primary');
  actions.appendChild(save);
  actions.appendChild(btn(t('cancel'), 'ghost', function () { clear(c); }));
  c.appendChild(actions);

  save.addEventListener('click', function () {
    var payload = { SerialNumber: state.device.SerialNumber, HadMaintenance: maint.value };
    var certValue = cert.value.trim();
    if (certValue && !latinOnly(certValue)) { setMsg(msg, t('latinOnly')); return; }
    if (!certValue) { setMsg(msg, t('required') + ' (' + t('certNumber') + ')'); return; }
    payload.CertificateNumber = certValue;
    var dates = [[calDate, 'CalibrationDate'], [nextDate, 'NextCalibrationDate'], [receiptDate, 'ReceiptDate']];
    for (var i = 0; i < dates.length; i++) {
      var v = dates[i][0].value.trim();
      if (!v) continue;
      if (!dateOk(v)) { setMsg(msg, t('badDate')); return; }
      payload[dates[i][1]] = v;
    }
    if (!payload.CalibrationDate) { setMsg(msg, t('required') + ' (' + t('calDate') + ')'); return; }
    if (!payload.NextCalibrationDate) { setMsg(msg, t('required') + ' (' + t('nextDate') + ')'); return; }
    if (payload.NextCalibrationDate <= payload.CalibrationDate) { setMsg(msg, t('nextAfterCal')); return; }
    if (maint.value === 'Y') {
      var costValue = Number(cost.value);
      if (!(costValue > 0)) { setMsg(msg, t('required') + ' (' + t('cost') + ')'); return; }
      payload.MaintenanceCost = costValue;
    }
    if (maintNotes.value.trim()) payload.MaintenanceNotes = maintNotes.value.trim();

    var finish = function () {
      payload.IdempotencyKey = newIdem();
      save.disabled = true; save.textContent = t('saving');
      api('calibration.complete', payload).then(function (res) {
        save.disabled = false; save.textContent = t('save');
        if (res && res.ok) {
          setMsg(msg, t('saved'), true);
          clear(c);
          openDevice(state.device.SerialNumber);
        } else {
          setMsg(msg, errorText(res && res.code));
        }
      });
    };

    var chosen = file.files && file.files[0];
    if (!chosen) { finish(); return; }
    if (chosen.size > 5 * 1024 * 1024) { setMsg(msg, t('fileTooBig')); return; }
    var reader = new FileReader();
    reader.onload = function () {
      var result = String(reader.result || '');
      var comma = result.indexOf(',');
      payload.CertificateBase64 = comma >= 0 ? result.slice(comma + 1) : result;
      payload.CertificateMimeType = chosen.type;
      payload.CertificateFileName = chosen.name;
      finish();
    };
    reader.onerror = function () { setMsg(msg, t('generic')); };
    reader.readAsDataURL(chosen);
  });
}

/* ------------------------------ add device -------------------------------- */

function renderAddDeviceForm() {
  var host = el('viewHost');
  dropFormCards();
  var c = card(t('addDevice'));
  c.id = 'addDeviceCard';
  host.appendChild(c);
  var body = make('div');
  c.appendChild(body);
  var msg = make('div', 'msg hidden');
  c.appendChild(msg);

  var typeWrap = make('label', 'field vertical');
  typeWrap.appendChild(make('span', 'k', t('deviceTypeLabel')));
  var typeSel = make('select', '');
  ['TotalStation', 'Level', 'GNSS', 'Scanner', 'Other'].forEach(function (v) {
    var o = make('option', '', v); o.value = v; typeSel.appendChild(o);
  });
  typeWrap.appendChild(typeSel);
  body.appendChild(typeWrap);

  var coWrap = make('label', 'field vertical');
  coWrap.appendChild(make('span', 'k', t('company')));
  var companySel = companyOptions('', false);
  companySel.selectedIndex = -1;
  coWrap.appendChild(companySel);
  body.appendChild(coWrap);

  var cuWrap = make('label', 'field vertical');
  cuWrap.appendChild(make('span', 'k', t('custodian')));
  var custodianInp = make('input', 'inp');
  custodianInp.type = 'text';
  custodianInp.setAttribute('dir', 'auto');
  cuWrap.appendChild(custodianInp);
  body.appendChild(cuWrap);

  var maker = calField(body, 'maker', 'text', true, null);
  var model = calField(body, 'model', 'text', true, null);
  var serial = calField(body, 'serial', 'text', true, null);
  var purchase = calField(body, 'purchaseDate', 'date', false, null);
  var warranty = calField(body, 'warrantyEnd', 'date', false, null);

  var cWrap = make('label', 'field vertical');
  cWrap.appendChild(make('span', 'k', t('chooseContract')));
  var contractSel = make('select', '');
  cWrap.appendChild(contractSel);
  body.appendChild(cWrap);

  var pWrap = make('label', 'field vertical');
  pWrap.appendChild(make('span', 'k', t('chooseProject')));
  var projectSel = null;
  var lockedProject = (state.user && state.user.role !== 'Admin' && state.project) ? state.project : null;
  if (lockedProject) {
    var lockedVal = make('span', 'v', lockedProject.ProjectName + ' — ' + lockedProject.ProjectName);
    lockedVal.setAttribute('dir', 'auto');
    pWrap.appendChild(lockedVal);
  } else {
    projectSel = make('select', '');
    pWrap.appendChild(projectSel);
  }
  body.appendChild(pWrap);

  var notesWrap = make('label', 'field vertical');
  notesWrap.appendChild(make('span', 'k', t('notes')));
  var notes = make('textarea', '');
  notes.setAttribute('dir', 'auto');
  notes.rows = 2;
  notesWrap.appendChild(notes);
  body.appendChild(notesWrap);

  var actions = make('div', 'row');
  var save = btn(t('save'), 'primary');
  actions.appendChild(save);
  actions.appendChild(btn(t('cancel'), 'ghost', function () { clear(c); route(); }));
  c.appendChild(actions);

  api('contract.list', {}).then(function (res) {
    var list = (res && res.ok && res.data.contracts) || [];
    if (!list.length) {
      var o = make('option', '', t('noContracts')); o.value = ''; contractSel.appendChild(o);
      return;
    }
    list.forEach(function (ct) {
      var o = make('option', '', ct.ContractID + ' — ' + (ct.Vendor || ct.ContractNumber));
      o.value = ct.ContractID;
      contractSel.appendChild(o);
    });
  });

  if (projectSel) {
    api('project.list', {}).then(function (res) {
      var list = (res && res.ok && res.data.projects) || [];
      list.forEach(function (pr) {
        if (pr.Status !== 'Open') return;
        if (state.user.role !== 'Admin' && pr.IsStore) return;
        var o = make('option', '', pr.ProjectName + ' — ' + pr.ProjectName);
        o.value = pr.ProjectName;
        projectSel.appendChild(o);
      });
    });
  }

  save.addEventListener('click', function () {
    var payload = { DeviceType: typeSel.value };
    var latin = [[maker, 'Manufacturer'], [model, 'Model'], [serial, 'SerialNumber']];
    for (var i = 0; i < latin.length; i++) {
      var v = latin[i][0].value.trim();
      if (!v) continue;
      if (!latinOnly(v)) { setMsg(msg, t('latinOnly')); return; }
      payload[latin[i][1]] = v;
    }
    if (!payload.SerialNumber) { setMsg(msg, t('required') + ' (' + t('serial') + ')'); return; }
    if (!companySel.value) { setMsg(msg, t('required') + ' (' + t('company') + ')'); return; }
    payload.Company = companySel.value;
    if (custodianInp.value) payload.CustodianName = custodianInp.value;
    if (lockedProject) {
      payload.ProjectName = lockedProject.ProjectName;
    } else {
      if (!projectSel.value) { setMsg(msg, t('required') + ' (' + t('chooseProject') + ')'); return; }
      payload.ProjectName = projectSel.value;
    }
    if (contractSel.value) payload.ContractID = contractSel.value;
    if (purchase.value.trim()) {
      if (!dateOk(purchase.value.trim())) { setMsg(msg, t('badDate')); return; }
      payload.PurchaseDate = purchase.value.trim();
    }
    if (warranty.value.trim()) {
      if (!dateOk(warranty.value.trim())) { setMsg(msg, t('badDate')); return; }
      payload.WarrantyEndDate = warranty.value.trim();
    }
    if (notes.value.trim()) payload.Notes = notes.value.trim();

    save.disabled = true; save.textContent = t('saving');
    api('device.add', payload).then(function (res) {
      save.disabled = false; save.textContent = t('save');
      if (res && res.ok) {
        clear(c);
        var newId = res.data.device.SerialNumber;
        route();
        setTimeout(function () { openDevice(newId); }, 600);
      } else {
        setMsg(msg, errorText(res && res.code));
      }
    });
  });
}

/* ----------------------------- transfer request --------------------------- */

function renderTransferForm(panel) {
  var host = panel || el('viewHost');
  if (!panel) dropFormCards();
  var c = panel ? make('div', '') : card(t('newTransfer'));
  if (!panel) { c.id = 'transferCard'; }
  host.appendChild(c);
  var body = make('div');
  c.appendChild(body);
  var msg = make('div', 'msg hidden');
  c.appendChild(msg);
  body.appendChild(make('p', 'sub', t('device') + ': ' + (state.device.SerialNumber || state.device.SerialNumber) +
    ' — ' + (state.device.ProjectName || '')));

  var destWrap = make('label', 'field vertical');
  destWrap.appendChild(make('span', 'k', t('destination')));
  var dest = make('select', '');
  destWrap.appendChild(dest);
  body.appendChild(destWrap);

  var reasonWrap = make('label', 'field vertical');
  reasonWrap.appendChild(make('span', 'k', t('reasonLabel')));
  var reason = make('textarea', '');
  reason.setAttribute('dir', 'auto');
  reason.rows = 3;
  reasonWrap.appendChild(reason);
  body.appendChild(reasonWrap);

  var actions = make('div', 'row');
  var send = btn(t('submit'), 'primary');
  actions.appendChild(send);
  actions.appendChild(btn(t('cancel'), 'ghost', function () { clear(c); }));
  c.appendChild(actions);

  api('transfer.targets', {}).then(function (res) {
    var list = (res && res.ok && res.data.targets) || [];
    if (!list.length) { setMsg(msg, t('noTargets')); send.disabled = true; return; }
    list.forEach(function (tg) {
      var o = make('option', '', tg.ProjectName + ' — ' + tg.ProjectName);
      o.value = tg.ProjectName;
      dest.appendChild(o);
    });
  });

  send.addEventListener('click', function () {
    if (!dest.value) { setMsg(msg, t('required') + ' (' + t('destination') + ')'); return; }
    if (!reason.value.trim()) { setMsg(msg, t('required') + ' (' + t('reasonLabel') + ')'); return; }
    send.disabled = true; send.textContent = t('saving');
    api('transfer.request', {
      SerialNumber: state.device.SerialNumber,
      ToProjectName: dest.value,
      Reason: reason.value.trim(),
      IdempotencyKey: newIdem()
    }).then(function (res) {
      send.disabled = false; send.textContent = t('submit');
      if (res && res.ok) {
        clear(c);
        openDevice(state.device.SerialNumber);
        var hostMsg = el('viewHost');
        var note = make('div', 'msg');
        note.textContent = t('requestSent');
        hostMsg.insertBefore(note, hostMsg.firstChild);
      } else {
        setMsg(msg, errorText(res && res.code));
      }
    });
  });
}

/* ------------------------------ admin views ------------------------------- */

function statusOptions(selected) {
  var sel = make('select', '');
  [['', ''], ['Active', 'stActive'], ['InTransit', 'stInTransit'], ['InCalibration', 'stInCalibration'], ['Retired', 'stRetired']]
    .forEach(function (pair) {
      var o = make('option', '', pair[1] ? t(pair[1]) : '—');
      o.value = pair[0];
      if (pair[0] === selected) o.selected = true;
      sel.appendChild(o);
    });
  return sel;
}

function renderAllDevices() {
  var host = el('viewHost');
  clear(host);
  var c = card(t('allDevices'));
  var msg = make('div', 'msg hidden');
  var filters = make('div', 'inline-form');
  var projectSel = make('select', '');
  var statusSel = statusOptions('');
  var projLabel = make('label', '', t('project'));
  projLabel.appendChild(projectSel);
  var statLabel = make('label', '', t('status'));
  statLabel.appendChild(statusSel);
  var coFilter = companyOptions('', true);
  var coLabel = make('label', '', t('company'));
  coLabel.appendChild(coFilter);
  filters.appendChild(projLabel);
  filters.appendChild(statLabel);
  filters.appendChild(coLabel);
  var cuInput = make('input', 'inp');
  cuInput.type = 'search';
  cuInput.placeholder = t('custodianFilter');
  var cuLabel = make('label', '', t('custodian'));
  cuLabel.appendChild(cuInput);
  filters.appendChild(cuLabel);
  c.appendChild(filters);
  var toolsRow = make('div', 'row');
  toolsRow.appendChild(btn(t('addDevice'), 'primary sm', function () { renderAddDeviceForm(); }));
  if (state.user && state.user.role === 'Admin') {
    toolsRow.appendChild(btn(t('seedTestBtn'), 'ghost sm', function () {
      api('data.seedTest', {}).then(function (r) {
        if (r && r.ok) { setMsg(msg, t('testSeeded'), true); load(); } else { setMsg(msg, errorText(r && r.code)); }
      });
    }));
    toolsRow.appendChild(btn(t('resetDummyBtn'), 'danger sm', function () {
      if (!window.confirm(t('confirmReset'))) return;
      api('data.resetDummy', {}).then(function (r) {
        if (r && r.ok) { setMsg(msg, t('testReset'), true); load(); } else { setMsg(msg, errorText(r && r.code)); }
      });
    }));
  }
  c.appendChild(toolsRow);
  c.appendChild(msg);
  var body = make('div');
  c.appendChild(body);
  host.appendChild(c);

  function load() {
    var payload = {};
    if (projectSel.value) payload.projectName = projectSel.value;
    if (statusSel.value) payload.status = statusSel.value;
    if (coFilter.value) payload.company = coFilter.value;
    if (cuInput.value) payload.custodian = cuInput.value;
    var first = state.bootDevices ? { ok: true, data: { devices: state.bootDevices } } : null;
    state.bootDevices = null;
    (first ? Promise.resolve(first) : api('device.list', payload)).then(function (res) {
      clear(body);
      if (!res || !res.ok) { setMsg(msg, errorText(res && res.code)); return; }
      setMsg(msg, '');
      var rows = (res.data.devices || []).map(function (d) {
        var actions = make('td');
        actions.appendChild(btn(d.Status === 'Retired' ? t('reopen') : t('close'), 'ghost sm', function () {
          api(d.Status === 'Retired' ? 'device.unretire' : 'device.retire', { SerialNumber: d.SerialNumber }).then(function (r) {
            if (r && r.ok) { setMsg(msg, t('done'), true); load(); } else { setMsg(msg, errorText(r && r.code)); }
          });
        }));
        var tr = deviceRow(d, null);
        tr.appendChild(textCell(d.ProjectName, true));
        actions.appendChild(btn(t('detailsBtn'), 'ghost sm', function () { openDevice(d.SerialNumber); }));
        tr.appendChild(actions);
        return tr;
      });
      if (!rows.length) { body.appendChild(make('p', 'sub', t('noDevices'))); return; }
      body.appendChild(table([t('serial'), t('company'), t('model'), t('status'), t('nextCal'), t('project'), t('actions')], rows));
      try { performance.mark('idb:data'); } catch (e) {}
    });
  }

  projectSel.addEventListener('change', load);
  statusSel.addEventListener('change', load);
  coFilter.addEventListener('change', load);

  function fillProjects(list) {
    clear(projectSel);
    var all = make('option', '', '—');
    all.value = '';
    projectSel.appendChild(all);
    (list || []).forEach(function (p) {
      var o = make('option', '', p.ProjectName + ' (' + p.ProjectName + ')');
      o.value = p.ProjectName;
      projectSel.appendChild(o);
    });
  }

  // Paint from the boot payload first; the project filter must never gate the table.
  var bootedProjects = state.bootProjects;
  state.bootProjects = null;
  if (bootedProjects) fillProjects(bootedProjects);
  load();
  if (!bootedProjects) {
    api('project.list', {}).then(function (res) {
      if (res && res.ok) fillProjects(res.data.projects);
    });
  }
}

function renderProjects() {
  var host = el('viewHost');
  clear(host);
  var c = card(t('navProjects'));
  var msg = make('div', 'msg hidden');
  c.appendChild(msg);
  var body = make('div');
  c.appendChild(body);

  var form = make('div', 'inline-form');
  var nameLabel = make('label', '', t('projectName'));
  var nameInput = make('input', ''); nameInput.type = 'text';
  nameLabel.appendChild(nameInput);
  var leadLabel = make('label', '', t('lead'));
  var leadSelect = make('select', '');
  leadLabel.appendChild(leadSelect);
  form.appendChild(nameLabel);
  form.appendChild(leadLabel);
  form.appendChild(btn(t('create'), 'primary', function () {
    var payload = { ProjectName: nameInput.value.trim() };
    if (leadSelect.value) payload.LeadEmail = leadSelect.value;
    api('project.create', payload).then(function (r) {
      if (r && r.ok) { setMsg(msg, t('done'), true); nameInput.value = ''; load(); }
      else { setMsg(msg, errorText(r && r.code) + ' ' + ((r && r.message) || '')); }
    });
  }));
  c.appendChild(form);
  host.appendChild(c);

  var leaders = [];
  api('user.list', {}).then(function (res) {
    if (res && res.ok) {
      leaders = (res.data.users || []).filter(function (u) { return u.Role === 'TeamLeader' && String(u.Active).toUpperCase() === 'TRUE'; });
      leaders.forEach(function (u) {
        var o = make('option', '', u.Email);
        o.value = u.Email;
        leadSelect.appendChild(o);
      });
    }
    load();
  });

  function load() {
    api('project.list', {}).then(function (res) {
      clear(body);
      if (!res || !res.ok) { setMsg(msg, errorText(res && res.code)); return; }
      var rows = (res.data.projects || []).map(function (p) {
        var actions = make('td');
        if (!(String(p.IsStore).toUpperCase() === 'TRUE')) {
          actions.appendChild(btn(p.Status === 'Open' ? t('close') : t('reopen'), 'ghost sm', function () {
            api(p.Status === 'Open' ? 'project.close' : 'project.reopen', { ProjectName: p.ProjectName }).then(function (r) {
              if (r && r.ok) { setMsg(msg, t('done'), true); load(); }
              else { setMsg(msg, errorText(r && r.code) + ' ' + ((r && r.message) || '')); }
            });
          }));
          var sel = make('select', '');
          var none = make('option', '', t('noLead')); none.value = '';
          sel.appendChild(none);
          leaders.forEach(function (u) {
            var o = make('option', '', u.Email);
            o.value = u.Email;
            if (u.Email === p.LeadEmail) o.selected = true;
            sel.appendChild(o);
          });
          sel.addEventListener('change', function () {
            api('project.assignLead', { ProjectName: p.ProjectName, LeadEmail: sel.value }).then(function (r) {
              if (r && r.ok) { setMsg(msg, t('done'), true); load(); }
              else { setMsg(msg, errorText(r && r.code) + ' ' + ((r && r.message) || '')); }
            });
          });
          actions.appendChild(sel);
        }
        var tr = make('tr');
        tr.appendChild(textCell(p.ProjectName, true));
        tr.appendChild(textCell(p.ProjectName));
        tr.appendChild(textCell(String(p.IsStore).toUpperCase() === 'TRUE' ? 'STORE' : t(p.Status === 'Open' ? 'projectOpen' : 'projectClosed')));
        tr.appendChild(textCell(p.LeadEmail));
        tr.appendChild(textCell(p.OpenedAt, true));
        tr.appendChild(textCell(p.ClosedAt, true));
        tr.appendChild(actions);
        return tr;
      });
      body.appendChild(table([t('project'), t('projectName'), t('status'), t('lead'), t('openedAt'), t('closedAt'), t('actions')], rows));
    });
  }
}

function transferStateLabel(s) {
  var map = {
    PendingAdmin: 'pending', Approved: 'approved', Completed: 'completed',
    RejectedByAdmin: 'rejectedAdmin', RejectedByReceiver: 'rejectedReceiver',
    Cancelled: 'cancelled', Expired: 'expired'
  };
  return t(map[s] || 'pending');
}

function renderTransfers() {
  var host = el('viewHost');
  clear(host);
  var c = card(t('navTransfers'));
  var msg = make('div', 'msg hidden');
  c.appendChild(msg);
  var body = make('div');
  c.appendChild(body);
  host.appendChild(c);

  function decide(r, decision, note, kind) {
    var action = kind === 'receiver' ? 'transfer.confirm' : 'transfer.decide';
    var payload = kind === 'receiver'
      ? { RequestID: r.RequestID, Decision: decision, ReceiverNote: note }
      : { RequestID: r.RequestID, Decision: decision, DecisionNote: note };
    api(action, payload).then(function (x) {
      if (x && x.ok) { setMsg(msg, t('done'), true); load(); } else { setMsg(msg, errorText(x && x.code)); }
    });
  }

  function load() {
    api('transfer.list', {}).then(function (res) {
      clear(body);
      if (!res || !res.ok) { setMsg(msg, errorText(res && res.code)); return; }
      var list = res.data.requests || [];
      if (!list.length) { body.appendChild(make('p', 'sub', t('noTransfers'))); return; }
      deviceLabelMap().then(function (labels) {
      var rows = list.map(function (r) {
        var noteWrap = make('td');
        var note = make('input', '');
        note.setAttribute('dir', 'auto');
        note.placeholder = t('decisionNote');
        noteWrap.appendChild(note);

        var actions = make('td');
        if (state.user.role === 'Admin' && r.State === 'PendingAdmin') {
          actions.appendChild(btn(t('approve'), 'primary sm', function () { decide(r, 'approve', note.value.trim(), 'admin'); }));
          actions.appendChild(btn(t('reject'), 'danger sm', function () { decide(r, 'reject', note.value.trim(), 'admin'); }));
        }
        if (r.State === 'Approved') {
          actions.appendChild(btn(t('confirmReceipt'), 'primary sm', function () { decide(r, 'confirm', note.value.trim(), 'receiver'); }));
          actions.appendChild(btn(t('rejectReceipt'), 'danger sm', function () { decide(r, 'reject', note.value.trim(), 'receiver'); }));
        }
        var tr = make('tr');
        tr.appendChild(textCell(r.RequestID, true));
        tr.appendChild(textCell(labels[r.SerialNumber] || r.SerialNumber, true));
        tr.appendChild(textCell(r.FromProjectName, true));
        tr.appendChild(textCell(r.ToProjectName, true));
        tr.appendChild(textCell(transferStateLabel(r.State)));
        tr.appendChild(textCell(r.RequestedBy));
        tr.appendChild(textCell(r.Reason || ''));
        tr.appendChild(noteWrap);
        tr.appendChild(actions);
        return tr;
      });
      body.appendChild(table([t('requestId'), t('device'), t('from'), t('to'), t('state'), t('requestedBy'),
        t('requestReason'), t('decisionNote'), t('actions')], rows));
      });
    });
  }
  load();
}

function renderMovement() {
 var host = el('viewHost');
 clear(host);
 var c = card(t('navMovement'));
 var msg = make('div', 'msg hidden');
 c.appendChild(msg);
 var body = make('div');
 c.appendChild(body);
 host.appendChild(c);
 api('movement.list', {}).then(function (res) {
 if (!res || !res.ok) { setMsg(msg, errorText(res && res.code)); return; }
 var list = res.data.movements || [];
 if (!list.length) { body.appendChild(make('p', 'sub', t('noLogs'))); return; }
 var map = { InitialAssignment: 'initialAssignment', Transfer: 'transfer', Correction: 'correction', AutoReturn: 'autoReturn' };
 deviceLabelMap().then(function (labels) {
 body.appendChild(table([t('movementType'), t('device'), t('from'), t('to'), t('movedAt'), t('by'), t('notes')],
 list.map(function (m) {
 return [
 textCell(t(map[m.MovementType] || m.MovementType)),
 textCell(labels[m.SerialNumber] || m.SerialNumber, true),
 textCell(m.FromProjectName, true),
 textCell(m.ToProjectName, true),
 textCell(m.MovedAt, true),
 textCell(m.ConfirmedBy),
 textCell(m.Notes)
 ];
 })));
 });
 });
}

function renderAudit() {
 var host = el('viewHost');
 clear(host);
 var c = card(t('navAudit'));
 var msg = make('div', 'msg hidden');
 c.appendChild(msg);
 var body = make('div');
 c.appendChild(body);
 host.appendChild(c);
 api('audit.list', {}).then(function (res) {
 if (!res || !res.ok) { setMsg(msg, errorText(res && res.code)); return; }
 var list = res.data.logs || [];
 if (!list.length) { body.appendChild(make('p', 'sub', t('noLogs'))); return; }
 list.sort(function (a, b) { return a.At < b.At ? 1 : -1; });
 body.appendChild(table([t('logId'), t('at'), t('email'), t('actorType'), t('action'), t('entityType'), t('entityId'), t('detailsLabel')],
 list.slice(0, 200).map(function (l) {
 return [
 textCell(l.LogID, true), textCell(l.At, true), textCell(l.Email), textCell(l.ActorType),
 textCell(l.Action), textCell(l.EntityType), textCell(l.EntityID, true), textCell(l.Details)
 ];
 })));
 });
}

function renderUpcoming() {
 var host = el('viewHost');
 clear(host);
 var c = card(t('upcomingTitle'));
 var msg = make('div', 'msg hidden');
 c.appendChild(msg);
 var body = make('div');
 c.appendChild(body);
 host.appendChild(c);
 api('reports.upcoming', {}).then(function (res) {
 if (!res || !res.ok) { setMsg(msg, errorText(res && res.code)); return; }
 var list = res.data.devices || [];
 if (!list.length) { body.appendChild(make('p', 'sub', t('stateOk'))); return; }
 body.appendChild(table([t('serial'), t('company'), t('model'), t('nextCal'), t('status')],
 list.map(function (d) {
 var td = make('td');
 td.appendChild(make('span', calClass(d), calLabel(d)));
 return [
 textCell(d.SerialNumber, true),
 textCell(companyLabel(d)),
 textCell((d.Manufacturer ? d.Manufacturer + ' ' : '') + (d.Model || '')),
 textCell(d.NextCalibrationDate, true),
 td
 ];
 })));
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

  var stored = readToken();
  if (stored) {
    var who = jwtEmail(stored);
    var cachedNow = readBootCache(who);
    purgeOldBootCaches(who);
    if (cachedNow) { applyBoot(cachedNow); refreshHint(); }
    else renderLoadingShell(who);
    afterSignIn(stored);
  }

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
