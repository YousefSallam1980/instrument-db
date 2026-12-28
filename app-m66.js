/* Instrument DB - frontend
 * Token lives in memory only. Every API call is a POST with the token in the body.
 * Every visible string comes from I18N below.
 */
'use strict';

/* The version the page reports is taken from the file name of this script
   (app-m56.js -> 1.0.0-m56), so the footer and the API version check always
   name the build that is actually running and can never lag behind a deploy.
   The server's APP_VERSION must carry the same value for the same build. */
function buildVersion() {
  var src = (document.currentScript && document.currentScript.src) || '';
  var m = src.match(/app-([A-Za-z0-9._-]+?)\.js(?:[?#]|$)/);
  return m ? '1.0.0-' + m[1] : '1.0.0-m56';
}

var CONFIG = {
  clientId: '118328281080-agh9snkhm9qcembt8ggatqph10g90r27.apps.googleusercontent.com',
  apiUrl: 'https://script.google.com/macros/s/AKfycbxKV_-H6FUFjbb_UEazRMUAnnVEJw9Ij0PI3iHP8JIlN2YtyH2dLdaJSwlYr86xavPv/exec',
  appVersion: buildVersion()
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
    colType: 'نوع الجهاز', calState: 'حالة المعايرة', nextCalDate: 'تاريخ المعايرة القادمة',
    total: 'الإجمالي', totalStation: 'توتال', level: 'ميزان', otherTypes: 'أخرى',
    navUsers: 'المستخدمون', usersTitle: 'المستخدمون', addUser: 'إضافة مستخدم', fullName: 'الاسم',
    roleLabel: 'الدور', companyEmail: 'ميل الشركة', active: 'نشط', inactive: 'موقوف', userExists: 'الإيميل مسجل بالفعل.',
    kpiTotal: 'إجمالي الأجهزة', kpiInService: 'في الخدمة', kpiAtVendor: 'لدى المورد', kpiCalSoon: 'معايرة تنتهي قريباً',
    connected: 'متصل', disconnected: 'غير متصل', checking: 'جاري الاتصال…',
    staleBanner: 'اتحدّث التطبيق. اضغط لإعادة التحميل.',
    reloadNow: 'إعادة التحميل',
    staleAction: 'الصفحة قديمة ومحتاجة إعادة تحميل قبل أي حفظ أو تحديث.',
    noProject: 'بدون مشروع', editData: 'تعديل البيانات', savedOk: 'تم الحفظ.',
    countFormat: 'عرض {n} من {total}',
    leaderEditHint: 'يمكنك تعديل العهدة والملاحظات فقط، وبقية الحقول للقراءة فقط.',
    readOnlyField: 'غير قابل للتعديل', changeProject: 'تغيير المشروع', changeReason: 'سبب التغيير',
    typeStation: 'توتال', typeLevel: 'ميزان', typeGnss: 'GNSS', typeScanner: 'سكانر', typeOther: 'أخرى',
    noUsers: 'مفيش مستخدمين.', assignProject: 'المشروع',
    invalidEmail: 'الإيميل غير صحيح.',
    loading: 'جاري التحميل…', refreshing: 'تحديث…',
    search: 'بحث', searchPlaceholder: 'بحث…', allLabel: 'الكل',
    exportCsv: 'تصدير CSV', printPdf: 'طباعة PDF', nothingToExport: 'مفيش صفوف ظاهرة للتصدير.',
    movementsTab: 'سجل الحركة', noMovements: 'مفيش حركة مسجلة للجهاز ده.',
    moveRetire: 'خرج من الخدمة', moveUnretire: 'عاد للخدمة',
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
    stAtVendor: 'عند التوكيل',
    errDeviceAtVendor: 'الجهاز عند التوكيل للمعايرة.',
    errOpenTransfer: 'فيه طلب تحويل مفتوح للجهاز.',
    errStaleTransfer: 'طلب التحويل مش مطابق لوضع الجهاز الحالي.',
    sessionExpired: 'الجلسة انتهت. سجل الدخول تاني والشاشة زي ما هي.',
    contractLoading: 'بيتم تحميل العقود…',
    navContracts: 'العقود', contractNumber: 'رقم العقد', contractId: 'رقم العقد الداخلي',
    startDate: 'تاريخ البداية', endDate: 'تاريخ النهاية', renewalDate: 'تاريخ التجديد',
    createContract: 'إنشاء عقد صيانة', contractCreated: 'تم إنشاء العقد.', contractUpdated: 'تم تحديث العقد.',
    devicesOn: 'أجهزة على العقد', edit: 'تعديل',
    contractIdLocked: 'رقم العقد الداخلي ثابت ومش بيتعدل، والأجهزة بتشاور عليه.',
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
    colType: 'Device type', calState: 'Calibration status', nextCalDate: 'Next calibration date',
    total: 'Total', totalStation: 'Total station', level: 'Level', otherTypes: 'Other',
    navUsers: 'Users', usersTitle: 'Users', addUser: 'Add user', fullName: 'Full name',
    roleLabel: 'Role', companyEmail: 'Company email', active: 'Active', inactive: 'Inactive', userExists: 'That email is already registered.',
    kpiTotal: 'Total devices', kpiInService: 'In service', kpiAtVendor: 'At vendor', kpiCalSoon: 'Calibration due soon',
    connected: 'Online', disconnected: 'Offline', checking: 'Connecting…',
    staleBanner: 'The app has been updated. Reload to continue.',
    reloadNow: 'Reload',
    staleAction: 'This page is out of date. Reload it before saving or refreshing.',
    noProject: 'No project', editData: 'Edit details', savedOk: 'Saved.',
    countFormat: 'Showing {n} of {total}',
    leaderEditHint: 'You can edit only the custodian and notes. The other fields are read-only.',
    readOnlyField: 'Read-only', changeProject: 'Change project', changeReason: 'Reason',
    typeStation: 'Total station', typeLevel: 'Level', typeGnss: 'GNSS', typeScanner: 'Scanner', typeOther: 'Other',
    noUsers: 'No users.', assignProject: 'Project',
    invalidEmail: 'That email is not valid.',
    loading: 'Loading…', refreshing: 'Refreshing…',
    search: 'Search', searchPlaceholder: 'Search…', allLabel: 'All',
    exportCsv: 'Export CSV', printPdf: 'Print PDF', nothingToExport: 'No rows are showing to export.',
    movementsTab: 'History', noMovements: 'No movements recorded for this device.',
    moveRetire: 'Closed', moveUnretire: 'Reopened',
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
    stAtVendor: 'At vendor',
    errDeviceAtVendor: 'This device is at the calibration vendor.',
    errOpenTransfer: 'This device has an open transfer request.',
    errStaleTransfer: 'This transfer request no longer matches the device.',
    sessionExpired: 'Your session ended. Sign in again; this screen stays as it is.',
    contractLoading: 'Loading contracts…',
    navContracts: 'Contracts', contractNumber: 'Contract number', contractId: 'Contract ID',
    startDate: 'Start date', endDate: 'End date', renewalDate: 'Renewal date',
    createContract: 'Create maintenance contract', contractCreated: 'Contract created.', contractUpdated: 'Contract updated.',
    devicesOn: 'Devices on contract', edit: 'Edit',
    contractIdLocked: 'The contract ID is permanent and never edited; devices point at it.',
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

/* "shown of total" written in words: a bare "9 / 110" flips to "110 / 9" under RTL, so the
   reader cannot tell which number is which. */
function countLabel(shown, total) {
  if (!total) return '';
  return t('countFormat').replace('{n}', shown).replace('{total}', total);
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
/* A cell that may hold a long value: the text is clipped to a fixed width with the whole
   value in the tooltip, so one long row cannot make the table far wider than the card.
   The full text stays in the DOM, so CSV export still gets every character. */
function clipCell(text, mono) {
  var td = make('td', mono ? 'mono' : '');
  td.setAttribute('dir', 'auto');
  var s = text === null || text === undefined || text === '' ? '\u2014' : String(text);
  var span = make('span', 'clipv');
  span.textContent = s;
  span.title = s;
  td.appendChild(span);
  return td;
}
/* Columns that stay in the table (so CSV and PDF still carry them) but are hidden on screen. */
function hideColumns(tbl, idx) {
  idx.forEach(function (i) {
    [].slice.call(tbl.querySelectorAll('tr')).forEach(function (tr) {
      if (tr.children[i]) tr.children[i].classList.add('colhide');
    });
  });
}
/* One empty state for every list, instead of a bare line of muted text. */
function emptyState(textKey, hintKey) {
  var box = make('div', 'empty');
  box.appendChild(make('div', 'ico', '\u25a4'));
  box.appendChild(make('div', 't', t(textKey)));
  if (hintKey) box.appendChild(make('div', 'h', t(hintKey)));
  return box;
}

/* Device type as a badge, so the type column reads at a glance. */
function typeChip(v) {
  var k = String(v || '').toLowerCase().replace(/[\s_]+/g, '');
  var cls = k === 'level' ? 'st-level' : k === 'totalstation' ? 'st-station' : '';
  return make('span', 'chip' + (cls ? ' ' + cls : ''), typeLabel(v));
}

/* Movement kind as a badge: transfer, back in service, out of service, calibration. */
function moveTypeChip(v) {
  var cls = v === 'Transfer' || v === 'Correction' ? 'mv-transfer'
    : v === 'Retire' ? 'mv-out'
      : v === 'InitialAssignment' || v === 'Unretire' || v === 'AutoReturn' ? 'mv-in' : 'mv-cal';
  return make('span', 'chip ' + cls, moveTypeLabel(v));
}

/* Who did it, as a quiet badge: a person or the system. */
function actorChip(v) {
  var agent = String(v || '').toUpperCase() === 'AGENT';
  return make('span', 'chip actor' + (agent ? ' agent' : ''), v || '\u2014');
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
/* A table wider than the card scrolls inside it, so no column is pushed past the card edge. */
function tblScroll(tbl) {
  var box = make('div', 'tbl-scroll');
  box.appendChild(tbl);
  return box;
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
  var foot = el('footer');
  clear(foot);
  foot.appendChild(document.createTextNode(t('footer') + ' '));
  var ver = make('span', 'ver');
  ver.setAttribute('dir', 'ltr');
  ver.style.unicodeBidi = 'isolate';
  ver.textContent = CONFIG.appVersion;
  foot.appendChild(ver);
  if (STALE) showStale();
  if (state.user) { renderUser(); renderNav(); route(); }
  try { localStorage.setItem('instrumentdb.lang', lang); } catch (e) {}
}

function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  el('themeBtn').textContent = theme === 'dark' ? '☀' : '☾';
  try { localStorage.setItem('instrumentdb.theme', theme); } catch (e) {}
}

/* Connection state under the sign-out button: the last call's outcome plus the browser's own
   online flag, re-checked once a minute while a session is open. */
var CONN = { ok: null, timer: null };
function renderConn() {
  var n = el('connStatus');
  if (!n) return;
  var online = navigator.onLine !== false;
  var good = online && CONN.ok !== false;
  n.className = 'conn ' + (CONN.ok === null ? 'wait' : (good ? 'ok' : 'bad'));
  n.textContent = CONN.ok === null ? t('checking') : (good ? t('connected') : t('disconnected'));
}
function markConn(ok) { CONN.ok = !!ok; renderConn(); }
function pingConn() { api('whoami', {}).then(function (r) { markConn(!!(r && r.ok)); }); }
function startConnWatch() {
  renderConn();
  if (CONN.timer) return;
  CONN.timer = setInterval(pingConn, 60000);
  window.addEventListener('online', function () { renderConn(); pingConn(); });
  window.addEventListener('offline', renderConn);
}

/* The project the open session works in, shown under the email. */
function setHeaderProject(name) {
  var n = el('projectLine');
  if (!n) return;
  n.textContent = name ? (t('openProject') + ': ' + name) : '';
  if (name) n.classList.remove('hidden'); else n.classList.add('hidden');
}

function renderUser() {
  clear(el('whoami'));
  el('whoami').appendChild(make('span', '', t('signedInAs') + ': '));
  el('whoami').appendChild(make('b', '', state.user.email));
  el('roleBadge').textContent = state.user.role === 'Admin' ? t('roleAdmin') : t('roleLeader');
  startConnWatch();
  setHeaderProject(state.project ? state.project.ProjectName : '');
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
  if (code === 'DEVICE_AT_VENDOR') return t('errDeviceAtVendor');
  if (code === 'OPEN_TRANSFER') return t('errOpenTransfer');
  if (code === 'STALE_TRANSFER') return t('errStaleTransfer');
  if (code === 'VERSION_MISMATCH') return t('staleAction');
  return t('generic') + ' (' + code + ')';
}

/* A release moved on while this tab was open. The page cannot talk to the API any more,
   so it stops calling, says so plainly and offers a reload. It never touches the session:
   the person is still signed in, the page is just old. */
var STALE = false;
function showStale() {
  var bar = el('staleBanner');
  if (!bar) {
    bar = make('div', 'stale-banner');
    bar.id = 'staleBanner';
    bar.setAttribute('role', 'alert');
    bar.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:99;display:flex;gap:12px;' +
      'align-items:center;justify-content:center;padding:10px 16px;font-size:14px;font-weight:700;' +
      'background:#b45309;color:#fff;box-shadow:0 4px 16px rgba(0,0,0,.25);';
    var text = make('span', '', t('staleBanner'));
    text.id = 'staleText';
    bar.appendChild(text);
    var reload = make('button', '', t('reloadNow'));
    reload.type = 'button';
    reload.style.cssText = 'font:inherit;font-weight:800;cursor:pointer;border:0;border-radius:8px;' +
      'padding:6px 14px;background:#fff;color:#7c2d12;';
    reload.addEventListener('click', function () { window.location.reload(); });
    bar.appendChild(reload);
    document.body.appendChild(bar);
  } else {
    var tEl = el('staleText');
    if (tEl) tEl.textContent = t('staleBanner');
  }
}

function api(action, payload) {
  if (STALE) return Promise.resolve({ ok: false, code: 'VERSION_MISMATCH' });
  var body = JSON.stringify({ idToken: state.token, action: action, payload: payload || {}, appVersion: CONFIG.appVersion });
  return fetch(CONFIG.apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: body,
    redirect: 'follow'
  }).then(function (res) { markConn(true); return res.json(); }).then(function (out) {
    if (out && out.code === 'VERSION_MISMATCH') { STALE = true; showStale(); }
    if (out && (out.code === 'TOKEN_EXPIRED' || out.code === 'TOKEN_REJECTED' || out.code === 'AUTH_REQUIRED')) authLost();
    return out;
  }).catch(function () {
    markConn(false);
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
  state.authLost = false;
  el('signinCard').classList.add('hidden');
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
    authRecovered();
    return;
  }
  // Google Identity Services can deliver the same credential twice; one boot per account.
  if (who && state.bootFor === who) {
    state.token = credential;
    saveToken(credential);
    authRecovered();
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
    } else if (res && res.code === 'VERSION_MISMATCH') {
      // The page is old, not the session: keep the token and say what to do.
      showStale();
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

/* The Google token died under an open tab. Put the sign-in path back on top of the screen
   instead of leaving every action failing: nothing is cleared, so the same screen returns. */
function authLost() {
  if (state.authLost) return;
  state.authLost = true;
  state.token = null;
  clearToken();
  el('signinCard').classList.remove('hidden');
  el('signinMsg').textContent = t('sessionExpired');
  el('signinMsg').classList.remove('hidden');
  renderGoogleButton();
  if (window.google && google.accounts && google.accounts.id) {
    try { google.accounts.id.prompt(); } catch (e) {}
  }
}

/* Signing back in over a live screen: the token is new, so drop the card and refresh the view. */
function authRecovered() {
  if (!state.authLost) return;
  state.authLost = false;
  el('signinCard').classList.add('hidden');
  el('signinMsg').classList.add('hidden');
  route();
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
  devices: { label: 'navDevices', roles: ['TeamLeader'] },
  alldevices: { label: 'navAllDevices', roles: ['Admin'] },
  adddevice: { label: 'addDevice', roles: ['Admin'] },
  projects: { label: 'navProjects', roles: ['Admin'] },
  contracts: { label: 'navContracts', roles: ['Admin'] },
  transfers: { label: 'navTransfers', roles: ['Admin', 'TeamLeader'] },
  movement: { label: 'navMovement', roles: ['Admin'] },
  audit: { label: 'navAudit', roles: ['Admin'] },
  upcoming: { label: 'navUpcoming', roles: ['Admin', 'TeamLeader'] },
  users: { label: 'navUsers', roles: ['Admin'] }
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
  if (state.view === 'adddevice') return renderAddDeviceForm(true);
  if (state.view === 'projects') return renderProjects();
  if (state.view === 'contracts') return renderContracts();
  if (state.view === 'transfers') return renderTransfers();
  if (state.view === 'movement') return renderMovement();
  if (state.view === 'audit') return renderAudit();
  if (state.view === 'upcoming') return renderUpcoming();
  if (state.view === 'users') return renderUsers();
  return renderMyDevices();
}

/* ------------------------------- shared bits ------------------------------ */

function stateLabel(device) {
  if (device.Status === 'Retired') return t('stRetired');
  if (device.Status === 'InTransit') return t('stInTransit');
  if (device.Status === 'AtVendor') return t('stAtVendor');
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

/* ------------------------------ list helpers ------------------------------ */

/* Search compares on a normalized copy of the row: case, Arabic diacritics and the
   alef/ya/ta-marbuta variants never stop a match, so "احمد" finds "أحمد". */
function normText(v) {
  return String(v === null || v === undefined ? '' : v)
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0670\u0640\u06D6-\u06ED]/g, '')
    .replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627')
    .replace(/\u0649/g, '\u064A')
    .replace(/\u0629/g, '\u0647')
    .replace(/\s+/g, ' ')
    .trim();
}

/* --------------------------- export and print ---------------------------- */

function pad2(n) { return (n < 10 ? '0' : '') + n; }
function todayDash() {
  var d = new Date();
  return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
}

/* Only the rows that are showing, and never the columns that hold a control
   (action buttons, the decision note) - those are not data. */
function visibleColumns(tbl) {
  var rows = [].slice.call(tbl.querySelectorAll('tbody tr')).filter(function (tr) { return tr.style.display !== 'none'; });
  var head = [].slice.call(tbl.querySelectorAll('thead tr:first-child th'));
  var skip = {};
  rows.forEach(function (tr) {
    [].slice.call(tr.children).forEach(function (td, i) {
      if (td.querySelector('input,select,textarea,button')) skip[i] = true;
    });
  });
  return { rows: rows, head: head, skip: skip };
}

/* A cell that a spreadsheet would read as a formula is exported as text: a leading
   apostrophe inside the quoted field. Applied only here, at the export boundary. */
function csvCell(v) {
  var s = String(v === null || v === undefined ? '' : v).replace(/"/g, '""').replace(/\r?\n/g, ' ');
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return '"' + s + '"';
}

/* Built in the page from the rendered table: no server call, UTF-8 BOM so Excel reads Arabic. */
function exportCsv(host, base) {
  var tbl = host.querySelector('table');
  if (!tbl) return;
  var c = visibleColumns(tbl);
  if (!c.rows.length) { window.alert(t('nothingToExport')); return; }
  var lines = [];
  var heads = [];
  c.head.forEach(function (th, i) { if (!c.skip[i]) heads.push(csvCell((th.innerText || '').trim())); });
  lines.push(heads.join(','));
  c.rows.forEach(function (tr) {
    var cells = [];
    [].slice.call(tr.children).forEach(function (td, i) {
      if (c.skip[i]) return;
      cells.push(csvCell(((td.innerText || td.textContent) || '').trim()));
    });
    lines.push(cells.join(','));
  });
  var blob = new Blob(['\uFEFF' + lines.join('\r\n') + '\r\n'], { type: 'text/csv;charset=utf-8;' });
  var url = URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url;
  a.download = base + '-' + todayDash() + '.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(function () { URL.revokeObjectURL(url); }, 3000);
}

/* Print: a title line with the list name and the date, then the table as it shows. */
function printPage(host, title) {
  var old = document.getElementById('printTitle');
  if (old && old.parentNode) old.parentNode.removeChild(old);
  var oldCols = document.getElementById('printCols');
  if (oldCols && oldCols.parentNode) oldCols.parentNode.removeChild(oldCols);
  var tbl = host.querySelector('table');
  if (tbl) {
    var c = visibleColumns(tbl);
    var rules = [];
    Object.keys(c.skip).forEach(function (i) {
      rules.push('table.grid th:nth-child(' + (Number(i) + 1) + '), table.grid td:nth-child(' + (Number(i) + 1) + ') { display: none !important; }');
    });
    if (rules.length) {
      var st = document.createElement('style');
      st.id = 'printCols';
      st.setAttribute('media', 'print');
      st.textContent = rules.join('\n');
      document.head.appendChild(st);
    }
  }
  var tEl = make('div', 'print-only');
  tEl.id = 'printTitle';
  tEl.setAttribute('dir', 'auto');
  tEl.textContent = title + ' — ' + todayDash();
  var wrap = host;
  wrap.insertBefore(tEl, wrap.firstChild);
  window.print();
}

/* The two buttons every list carries. */
function listActions(host, title, base) {
  var row = make('div', 'row list-actions no-print');
  row.appendChild(btn(t('exportCsv'), 'ghost sm', function () { exportCsv(host, base); }));
  row.appendChild(btn(t('printPdf'), 'ghost sm', function () { printPage(host, title); }));
  var tbl = host.querySelector('table');
  if (tbl && tbl.parentNode === host) host.insertBefore(row, tbl);
  else host.appendChild(row);
  return row;
}

function printAction(host, title) {
  var row = make('div', 'row list-actions no-print');
  row.appendChild(btn(t('printPdf'), 'ghost sm', function () { printPage(host, title); }));
  return row;
}

/* A row opts into the search row by carrying its searchable text plus one attribute
   per filter, so every list filters the same way without a second API round trip. */
function markRow(tr, fields) {
  tr.setAttribute('data-search', normText(fields.search));
  Object.keys(fields).forEach(function (k) {
    if (k === 'search') return;
    var v = fields[k];
    tr.setAttribute('data-f-' + k, v === null || v === undefined ? '' : String(v));
  });
  return tr;
}

/* The device row's searchable text: serial, maker, model, custodian, company, status, project. */
function rowSearch(d) {
  return [d.SerialNumber, d.Manufacturer, d.Model, d.CustodianName, companyLabel(d), stateLabel(d),
    calLabel(d), typeLabel(d.DeviceType), d.ProjectName, d.ContractID].join(' ');
}

/* Stored device type -> the word the user asked for. */
function typeLabel(v) {
  var x = String(v || '');
  var k = x.toLowerCase().replace(/[\s_]+/g, '');
  if (k === 'totalstation') return t('typeStation');
  if (k === 'level') return t('typeLevel');
  if (k === 'gnss') return t('typeGnss');
  if (k === 'scanner') return t('typeScanner');
  if (!x) return '—';
  return x;
}

/* The stored type as one of the four buckets the summary counts. */
function typeKey(v) {
  var k = String(v || '').toLowerCase().replace(/[\s_]+/g, '');
  if (k === 'totalstation') return 'station';
  if (k === 'level') return 'level';
  return 'other';
}

/* Status as the word he asked for, in its own colour. */
function statusChip(d) {
  var cls = d.Status === 'InTransit' ? 'st-move'
    : (d.Status === 'InCalibration' || d.Status === 'AtVendor') ? 'st-vendor'
      : d.Status === 'Retired' ? 'st-off' : 'st-on';
  return make('span', 'chip ' + cls, stateLabel(d));
}
function chipCell(node) {
  var td = make('td');
  td.appendChild(node);
  return td;
}

/* The summary under a list heading: how many devices, split by type. */
function summaryChips(devices) {
  var station = 0, level = 0, other = 0;
  devices.forEach(function (d) {
    var k = typeKey(d.DeviceType);
    if (k === 'station') station++;
    else if (k === 'level') level++;
    else other++;
  });
  var box = make('div', 'row summary');
  box.appendChild(make('span', 'chip', t('total') + ': ' + devices.length));
  box.appendChild(make('span', 'chip st-station', t('typeStation') + ': ' + station));
  box.appendChild(make('span', 'chip st-level', t('typeLevel') + ': ' + level));
  if (other) box.appendChild(make('span', 'chip', t('otherTypes') + ': ' + other));
  return box;
}

/* Days from today to a stored yyyy-mm-dd date; null when the date is not usable. */
function daysFromToday(dateStr) {
  var parts = String(dateStr || '').split('-');
  if (parts.length !== 3) return null;
  var then = Date.UTC(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  if (isNaN(then)) return null;
  var now = new Date();
  var today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((then - today) / 86400000);
}

/* The four tiles at the top of كل الأجهزة: one number each, big enough to read across the room. */
function kpiTiles(devices) {
  var total = devices.length;
  var inService = 0;
  var atVendor = 0;
  var calSoon = 0;
  devices.forEach(function (d) {
    var vendor = d.Status === 'InCalibration' || d.Status === 'AtVendor';
    var retired = d.Status === 'Retired';
    if (vendor) atVendor++;
    else if (!retired && d.Status !== 'InTransit') inService++;
    if (retired) return;
    var days = daysFromToday(d.NextCalibrationDate);
    if (days !== null && days <= 60) calSoon++;
  });
  var box = make('div', 'kpis');
  [['kpiTotal', total, ''], ['kpiInService', inService, ''], ['kpiAtVendor', atVendor, 'info'], ['kpiCalSoon', calSoon, 'warn']].forEach(function (row) {
    var tile = make('div', 'kpi' + (row[2] ? ' ' + row[2] : ''));
    tile.appendChild(make('span', 'lbl', t(row[0])));
    tile.appendChild(make('span', 'val', String(row[1])));
    box.appendChild(tile);
  });
  return box;
}

/* Heading line: the list name with export and print on the same line. */
function cardHead(title, hostFn, base) {
  var head = make('div', 'card-head');
  head.appendChild(make('h2', '', title));
  head.appendChild(make('div', 'spacer'));
  var acts = make('div', 'row list-actions no-print');
  acts.appendChild(btn(t('exportCsv'), 'ghost sm', function () { var h = hostFn(); if (h) exportCsv(h, base); }));
  acts.appendChild(btn(t('printPdf'), 'ghost sm', function () { var h = hostFn(); if (h) printPage(h, title); }));
  head.appendChild(acts);
  return head;
}

function textInput(value) {
  var i = make('input', 'inp');
  i.type = 'text';
  i.value = value === null || value === undefined ? '' : String(value);
  i.setAttribute('dir', 'auto');
  return i;
}
function dateInput(value) {
  var i = make('input', 'inp');
  i.type = 'date';
  i.value = value || '';
  i.setAttribute('lang', 'ar-EG');
  return i;
}

/* Chrome paints an empty date field as mm/dd/yyyy whatever the page language is, so the empty
   state gets an Arabic hint instead: while the field is empty and untouched its native text is
   hidden and the hint shows. The input keeps type=date, so the value read and sent to the API
   is still yyyy-mm-dd and the native picker is unchanged. */
function decorateDates(root) {
  [].slice.call(root.querySelectorAll('input[type=date]')).forEach(function (inp) {
    if (inp.parentNode && inp.parentNode.classList && inp.parentNode.classList.contains('datefield')) return;
    var box = make('div', 'datefield');
    inp.parentNode.insertBefore(box, inp);
    box.appendChild(inp);
    if (!inp.getAttribute('lang')) inp.setAttribute('lang', 'ar-EG');
    var show = make('span', 'datefield-show');
    box.appendChild(show);
    function dmy(iso) {
      var p = String(iso || '').split('-');
      return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : '';
    }
    function sync() {
      box.classList.toggle('is-empty', !inp.value);
      show.textContent = dmy(inp.value);
    }
    ['input', 'change', 'blur'].forEach(function (ev) {
      inp.addEventListener(ev, function () { box.classList.remove('is-focus'); sync(); });
    });
    inp.addEventListener('focus', function () { box.classList.add('is-focus'); });
    sync();
  });
}
function labeled(labelKey, input) {
  var l = make('label', '', t(labelKey));
  l.appendChild(input);
  return l;
}

/* ContractID -> the contract's own number, so the العقد column reads like a contract. */
var CONTRACTS = null;
/* Contract numbers, fetched once per session. A failed lookup is retried once and then left
   uncached, so one bad call cannot pin the column to raw ids for the rest of the session. */
function contractLabelMap(attempt) {
  if (CONTRACTS) return Promise.resolve(CONTRACTS);
  var tries = attempt || 0;
  return api('contract.list', {}).then(function (res) {
    if (!res || !res.ok) {
      if (tries < 1) {
        return new Promise(function (r) { setTimeout(r, 600); }).then(function () {
          return contractLabelMap(tries + 1);
        });
      }
      return null;
    }
    var map = {};
    var list = (res.data && (res.data.contracts || res.data)) || [];
    if (Object.prototype.toString.call(list) !== '[object Array]') list = [];
    list.forEach(function (c) { map[c.ContractID] = c.ContractNumber || c.ContractID; });
    CONTRACTS = map;
    return map;
  }).catch(function () { return null; });
}

function statusFilterOptions() {
  return [['Active', 'stActive'], ['InTransit', 'stInTransit'], ['AtVendor', 'stAtVendor'],
    ['InCalibration', 'stInCalibration'], ['Retired', 'stRetired']]
    .map(function (p) { return { value: p[0], label: t(p[1]) }; });
}

function companyFilterOptions() {
  return [{ value: 'DMC', label: 'DMC' }, { value: 'CURVE', label: 'CURVE' }];
}

/* Every list page carries the same row: a search box plus the filters that fit that list.
   opts: {host, placeholder, filters: [{key, label, options: [{value, label}]}]} */
function listBar(opts) {
  var bar = make('div', 'inline-form list-bar');
  var input = make('input', 'inp');
  input.type = 'search';
  input.placeholder = opts.placeholder || t('searchPlaceholder');
  input.setAttribute('dir', 'auto');
  var lab = make('label', '', '');
  lab.appendChild(make('span', 'k', t('search')));
  lab.appendChild(input);
  bar.appendChild(lab);
  var selects = {};
  var keys = [];
  (opts.filters || []).forEach(function (f) {
    var sel = make('select', '');
    var all = make('option', '', t('allLabel'));
    all.value = '';
    sel.appendChild(all);
    (f.options || []).forEach(function (o) {
      var op = make('option', '', o.label);
      op.value = o.value;
      sel.appendChild(op);
    });
    var l = make('label', '', '');
    l.appendChild(make('span', 'k', f.label));
    l.appendChild(sel);
    bar.appendChild(l);
    selects[f.key] = sel;
    keys.push(f.key);
  });
  var count = make('span', 'sub count');
  bar.appendChild(count);

  function apply() {
    var rows = [].slice.call(opts.host.querySelectorAll('table tbody tr'));
    var q = normText(input.value);
    var shown = 0;
    rows.forEach(function (tr) {
      var ok = !q || (tr.getAttribute('data-search') || '').indexOf(q) >= 0;
      for (var i = 0; ok && i < keys.length; i++) {
        var v = selects[keys[i]].value;
        if (v && tr.getAttribute('data-f-' + keys[i]) !== v) ok = false;
      }
      tr.style.display = ok ? '' : 'none';
      if (ok) shown++;
    });
    count.textContent = countLabel(shown, rows.length);
  }
  input.addEventListener('input', apply);
  keys.forEach(function (k) { selects[k].addEventListener('change', apply); });
  return { bar: bar, apply: apply, input: input, selects: selects, count: count };
}

/* Per-column filters: a compact second header row. A text column filters by typing,
   a fixed-value column gets a dropdown of the values actually present in the table.
   specs[i] is 'text', 'select' or null (no filter for that column). */
function addColumnFilters(tbl, specs, bar) {
  var thead = tbl.querySelector('thead');
  var hr = make('tr', 'cfilters');
  var controls = [];
  specs.forEach(function (sp, i) {
    var th = make('th');
    var ctl = null;
    if (sp === 'text') {
      ctl = make('input', 'cf');
      ctl.type = 'search';
      ctl.setAttribute('dir', 'auto');
      ctl.placeholder = '…';
    } else if (sp === 'select') {
      ctl = make('select', 'cf');
      var all = make('option', '', '');
      all.value = '';
      ctl.appendChild(all);
      var seen = {};
      [].slice.call(tbl.querySelectorAll('tbody tr')).forEach(function (tr) {
        var td = tr.children[i];
        var v = td ? td.textContent.trim() : '';
        if (!v || v === '—' || seen[v]) return;
        seen[v] = 1;
        var o = make('option', '', v);
        o.value = v;
        ctl.appendChild(o);
      });
    }
    if (ctl) { th.appendChild(ctl); controls[i] = ctl; }
    hr.appendChild(th);
  });
  thead.appendChild(hr);

  function recount() {
    var rows = [].slice.call(tbl.querySelectorAll('tbody tr'));
    var n = 0;
    rows.forEach(function (tr) {
      if (tr.style.display !== 'none' && !tr.classList.contains('cfx-hide')) n++;
    });
    if (bar && bar.count) bar.count.textContent = countLabel(n, rows.length);
  }

  function apply() {
    var rows = [].slice.call(tbl.querySelectorAll('tbody tr'));
    var vals = controls.map(function (c) { return c ? normText(c.value) : ''; });
    rows.forEach(function (tr) {
      var ok = true;
      for (var i = 0; i < vals.length && ok; i++) {
        if (!vals[i]) continue;
        var td = tr.children[i];
        var cell = normText(td ? td.textContent : '');
        if (controls[i].tagName === 'SELECT') { if (cell !== vals[i]) ok = false; }
        else if (cell.indexOf(vals[i]) < 0) ok = false;
      }
      if (ok) tr.classList.remove('cfx-hide'); else tr.classList.add('cfx-hide');
    });
    recount();
  }
  controls.forEach(function (c) {
    if (!c) return;
    c.addEventListener('input', apply);
    c.addEventListener('change', apply);
  });
  if (bar && bar.input) bar.input.addEventListener('input', recount);
  return apply;
}

function deviceRow(d, onClick) {
  var tr = make('tr', onClick ? 'rowlink' : '');
  tr.appendChild(textCell(d.SerialNumber, true));
  tr.appendChild(textCell(companyLabel(d)));
  tr.appendChild(textCell(d.CustodianName || t('custodianNone')));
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
  var c = card('');
  var body = make('div');
  var head = cardHead(t('myDevices'), function () { return body; }, 'my-devices');
  c.appendChild(head);
  var summary = make('div');
  c.appendChild(summary);
  var msg = make('div', 'msg hidden');
  c.appendChild(msg);
  c.appendChild(body);
  host.appendChild(c);

  var bootMy = state.bootDevices ? { ok: true, data: { devices: state.bootDevices, storeAvailable: state.bootStore, project: state.bootProject } } : null;
  state.bootDevices = null;
  (bootMy ? Promise.resolve(bootMy) : api('device.list', {})).then(function (res) {
    clear(body);
    clear(summary);
    if (!res || !res.ok) { setMsg(msg, errorText(res && res.code)); return; }
    state.devices = res.data.devices || [];
    state.storeAvailable = res.data.storeAvailable || 0;
    state.project = res.data.project;
    setHeaderProject(state.project ? state.project.ProjectName : '');
    if (!state.devices.length) { body.appendChild(emptyState('noDevices')); return; }
    summary.appendChild(summaryChips(state.devices));
    if (state.storeAvailable) summary.appendChild(make('span', 'chip', t('storeAvailable') + ': ' + state.storeAvailable));
    var bar = listBar({
      host: body,
      placeholder: t('searchPlaceholder'),
      filters: [
        { key: 'status', label: t('status'), options: statusFilterOptions() },
        { key: 'company', label: t('company'), options: companyFilterOptions() }
      ]
    });
    body.appendChild(bar.bar);
    var myTbl = table([t('serial'), t('colType'), t('model'), t('company'), t('status'), t('calState'), t('nextCalDate')],
      state.devices.map(function (d) {
        var tr = make('tr', 'rowlink');
        tr.addEventListener('click', function () { openDevice(d.SerialNumber); });
        tr.appendChild(textCell(d.SerialNumber, true));
        tr.appendChild(chipCell(typeChip(d.DeviceType)));
        tr.appendChild(textCell(d.Model));
        tr.appendChild(textCell(companyLabel(d)));
        tr.appendChild(chipCell(statusChip(d)));
        tr.appendChild(chipCell(make('span', calClass(d), calLabel(d))));
        tr.appendChild(textCell(d.NextCalibrationDate, true));
        return markRow(tr, { search: rowSearch(d), status: d.Status || '', company: d.Company || '' });
      }));
    body.appendChild(tblScroll(myTbl));
    bar.apply();
    addColumnFilters(myTbl, ['text', 'select', 'text', 'select', 'select', 'select', 'text'], bar);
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

function openDevice(deviceId, tab) {
  return api('device.get', { SerialNumber: deviceId }).then(function (res) {
    if (!res || !res.ok) return;
    state.device = res.data.device;
    state.calibrations = res.data.calibrations || [];
    state.deviceTab = tab || 'detail';
    renderDetail();
  });
}

/* --------------------------- device movement history ---------------------- */

function moveTypeLabel(v) {
  var map = {
    InitialAssignment: 'initialAssignment', Transfer: 'transfer', Correction: 'correction',
    AutoReturn: 'autoReturn', Retire: 'moveRetire', Unretire: 'moveUnretire'
  };
  return t(map[v] || v);
}

/* This device's own history only: assignment, transfers, corrections, auto returns, close and reopen.
   A transfer row also carries the state of the request that moved it. Newest first. */
function renderDeviceMovements(panel, d) {
  var body = make('div');
  panel.appendChild(body);
  var msg = make('div', 'msg hidden');
  panel.appendChild(msg);
  Promise.all([
    api('movement.list', { SerialNumber: d.SerialNumber }),
    api('transfer.list', {})
  ]).then(function (out) {
    var mres = out[0], tres = out[1];
    clear(body);
    if (!mres || !mres.ok) { setMsg(msg, errorText(mres && mres.code)); return; }
    var list = (mres.data.movements || []).slice();
    list.sort(function (a, b) { return a.MovedAt < b.MovedAt ? 1 : -1; });
    if (!list.length) { body.appendChild(emptyState('noMovements')); return; }
    var states = {};
    if (tres && tres.ok) (tres.data.requests || []).forEach(function (r) { states[r.RequestID] = r.State; });
    var bar = listBar({
      host: body,
      placeholder: t('searchPlaceholder'),
      filters: [{
        key: 'type', label: t('movementType'),
        options: ['InitialAssignment', 'Transfer', 'Correction', 'AutoReturn', 'Retire', 'Unretire']
          .map(function (v) { return { value: v, label: moveTypeLabel(v) }; })
      }]
    });
    body.appendChild(bar.bar);
    body.appendChild(tblScroll(table([t('movementType'), t('from'), t('to'), t('state'), t('movedAt'), t('by'), t('notes')],
      list.map(function (m) {
        var stateText = '';
        if (m.TransferRequestID && states[m.TransferRequestID]) stateText = transferStateLabel(states[m.TransferRequestID]);
        else if (m.MovementType === 'Retire') stateText = t('stRetired');
        else if (m.MovementType === 'Unretire') stateText = t('stActive');
        var tr = markRow(make('tr'), {
          search: [moveTypeLabel(m.MovementType), m.FromProjectName, m.ToProjectName, m.MovedAt, m.ConfirmedBy, m.Notes, stateText].join(' '),
          type: m.MovementType || ''
        });
        tr.appendChild(textCell(moveTypeLabel(m.MovementType)));
        tr.appendChild(textCell(m.FromProjectName, true));
        tr.appendChild(textCell(m.ToProjectName, true));
        tr.appendChild(textCell(stateText));
        tr.appendChild(textCell(m.MovedAt, true));
        tr.appendChild(textCell(m.ConfirmedBy));
        tr.appendChild(textCell(m.Notes));
        return tr;
      }))));
    bar.apply();
    listActions(body, t('movementsTab'), 'device-' + d.SerialNumber);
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
    ['calibrate', t('completeBtn'), !!openCal],
    ['movements', t('movementsTab'), true]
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
  c.appendChild(printAction(panel, t('details') + ' — ' + (d.SerialNumber || d.Model || '')));

  if (active === 'handover') {
    renderHandoverForm(openCal && !String(openCal.ReceiptDate || '').trim() ? openCal : null, panel);
  } else if (active === 'transfer') {
    renderTransferForm(panel);
  } else if (active === 'calibrate') {
    if (openCal) renderCompleteForm(openCal, panel);
    else panel.appendChild(make('p', 'sub', t('stateNone')));
  } else if (active === 'movements') {
    renderDeviceMovements(panel, d);
  } else {
    /* Fixed facts: the three fields he wants locked, plus the serial. */
    var grid = make('div', 'fields');
    grid.appendChild(fieldRow('serial', d.SerialNumber));
    grid.appendChild(fieldRow('project', d.ProjectName));
    grid.appendChild(fieldRow('status', stateLabel(d)));
    grid.appendChild(fieldRow('lastCal', d.LastCalibrationDate));
    grid.appendChild(fieldRow('nextCal', d.NextCalibrationDate));
    panel.appendChild(grid);

    /* Everything the API lets a user change, in one form. A team leader may change only the
       custodian and the notes; the server refuses the rest, and the form shows them locked. */
    var isAdminUser = !!(state.user && state.user.role === 'Admin');
    panel.appendChild(make('h3', '', t('editData')));
    if (!isAdminUser) panel.appendChild(make('p', 'sub', t('leaderEditHint')));
    var formMsg = make('div', 'msg hidden');
    var form = make('div', 'inline-form');
    var typeSel = make('select', '');
    /* The sheet holds two spellings of the same type: "Total Station" (imported rows) and
       "TotalStation" (rows added through the app). The option that matches the stored type
       carries the stored spelling back, so saving a device never rewrites its type. */
    var storedType = String(d.DeviceType || '').trim();
    var typeFlat = storedType.toLowerCase().replace(/[\s_]+/g, '');
    [['TotalStation', 'typeStation'], ['Level', 'typeLevel'], ['GNSS', 'typeGnss'],
      ['Scanner', 'typeScanner'], ['Other', 'typeOther']].forEach(function (pair) {
      var o = make('option', '', t(pair[1]));
      var match = pair[0].toLowerCase() === typeFlat;
      o.value = match ? storedType : pair[0];
      if (match) o.selected = true;
      typeSel.appendChild(o);
    });
    var makerInp = textInput(d.Manufacturer);
    var modelInp = textInput(d.Model);
    var companySel = companyOptions(d.Company || '', true);
    /* Company is an Admin-only field on the server. A leader sees it but cannot change it,
       and the save below never sends it for them. */
    if (!(state.user && state.user.role === 'Admin')) companySel.disabled = true;
    var contractSel = make('select', '');
    /* Never save a contract the form never received: until contract.list answers, the field is
       disabled and the save leaves ContractID out instead of sending an empty one. */
    var contractReady = false;
    contractSel.disabled = true;
    var custInp = textInput(d.CustodianName);
    var purchaseInp = dateInput(d.PurchaseDate);
    var warrantyInp = dateInput(d.WarrantyEndDate);
    var notesInp = textInput(d.Notes);
    /* Locked for team leaders: type, vendor, model, company, contract, purchase and warranty. */
    if (!isAdminUser) {
      [typeSel, makerInp, modelInp, purchaseInp, warrantyInp, companySel].forEach(function (el) { el.disabled = true; });
    }
    form.appendChild(labeled('colType', typeSel));
    form.appendChild(labeled('maker', makerInp));
    form.appendChild(labeled('model', modelInp));
    form.appendChild(labeled('companySet', companySel));
    form.appendChild(labeled('contract', contractSel));
    form.appendChild(labeled('custodian', custInp));
    form.appendChild(labeled('purchaseDate', purchaseInp));
    form.appendChild(labeled('warrantyEnd', warrantyInp));
    form.appendChild(labeled('notes', notesInp));
    decorateDates(form);
    panel.appendChild(form);
    panel.appendChild(formMsg);
    contractLabelMap().then(function (map) {
      if (!map) return;
      contractReady = isAdminUser;
      if (isAdminUser) contractSel.disabled = false;
      var none = make('option', '', '—');
      none.value = '';
      contractSel.appendChild(none);
      Object.keys(map).sort().forEach(function (id) {
        var o = make('option', '', map[id] + ' (' + id + ')');
        o.value = id;
        if (id === d.ContractID) o.selected = true;
        contractSel.appendChild(o);
      });
      if (d.ContractID && !map[d.ContractID]) {
        var keep = make('option', '', d.ContractID);
        keep.value = d.ContractID;
        keep.selected = true;
        contractSel.appendChild(keep);
      }
    });
    var saveRow = make('div', 'row');
    var saveBtn = btn(t('save'), 'primary sm', function () {
      var payload;
      if (!isAdminUser) {
        /* A leader sends the two fields the server lets them change, and nothing else: sending a
           locked field would be refused outright, so it is never in the body. */
        payload = {
          SerialNumber: d.SerialNumber,
          CustodianName: custInp.value.trim(),
          Notes: notesInp.value.trim()
        };
      } else {
        payload = {
          SerialNumber: d.SerialNumber,
          DeviceType: typeSel.value,
          Manufacturer: makerInp.value.trim(),
          Model: modelInp.value.trim(),
          CustodianName: custInp.value.trim(),
          PurchaseDate: purchaseInp.value.trim(),
          WarrantyEndDate: warrantyInp.value.trim(),
          Notes: notesInp.value.trim()
        };
        if (companySel.value && companySel.value !== d.Company) payload.Company = companySel.value;
        if (contractReady) payload.ContractID = contractSel.value;
        if (!latinOnly(payload.Manufacturer) || !latinOnly(payload.Model)) { setMsg(formMsg, t('latinOnly')); return; }
        if (payload.PurchaseDate && !dateOk(payload.PurchaseDate)) { setMsg(formMsg, t('badDate')); return; }
        if (payload.WarrantyEndDate && !dateOk(payload.WarrantyEndDate)) { setMsg(formMsg, t('badDate')); return; }
      }
      saveBtn.disabled = true;
      saveBtn.textContent = t('saving');
      api('device.update', payload).then(function (r) {
        saveBtn.disabled = false;
        saveBtn.textContent = t('save');
        if (r && r.ok) { openDevice(d.SerialNumber); }
        else { setMsg(formMsg, errorText(r && r.code) + ' ' + ((r && r.message) || '')); }
      });
    });
    saveRow.appendChild(saveBtn);
    panel.appendChild(saveRow);

    /* Project moves are logged, so an Admin changes the project through a correction, not a bare edit. */
    if (state.user && state.user.role === 'Admin') {
      panel.appendChild(make('h3', '', t('changeProject')));
      var pMsg = make('div', 'msg hidden');
      var pRow = make('div', 'inline-form');
      var projSel = make('select', '');
      var reasonInp = textInput('');
      pRow.appendChild(labeled('project', projSel));
      pRow.appendChild(labeled('changeReason', reasonInp));
      panel.appendChild(pRow);
      panel.appendChild(pMsg);
      api('project.list', {}).then(function (r) {
        var list = (r && r.ok && (r.data.projects || [])) || [];
        list.forEach(function (p) {
          if (p.ProjectName === d.ProjectName) return;
          var o = make('option', '', p.ProjectName + (p.Status === 'Open' ? '' : ' — ' + t('projectClosed')));
          o.value = p.ProjectName;
          projSel.appendChild(o);
        });
        if (!projSel.options.length) projSel.appendChild(make('option', '', '—'));
      });
      var moveBtn = btn(t('changeProject'), 'ghost sm', function () {
        if (!projSel.value) return;
        moveBtn.disabled = true;
        api('device.correctProject', { SerialNumber: d.SerialNumber, ToProjectName: projSel.value, Notes: reasonInp.value.trim() }).then(function (r) {
          moveBtn.disabled = false;
          if (r && r.ok) openDevice(d.SerialNumber);
          else setMsg(pMsg, errorText(r && r.code) + ' ' + ((r && r.message) || ''));
        });
      });
      pRow.appendChild(moveBtn);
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
  var wrap = make('label', 'field inline');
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
          openDevice(state.device.SerialNumber, 'calibrate');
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
          openDevice(state.device.SerialNumber, 'calibrate');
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

  var maintWrap = make('label', 'field inline');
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

  var fileWrap = make('label', 'field inline');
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

function renderAddDeviceForm(asView) {
  var host = el('viewHost');
  if (asView) clear(host);
  dropFormCards();
  var c = card(t('addDevice'));
  c.id = 'addDeviceCard';
  host.appendChild(c);
  var body = make('div');
  c.appendChild(body);
  var msg = make('div', 'msg hidden');
  c.appendChild(msg);

  var typeWrap = make('label', 'field inline');
  typeWrap.appendChild(make('span', 'k', t('deviceTypeLabel')));
  var typeSel = make('select', '');
  ['TotalStation', 'Level', 'GNSS', 'Scanner', 'Other'].forEach(function (v) {
    var o = make('option', '', v); o.value = v; typeSel.appendChild(o);
  });
  typeWrap.appendChild(typeSel);
  body.appendChild(typeWrap);

  var coWrap = make('label', 'field inline');
  coWrap.appendChild(make('span', 'k', t('company')));
  var companySel = companyOptions('', false);
  companySel.selectedIndex = -1;
  coWrap.appendChild(companySel);
  body.appendChild(coWrap);

  var cuWrap = make('label', 'field inline');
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

  var cWrap = make('label', 'field inline');
  cWrap.appendChild(make('span', 'k', t('chooseContract')));
  var contractSel = make('select', '');
  cWrap.appendChild(contractSel);
  body.appendChild(cWrap);

  var pWrap = make('label', 'field inline');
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

  var notesWrap = make('label', 'field inline');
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
      var o = make('option', '', (ct.ContractNumber || ct.ContractID) + ' — ' + (ct.Vendor || ''));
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

  var destWrap = make('label', 'field inline');
  destWrap.appendChild(make('span', 'k', t('destination')));
  var dest = make('select', '');
  destWrap.appendChild(dest);
  body.appendChild(destWrap);

  var reasonWrap = make('label', 'field inline');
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
  var c = card('');
  var body = make('div');
  var head = cardHead(t('allDevices'), function () { return body; }, 'devices');
  c.appendChild(head);
  var summary = make('div');
  c.appendChild(summary);
  /* Adding a device lives in its own tab now, so this screen offers no button for it.
     The API actions data.seedTest / data.resetDummy still exist, just not reachable here. */
  var msg = make('div', 'msg hidden');
  c.appendChild(msg);
  c.appendChild(body);
  host.appendChild(c);

  function load() {
    var first = state.bootDevices ? { ok: true, data: { devices: state.bootDevices } } : null;
    state.bootDevices = null;
    Promise.all([(first ? Promise.resolve(first) : api('device.list', {})), contractLabelMap()]).then(function (both) {
      var res = both[0], contracts = both[1] || {};
      clear(body);
      clear(summary);
      if (!res || !res.ok) { setMsg(msg, errorText(res && res.code)); return; }
      setMsg(msg, '');
      var devices = res.data.devices || [];
      if (!devices.length) { body.appendChild(emptyState('noDevices')); return; }
      var projects = [];
      devices.forEach(function (d) {
        if (d.ProjectName && projects.indexOf(d.ProjectName) === -1) projects.push(d.ProjectName);
      });
      projects.sort();
      /* The top row carries the search box only: the per-column filters under the headers
         already cover project, status and company. */
      var bar = listBar({
        host: body,
        placeholder: t('searchPlaceholder')
      });
      body.appendChild(bar.bar);
      var rows = devices.map(function (d) {
        var actions = make('td');
        actions.appendChild(btn(d.Status === 'Retired' ? t('reopen') : t('close'), 'ghost sm', function () {
          api(d.Status === 'Retired' ? 'device.unretire' : 'device.retire', { SerialNumber: d.SerialNumber }).then(function (r) {
            if (r && r.ok) { setMsg(msg, t('done'), true); load(); } else { setMsg(msg, errorText(r && r.code)); }
          });
        }));
        actions.appendChild(btn(t('detailsBtn'), 'ghost sm', function () { openDevice(d.SerialNumber); }));
        var tr = make('tr');
        tr.appendChild(textCell(d.SerialNumber, true));
        tr.appendChild(chipCell(typeChip(d.DeviceType)));
        tr.appendChild(textCell(d.Model));
        tr.appendChild(textCell(companyLabel(d)));
        tr.appendChild(textCell(d.ProjectName, true));
        tr.appendChild(textCell(d.CustodianName || t('custodianNone')));
        tr.appendChild(chipCell(statusChip(d)));
        tr.appendChild(textCell(d.ContractID ? (contracts[d.ContractID] || d.ContractID) : '—'));
        tr.appendChild(actions);
        var marked = markRow(tr, {
          search: rowSearch(d),
          project: d.ProjectName || '', status: d.Status || '', company: d.Company || ''
        });
        /* The KPI tiles read the visible rows, so each row carries its own device. */
        marked._device = d;
        return marked;
      });
      var allTbl = table([t('serial'), t('colType'), t('model'), t('company'), t('project'), t('custodian'), t('status'), t('contract'), t('actions')], rows);
      body.appendChild(tblScroll(allTbl));
      bar.apply();
      addColumnFilters(allTbl, ['text', 'select', 'text', 'select', 'select', 'text', 'select', 'select', null], bar);

      /* The four tiles describe the table under them, not the whole dataset: search, the
         column filters and the status filters all narrow the set and the tiles follow. */
      function visibleDevices() {
        var out = [];
        [].slice.call(allTbl.querySelectorAll('tbody tr')).forEach(function (tr) {
          if (tr.style.display === 'none' || tr.classList.contains('cfx-hide')) return;
          if (tr._device) out.push(tr._device);
        });
        return out;
      }
      function renderKpis() {
        clear(summary);
        summary.appendChild(kpiTiles(visibleDevices()));
      }
      var kpiTimer = null;
      function scheduleKpis() {
        if (kpiTimer) clearTimeout(kpiTimer);
        kpiTimer = setTimeout(renderKpis, 40);
      }
      renderKpis();
      [bar.bar, allTbl].forEach(function (root) {
        root.addEventListener('input', scheduleKpis);
        root.addEventListener('change', scheduleKpis);
      });
      try { performance.mark('idb:data'); } catch (e) {}
    });
  }

  load();
}

function renderUsers() {
  var host = el('viewHost');
  clear(host);
  var c = card(t('usersTitle'));
  var msg = make('div', 'msg hidden');
  c.appendChild(msg);

  var form = make('div', 'inline-form');
  var emailInp = textInput('');
  emailInp.type = 'email';
  var companyInp = textInput('');
  companyInp.type = 'email';
  companyInp.setAttribute('dir', 'ltr');
  var nameInp = textInput('');
  var roleSel = make('select', '');
  [['TeamLeader', 'roleLeader'], ['Admin', 'roleAdmin']].forEach(function (pair) {
    var o = make('option', '', t(pair[1]));
    o.value = pair[0];
    roleSel.appendChild(o);
  });
  var projSel = make('select', '');
  var none = make('option', '', t('noProject'));
  none.value = '';
  projSel.appendChild(none);
  form.appendChild(labeled('email', emailInp));
  form.appendChild(labeled('fullName', nameInp));
  form.appendChild(labeled('companyEmail', companyInp));
  form.appendChild(labeled('roleLabel', roleSel));
  form.appendChild(labeled('assignProject', projSel));
  c.appendChild(form);

  var addRow = make('div', 'row');
  var addBtn = btn(t('addUser'), 'primary sm', function () {
    var email = emailInp.value.trim();
    var name = nameInp.value.trim();
    if (!email || email.indexOf('@') < 1) { setMsg(msg, t('invalidEmail')); return; }
    addBtn.disabled = true;
    api('user.add', { Email: email, FullName: name, Role: roleSel.value, Active: 'TRUE', CompanyEmail: companyInp.value.trim() }).then(function (r) {
      if (!r || !r.ok) {
        addBtn.disabled = false;
        setMsg(msg, errorText(r && r.code) + ' ' + ((r && r.message) || ''));
        return;
      }
      if (!projSel.value) {
        addBtn.disabled = false;
        setMsg(msg, t('savedOk'), true);
        emailInp.value = ''; nameInp.value = ''; companyInp.value = '';
        load();
        return;
      }
      api('project.assignLead', { ProjectName: projSel.value, LeadEmail: email }).then(function (r2) {
        addBtn.disabled = false;
        if (r2 && r2.ok) { setMsg(msg, t('savedOk'), true); emailInp.value = ''; nameInp.value = ''; companyInp.value = ''; load(); }
        else { setMsg(msg, t('savedOk') + ' ' + errorText(r2 && r2.code) + ' ' + ((r2 && r2.message) || '')); load(); }
      });
    });
  });
  addRow.appendChild(addBtn);
  c.appendChild(addRow);

  var body = make('div');
  c.appendChild(body);
  host.appendChild(c);

  function load() {
    Promise.all([api('user.list', {}), api('project.list', {})]).then(function (both) {
      var res = both[0], pr = both[1];
      clear(body);
      var users = (res && res.ok && res.data.users) || [];
      if (!users.length) { body.appendChild(emptyState('noUsers')); return; }
      var projects = (pr && pr.ok && (pr.data.projects || [])) || [];
      projSel.innerHTML = '';
      var noneOpt = make('option', '', t('noProject'));
      noneOpt.value = '';
      projSel.appendChild(noneOpt);
      projects.forEach(function (p) {
        if (p.Status !== 'Open') return;
        var o = make('option', '', p.ProjectName);
        o.value = p.ProjectName;
        projSel.appendChild(o);
      });
      /* Existing users have no company email yet, so the cell is an input that saves itself
         on change through user.update; blank stays blank. */
      function companyEmailCell(u) {
        var inp = make('input', 'inp');
        inp.type = 'email';
        inp.setAttribute('dir', 'ltr');
        inp.setAttribute('aria-label', t('companyEmail'));
        inp.value = u.CompanyEmail || '';
        inp.addEventListener('change', function () {
          var next = inp.value.trim();
          if (next === (u.CompanyEmail || '')) return;
          api('user.update', { Email: u.Email, CompanyEmail: next }).then(function (r) {
            if (r && r.ok) { u.CompanyEmail = next; setMsg(msg, t('savedOk'), true); }
            else { inp.value = u.CompanyEmail || ''; setMsg(msg, errorText(r && r.code) + ' ' + ((r && r.message) || '')); }
          });
        });
        return inp;
      }
      body.appendChild(table([t('email'), t('fullName'), t('roleLabel'), t('companyEmail'), t('status'), t('notes')],
        users.map(function (u) {
          return [
            textCell(u.Email, true),
            textCell(u.FullName),
            textCell(u.Role === 'Admin' ? t('roleAdmin') : t('roleLeader')),
            companyEmailCell(u),
            textCell(String(u.Active).toUpperCase() === 'TRUE' ? t('active') : t('inactive')),
            textCell(u.Notes)
          ];
        })));
    });
  }
  load();
}

/* One contract as a card: its data editable in place, and the devices sitting on it.
   The id is shown, never edited: it is the key every device row stores. */
function openContract(ct) {
  var host = el('viewHost');
  clear(host);
  var c = card(ct.ContractNumber || ct.ContractID);
  var msg = make('div', 'msg hidden');
  c.appendChild(msg);
  var top = make('div', 'row list-actions no-print');
  top.appendChild(btn(t('back'), 'ghost sm', function () { state.view = 'contracts'; renderNav(); route(); }));
  c.appendChild(top);

  var grid = make('div', 'inline-form');
  var inputs = {};
  var fields = [
    ['ContractNumber', 'text', 'contractNumber'],
    ['Vendor', 'text', 'vendor'],
    ['StartDate', 'date', 'startDate'],
    ['EndDate', 'date', 'endDate'],
    ['RenewalDate', 'date', 'renewalDate'],
    ['Notes', 'text', 'notes']
  ];
  fields.forEach(function (f) {
    var lab = make('label', '', t(f[2]));
    var inp = make('input', '');
    inp.type = f[1];
    inp.setAttribute('dir', 'auto');
    inp.value = ct[f[0]] || '';
    inputs[f[0]] = inp;
    lab.appendChild(inp);
    grid.appendChild(lab);
  });
  var idLab = make('label', '', t('contractId'));
  idLab.appendChild(make('span', 'mono', ct.ContractID));
  grid.appendChild(idLab);
  c.appendChild(grid);

  var save = btn(t('save'), 'primary', function () {
    var payload = { ContractID: ct.ContractID };
    Object.keys(inputs).forEach(function (k) { payload[k] = inputs[k].value.trim(); });
    save.disabled = true;
    save.textContent = t('saving');
    api('contract.update', payload).then(function (r) {
      save.disabled = false;
      save.textContent = t('save');
      if (r && r.ok) {
        CONTRACTS = null;
        ct = r.data.contract;
        setMsg(msg, t('contractUpdated'), true);
      } else {
        setMsg(msg, errorText(r && r.code) + ' ' + ((r && r.message) || ''));
      }
    });
  });
  var saveRow = make('div', 'row');
  saveRow.appendChild(save);
  c.appendChild(saveRow);

  var devHost = make('div');
  c.appendChild(devHost);
  host.appendChild(c);

  api('device.list', {}).then(function (res) {
    var list = (res && res.ok && res.data.devices) || [];
    var mine = list.filter(function (d) { return String(d.ContractID || '') === String(ct.ContractID); });
    devHost.appendChild(make('p', 'sub', t('devicesOn') + ': ' + mine.length));
    if (!mine.length) return;
    devHost.appendChild(table([t('serial'), t('colType'), t('model'), t('company'), t('status'), t('project')],
      mine.map(function (d) {
        var tr = make('tr', 'rowlink');
        tr.addEventListener('click', function () { openDevice(d.SerialNumber); });
        tr.appendChild(textCell(d.SerialNumber, true));
        tr.appendChild(chipCell(typeChip(d.DeviceType)));
        tr.appendChild(textCell(d.Model));
        tr.appendChild(textCell(companyLabel(d)));
        tr.appendChild(chipCell(statusChip(d)));
        tr.appendChild(textCell(d.ProjectName, true));
        return tr;
      })));
  });
}

/* -------------------------------- contracts -------------------------------- */
/* Contracts are keyed by ContractID (CON-0001), which is assigned once and never edited:
   Devices.ContractID points at it. The contract number is a human label and stays editable,
   so the names can be corrected without touching a single device row. */
function renderContracts() {
  var host = el('viewHost');
  clear(host);
  var c = card(t('navContracts'));
  var msg = make('div', 'msg hidden');
  c.appendChild(msg);
  var body = make('div');
  c.appendChild(body);

  var form = make('div', 'inline-form');
  var numInput = make('input', ''); numInput.type = 'text'; numInput.setAttribute('dir', 'auto');
  var vendorInput = make('input', ''); vendorInput.type = 'text'; vendorInput.setAttribute('dir', 'auto');
  var startInput = make('input', ''); startInput.type = 'date';
  var endInput = make('input', ''); endInput.type = 'date';
  form.appendChild(labeled('contractNumber', numInput));
  form.appendChild(labeled('vendor', vendorInput));
  form.appendChild(labeled('startDate', startInput));
  form.appendChild(labeled('endDate', endInput));
  form.appendChild(btn(t('createContract'), 'primary', function () {
    var payload = { ContractNumber: numInput.value.trim() };
    if (vendorInput.value.trim()) payload.Vendor = vendorInput.value.trim();
    if (startInput.value) payload.StartDate = startInput.value;
    if (endInput.value) payload.EndDate = endInput.value;
    api('contract.create', payload).then(function (r) {
      if (r && r.ok) {
        CONTRACTS = null;
        setMsg(msg, t('contractCreated'), true);
        numInput.value = ''; vendorInput.value = ''; startInput.value = ''; endInput.value = '';
        load();
      } else {
        setMsg(msg, errorText(r && r.code) + ' ' + ((r && r.message) || ''));
      }
    });
  }));
  decorateDates(form);
  c.appendChild(form);
  host.appendChild(c);

  function load() {
    api('contract.list', {}).then(function (res) {
      clear(body);
      if (!res || !res.ok) { setMsg(msg, errorText(res && res.code)); return; }
      var list = (res.data && res.data.contracts) || [];
      if (!list.length) { body.appendChild(emptyState('noContracts')); return; }
      var bar = listBar({ host: body, placeholder: t('searchPlaceholder'), filters: [] });
      body.appendChild(bar.bar);
      var rows = list.map(function (ct) {
        var tr = markRow(make('tr'), { search: [ct.ContractNumber, ct.Vendor, ct.ContractID].join(' '), status: '' });
        tr.appendChild(textCell(ct.ContractNumber, true));
        tr.appendChild(textCell(ct.ContractID, true));
        tr.appendChild(textCell(ct.Vendor));
        tr.appendChild(textCell(ct.StartDate, true));
        tr.appendChild(textCell(ct.EndDate, true));
        tr.appendChild(textCell(ct.RenewalDate, true));
        tr.appendChild(textCell(String(ct.DeviceCount || 0)));
        tr.appendChild(textCell(ct.Notes));
        var act = make('td');
        act.appendChild(btn(t('detailsBtn'), 'ghost sm', function () { openContract(ct); }));
        tr.appendChild(act);
        return tr;
      });
      body.appendChild(table([t('contractNumber'), t('contractId'), t('vendor'), t('startDate'),
        t('endDate'), t('renewalDate'), t('devicesOn'), t('notes'), t('actions')], rows));
      bar.apply();
      listActions(body, t('navContracts'), 'contracts');
      body.appendChild(make('p', 'sub', t('contractIdLocked')));
    });
  }
  load();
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
  /* A project can be created with no lead: the empty choice is first and selected,
     and the create call then sends no LeadEmail at all. */
  var noLeadOpt = make('option', '', t('noLead'));
  noLeadOpt.value = '';
  noLeadOpt.selected = true;
  leadSelect.appendChild(noLeadOpt);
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
      var list = res.data.projects || [];
      if (!list.length) { body.appendChild(emptyState('stateNone')); return; }
      var bar = listBar({
        host: body,
        placeholder: t('searchPlaceholder'),
        filters: [{
          key: 'status', label: t('status'),
          options: [{ value: 'Open', label: t('projectOpen') }, { value: 'Closed', label: t('projectClosed') }]
        }]
      });
      body.appendChild(bar.bar);
      var rows = list.map(function (p) {
        var isStore = String(p.IsStore).toUpperCase() === 'TRUE';
        var leadCell = make('td');
        var actCell = make('td');
        if (!isStore) {
          var sel = make('select', '');
          var none = make('option', '', t('noLead'));
          none.value = '';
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
          leadCell.appendChild(sel);
          actCell.appendChild(btn(p.Status === 'Open' ? t('close') : t('reopen'), 'ghost sm', function () {
            api(p.Status === 'Open' ? 'project.close' : 'project.reopen', { ProjectName: p.ProjectName }).then(function (r) {
              if (r && r.ok) { setMsg(msg, t('done'), true); load(); }
              else { setMsg(msg, errorText(r && r.code) + ' ' + ((r && r.message) || '')); }
            });
          }));
        } else {
          leadCell.textContent = '—';
          actCell.textContent = '—';
        }
        var tr = markRow(make('tr'), {
          search: [p.ProjectName, p.LeadEmail].join(' '),
          status: p.Status || ''
        });
        tr.appendChild(textCell(p.ProjectName, true));
        tr.appendChild(textCell(isStore ? 'STORE' : t(p.Status === 'Open' ? 'projectOpen' : 'projectClosed')));
        tr.appendChild(leadCell);
        tr.appendChild(textCell(p.OpenedAt, true));
        tr.appendChild(textCell(p.ClosedAt, true));
        tr.appendChild(actCell);
        return tr;
      });
      body.appendChild(table([t('project'), t('status'), t('lead'), t('openedAt'), t('closedAt'), t('actions')], rows));
      bar.apply();
      listActions(body, t('navProjects'), 'projects');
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
      if (!list.length) { body.appendChild(emptyState('noTransfers')); return; }
      var bar = listBar({
        host: body,
        placeholder: t('searchPlaceholder'),
        filters: [{
          key: 'state', label: t('state'),
          options: ['PendingAdmin', 'Approved', 'Completed', 'RejectedByAdmin', 'RejectedByReceiver', 'Cancelled', 'Expired']
            .map(function (s) { return { value: s, label: transferStateLabel(s) }; })
        }]
      });
      body.appendChild(bar.bar);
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
        var tr = markRow(make('tr'), {
          search: [r.RequestID, labels[r.SerialNumber], r.SerialNumber, r.FromProjectName, r.ToProjectName, r.RequestedBy, r.Reason].join(' '),
          state: r.State || ''
        });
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
      bar.apply();
      listActions(body, t('navTransfers'), 'transfers');
      });
    });
  }
  load();
}

function renderMovement() {
  var host = el('viewHost');
  clear(host);
  var c = card('');
  var msg = make('div', 'msg hidden');
  c.appendChild(msg);
  var body = make('div');
  c.appendChild(body);
  c.insertBefore(cardHead(t('navMovement'), function () { return body; }, 'movements'), c.firstChild);
  host.appendChild(c);
  api('movement.list', {}).then(function (res) {
    clear(body);
    if (!res || !res.ok) { setMsg(msg, errorText(res && res.code)); return; }
    var list = res.data.movements || [];
    if (!list.length) { body.appendChild(emptyState('noLogs')); return; }
    var bar = listBar({ host: body, placeholder: t('searchPlaceholder'), filters: [] });
    body.appendChild(bar.bar);
    deviceLabelMap().then(function (labels) {
      var mvTbl = table([t('movementType'), t('device'), t('from'), t('to'), t('movedAt'), t('by'), t('notes')],
        list.map(function (m) {
          var tr = markRow(make('tr'), {
            search: [moveTypeLabel(m.MovementType), labels[m.SerialNumber], m.SerialNumber, m.FromProjectName, m.ToProjectName, m.MovedAt, m.ConfirmedBy, m.Notes].join(' '),
            type: m.MovementType || ''
          });
          tr.appendChild(chipCell(moveTypeChip(m.MovementType)));
          tr.appendChild(textCell(labels[m.SerialNumber] || m.SerialNumber, true));
          tr.appendChild(textCell(m.FromProjectName, true));
          tr.appendChild(textCell(m.ToProjectName, true));
          tr.appendChild(textCell(m.MovedAt, true));
          tr.appendChild(textCell(m.ConfirmedBy));
          tr.appendChild(textCell(m.Notes));
          return tr;
        }));
      body.appendChild(tblScroll(mvTbl));
      bar.apply();
      addColumnFilters(mvTbl, ['select', 'text', 'select', 'select', 'text', 'select', 'text'], bar);
    });
  });
}

function renderAudit() {
  var host = el('viewHost');
  clear(host);
  var c = card('');
  var msg = make('div', 'msg hidden');
  c.appendChild(msg);
  var body = make('div');
  c.appendChild(body);
  c.insertBefore(cardHead(t('navAudit'), function () { return body; }, 'audit'), c.firstChild);
  host.appendChild(c);
  api('audit.list', {}).then(function (res) {
    clear(body);
    if (!res || !res.ok) { setMsg(msg, errorText(res && res.code)); return; }
    var list = res.data.logs || [];
    if (!list.length) { body.appendChild(emptyState('noLogs')); return; }
    list.sort(function (a, b) { return a.At < b.At ? 1 : -1; });
    var bar = listBar({ host: body, placeholder: t('searchPlaceholder'), filters: [] });
    body.appendChild(bar.bar);
    var auTbl = table([t('logId'), t('at'), t('email'), t('actorType'), t('action'), t('entityType'), t('entityId'), t('detailsLabel')],
      list.slice(0, 200).map(function (l) {
        var tr = markRow(make('tr'), {
          search: [l.LogID, l.Email, l.Action, l.EntityType, l.EntityID, l.Details, l.At].join(' '),
          action: l.Action || ''
        });
        tr.appendChild(textCell(l.LogID, true));
        tr.appendChild(textCell(l.At, true));
        tr.appendChild(textCell(l.Email));
        tr.appendChild(chipCell(actorChip(l.ActorType)));
        tr.appendChild(textCell(l.Action));
        tr.appendChild(textCell(l.EntityType));
        /* These two can hold long JSON blobs on some rows; clipped with the full value on hover,
           so one row cannot stretch the table past the card. */
        tr.appendChild(clipCell(l.EntityID, true));
        tr.appendChild(clipCell(l.Details));
        return tr;
      }));
    body.appendChild(tblScroll(auTbl));
    bar.apply();
    addColumnFilters(auTbl, ['text', 'text', 'select', 'select', 'select', 'select', null, null], bar);
    /* المعرّف and تفاصيل hold long JSON blobs and forced a sideways scroll, so they are hidden
       on screen only: the cells stay in the table and both exports still include them. */
    hideColumns(auTbl, [6, 7]);
  });
}

function renderUpcoming() {
  var host = el('viewHost');
  clear(host);
  var c = card('');
  var msg = make('div', 'msg hidden');
  c.appendChild(msg);
  var body = make('div');
  c.appendChild(body);
  c.insertBefore(cardHead(t('upcomingTitle'), function () { return body; }, 'upcoming'), c.firstChild);
  host.appendChild(c);
  api('reports.upcoming', {}).then(function (res) {
    clear(body);
    if (!res || !res.ok) { setMsg(msg, errorText(res && res.code)); return; }
    var list = res.data.devices || [];
    if (!list.length) { body.appendChild(emptyState('stateOk')); return; }
    var bar = listBar({ host: body, placeholder: t('searchPlaceholder'), filters: [] });
    body.appendChild(bar.bar);
    var upTbl = table([t('serial'), t('company'), t('custodian'), t('model'), t('nextCal'), t('status')],
      list.map(function (d) {
        var td = make('td');
        td.appendChild(make('span', calClass(d), calLabel(d)));
        var tr = markRow(make('tr'), {
          search: rowSearch(d),
          cal: d.calibrationState || '', company: d.Company || ''
        });
        tr.appendChild(textCell(d.SerialNumber, true));
        tr.appendChild(textCell(companyLabel(d)));
        tr.appendChild(textCell(d.CustodianName || t('custodianNone')));
        tr.appendChild(textCell((d.Manufacturer ? d.Manufacturer + ' ' : '') + (d.Model || '')));
        tr.appendChild(textCell(d.NextCalibrationDate, true));
        tr.appendChild(td);
        return tr;
      }));
    body.appendChild(tblScroll(upTbl));
    bar.apply();
    addColumnFilters(upTbl, ['text', 'select', 'text', 'text', 'text', 'select'], bar);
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
