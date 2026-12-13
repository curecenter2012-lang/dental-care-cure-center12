const STORAGE_KEY = 'dental_care_cure_center_v1';
const MONTHS = [
  { idx: 0, bn: 'জানুয়ারি', en: 'January' },
  { idx: 1, bn: 'ফেব্রুয়ারি', en: 'February' },
  { idx: 2, bn: 'মার্চ', en: 'March' },
  { idx: 3, bn: 'এপ্রিল', en: 'April' },
  { idx: 4, bn: 'মে', en: 'May' },
  { idx: 5, bn: 'জুন', en: 'June' },
  { idx: 6, bn: 'জুলাই', en: 'July' },
  { idx: 7, bn: 'আগস্ট', en: 'August' },
  { idx: 8, bn: 'সেপ্টেম্বর', en: 'September' },
  { idx: 9, bn: 'অক্টোবর', en: 'October' },
  { idx: 10, bn: 'নভেম্বর', en: 'November' },
  { idx: 11, bn: 'ডিসেম্বর', en: 'December' }
];

const DEFAULT_CC = [
  'দাঁতে ব্যথা / Toothache',
  'ঠান্ডা বা গরমে শিরশির / Sensitivity (Hot/Cold)',
  'মাড়ি দিয়ে রক্ত পড়া / Bleeding Gums',
  'মাড়ি ফোলা বা পুঁজ / Gum Swelling or Pus',
  'দাঁতে গর্ত বা কালো দাগ / Dental Caries or Cavity',
  'দাঁত ভেঙে যাওয়া বা ক্ষয় / Fractured or Worn Tooth',
  'আক্কেল দাঁতে ব্যথা / Impacted Wisdom Tooth Pain',
  'মুখের দুর্গন্ধ / Halitosis (Bad Breath)',
  'দাঁত নড়বড়ে হওয়া / Tooth Mobility',
  'দাঁতের রঙ পরিবর্তন বা দাগ / Tooth Discoloration or Stains',
  'কৃত্রিম দাঁত বা ক্যাপ প্রয়োজন / Crown, Bridge or Denture Need',
  'দাঁত স্কেলিং ও পরিষ্কার প্রয়োজন / Scaling & Polishing Need'
];

const DEFAULT_OE = [
  'গভীর ডেন্টাল ক্যারিজ / Deep Dental Caries',
  'পাল্প এক্সপোজার বা টেন্ডার অন পারকাশন / Pulp Exposure or Tenderness on Percussion',
  'জিনজিভাইটিস বা ক্যালকুলাস / Gingivitis & Calculus',
  'পেরিওডোনটাইটিস ও পকেট / Periodontitis & Periodontal Pocket',
  'অ্যাবসেস বা সাইনাস ট্র্যাক্ট / Periapical Abscess or Sinus Tract',
  'এনামেল/ডেন্টিন ফ্র্যাকচার / Enamel or Dentin Fracture',
  'ইমপ্যাক্টেড থার্ড মোলার / Impacted Third Molar',
  'অ্যাট্রিেশন বা অ্যাব্রেশন / Attrition or Abrasion',
  'মিসিং টুথ / Missing Tooth',
  'ওরাল মিউকোসা স্বাভাবিক / Oral Mucosa Normal'
];

const DEFAULT_PROCEDURES = [
  { id: 'P1', code: 'CONS', name: 'পরামর্শ / Consultation', fee: 500 },
  { id: 'P2', code: 'SCALE', name: 'স্কেলিং ও পলিশিং / Scaling & Polishing', fee: 1500 },
  { id: 'P3', code: 'FILL-GIC', name: 'ফিলিং (GIC) / Filling (GIC)', fee: 1200 },
  { id: 'P4', code: 'FILL-COMP', name: 'কম্পোজিট ফিলিং / Composite Filling', fee: 2000 },
  { id: 'P5', code: 'RCT-ANT', name: 'রুট ক্যানেল (সামনের দাঁত) / RCT (Anterior)', fee: 5000 },
  { id: 'P6', code: 'RCT-POST', name: 'রুট ক্যানেল (পিছনের দাঁত) / RCT (Posterior)', fee: 7000 },
  { id: 'P7', code: 'CROWN-PFM', name: 'ক্রাউন (PFM) / Crown (PFM)', fee: 8000 },
  { id: 'P8', code: 'CROWN-ZIR', name: 'জিরকোনিয়া ক্রাউন / Crown (Zirconia)', fee: 12000 },
  { id: 'P9', code: 'EXT-SIMPLE', name: 'দাঁত তোলা / Simple Extraction', fee: 1500 },
  { id: 'P10', code: 'XRAY-IOPA', name: 'ডেন্টাল এক্স-রে (IOPA / RVG) / X-Ray', fee: 300 }
];

const DEFAULT_MEDICINES = [
  { id: 'M1', name: 'Amoxicillin 500mg Cap', dose: '১+০+১ — খাবারের পর (৫-৭ দিন)' },
  { id: 'M2', name: 'Metronidazole 400mg Tab', dose: '১+১+১ — খাবারের পর (৫-৭ দিন)' },
  { id: 'M3', name: 'Ketorolac Tromethamine 10mg Tab', dose: '১+০+১ — ভরা পেটে (ব্যথা থাকলে)' },
  { id: 'M4', name: 'Paracetamol 500mg Tab', dose: '১+১+১ — প্রয়োজন অনুযায়ী' },
  { id: 'M5', name: 'Omeprazole 20mg Cap', dose: '১+০+০ — খাবারের ৩০ মিনিট আগে' },
  { id: 'M6', name: 'Chlorhexidine Mouthwash 0.2%', dose: 'কুলি করে ফেলে দিন — দিনে ২ বার' },
  { id: 'M7', name: 'Potassium Nitrate Desensitizing Paste', dose: 'ব্রাশ করুন — দিনে ২ বার' }
];

function getDefaultState() {
  const today = new Date().toISOString().slice(0, 10);
  return {
    activeTab: 'dashboard',
    dashboardDetailType: 'total_patients',
    selectedMonth: new Date().getMonth(),
    selectedYear: new Date().getFullYear(),
    editingRecordId: null,
    auth: {
      identifier: '',
      password: '',
      isAuthenticated: false
    },
    syncUrl: '',
    lastSyncAt: '',
    ccOptions: [...DEFAULT_CC],
    oeOptions: [...DEFAULT_OE],
    procedures: [...DEFAULT_PROCEDURES],
    medicines: [...DEFAULT_MEDICINES],
    patients: [
      {
        id: 'P-00001',
        name: 'মোঃ সাহাব উদ্দিন (ডেমো)',
        phone: '01918577978',
        age: '38',
        gender: 'Male / পুরুষ',
        bloodGroup: 'B+',
        address: 'শিরোমনি বাজার, খুলনা',
        allergies: '',
        systemic: '',
        createdAt: today
      }
    ],
    appointments: [
      {
        id: 'A-1001',
        patientId: 'P-00001',
        patientName: 'মোঃ সাহাব উদ্দিন (ডেমো)',
        phone: '01918577978',
        date: today,
        complaint: 'দাঁতে ব্যথা / Toothache',
        procedureFee: 500,
        paid: 500,
        status: 'Completed'
      }
    ],
    dentalCharts: {},
    records: [
      {
        id: 'RX-1001',
        patientId: 'P-00001',
        patientName: 'মোঃ সাহাব উদ্দিন (ডেমো)',
        phone: '01918577978',
        date: today,
        complaints: ['দাঁতে ব্যথা / Toothache'],
        examinations: ['গভীর ডেন্টাল ক্যারিজ / Deep Dental Caries'],
        medicines: [
          { name: 'Ketorolac Tromethamine 10mg Tab', dose: '১+০+১ — ভরা পেটে (ব্যথা থাকলে)' },
          { name: 'Omeprazole 20mg Cap', dose: '১+০+০ — খাবারের ৩০ মিনিট আগে' }
        ],
        advice: '১. গরম ও শক্ত খাবার এড়িয়ে চলুন।\n২. আক্রান্ত পাশে চাবাবেন না।\n৩. নির্ধারিত দিনে ফলোআপ করুন।',
        totalBill: 500,
        paidAmount: 500,
        pendingPlan: false
      }
    ]
  };
}

let state = loadState();
let draftRx = { complaints: [], examinations: [], medicines: [], advice: '' };

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw);
    return {
      ...getDefaultState(),
      ...parsed,
      auth: { ...getDefaultState().auth, ...(parsed.auth || {}) }
    };
  } catch (e) {
    return getDefaultState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  updateHeaderAndSyncUI();
}

function updateHeaderAndSyncUI() {
  const badge = document.getElementById('topSyncBadge');
  const sideText = document.getElementById('sidebarSyncText');
  const sideUser = document.getElementById('sidebarUserText');
  const topSub = document.getElementById('topbarAccountSub');

  if (state.auth && state.auth.identifier) {
    sideUser.textContent = `লগইন: ${state.auth.identifier}`;
    topSub.textContent = `Account: ${state.auth.identifier}`;
  } else {
    sideUser.textContent = 'অ্যাকাউন্ট: সেট করা হয়নি';
    topSub.textContent = 'Primary Dental Care';
  }

  if (state.syncUrl) {
    badge.textContent = state.lastSyncAt ? `Synced: ${state.lastSyncAt}` : 'Cloud URL Ready';
    sideText.textContent = state.lastSyncAt ? `সর্বশেষ সিঙ্ক: ${state.lastSyncAt}` : 'ক্লাউড URL সেট করা আছে';
  } else {
    badge.textContent = 'Offline Local Mode';
    sideText.textContent = 'সিঙ্ক: লোকাল অফলাইন মোড';
  }
}

function syncLoginScreen() {
  const screen = document.getElementById('loginScreen');
  const hint = document.getElementById('loginModeHint');
  const err = document.getElementById('loginError');
  err.textContent = '';

  if (!state.auth || !state.auth.identifier || !state.auth.password) {
    hint.textContent = 'প্রথমবার লগইন: আপনার ইমেইল বা ফোন নম্বর ও পাসওয়ার্ড সেট করুন';
    screen.classList.add('show');
  } else if (!state.auth.isAuthenticated) {
    hint.textContent = 'আপনার সেভ করা ইমেইল বা ফোন নম্বর ও পাসওয়ার্ড দিয়ে লগইন করুন';
    screen.classList.add('show');
  } else {
    screen.classList.remove('show');
  }
}

function handleLoginSubmit() {
  const idVal = document.getElementById('loginIdentifier').value.trim();
  const pwVal = document.getElementById('loginPassword').value;
  const err = document.getElementById('loginError');

  if (!idVal || !pwVal) {
    err.textContent = 'ইমেইল বা ফোন নম্বর এবং পাসওয়ার্ড উভয়ই দিন।';
    return;
  }

  if (!state.auth.identifier || !state.auth.password) {
    state.auth = { identifier: idVal, password: pwVal, isAuthenticated: true };
    saveState();
    document.getElementById('loginPassword').value = '';
    syncLoginScreen();
    render();
    return;
  }

  if (idVal.toLowerCase() === state.auth.identifier.trim().toLowerCase() && pwVal === state.auth.password) {
    state.auth.isAuthenticated = true;
    saveState();
    document.getElementById('loginPassword').value = '';
    syncLoginScreen();
    render();
  } else {
    err.textContent = 'ইমেইল/ফোন নম্বর অথবা পাসওয়ার্ড সঠিক নয়।';
  }
}

function logoutApp() {
  if (!state.auth || !state.auth.identifier || !state.auth.password) {
    alert('আগে লগইন আইডি ও পাসওয়ার্ড সেট করে লগইন করুন।');
    syncLoginScreen();
    return;
  }
  state.auth.isAuthenticated = false;
  saveState();
  syncLoginScreen();
}

function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const mainWrap = document.getElementById('mainWrap');
  if (window.innerWidth <= 900) {
    sidebar.classList.toggle('open');
  } else {
    sidebar.classList.toggle('closed');
    mainWrap.classList.toggle('expanded');
  }
}

function switchTab(tab) {
  state.activeTab = tab;
  saveState();
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tab);
  });
  if (window.innerWidth <= 900) {
    document.getElementById('sidebar').classList.remove('open');
  }
  render();
}

function formatMoney(num) {
  const n = Number(num || 0);
  return '৳' + n.toLocaleString('en-BD');
}

function getMonthFromDateStr(dateStr) {
  if (!dateStr) return new Date().getMonth();
  const parts = dateStr.split('-');
  if (parts.length >= 2) return Math.max(0, Math.min(11, parseInt(parts[1], 10) - 1));
  return new Date().getMonth();
}

function getYearFromDateStr(dateStr) {
  if (!dateStr) return new Date().getFullYear();
  const parts = dateStr.split('-');
  return parts.length >= 1 ? parseInt(parts[0], 10) : new Date().getFullYear();
}

function getMonthlySummary(year, monthIdx) {
  const patientsInMonth = state.patients.filter(p =>
    getYearFromDateStr(p.createdAt) === year && getMonthFromDateStr(p.createdAt) === monthIdx
  );
  const apptsInMonth = state.appointments.filter(a =>
    getYearFromDateStr(a.date) === year && getMonthFromDateStr(a.date) === monthIdx
  );
  const recsInMonth = state.records.filter(r =>
    getYearFromDateStr(r.date) === year && getMonthFromDateStr(r.date) === monthIdx
  );

  let totalBill = 0;
  let totalPaid = 0;
  let totalDue = 0;

  recsInMonth.forEach(r => {
    const bill = Number(r.totalBill || 0);
    const paid = Number(r.paidAmount || 0);
    totalBill += bill;
    totalPaid += paid;
    totalDue += Math.max(0, bill - paid);
  });

  apptsInMonth.forEach(a => {
    const hasRec = recsInMonth.some(r => r.date === a.date && r.patientId === a.patientId);
    if (!hasRec) {
      const bill = Number(a.procedureFee || 0);
      const paid = Number(a.paid || 0);
      totalBill += bill;
      totalPaid += paid;
      totalDue += Math.max(0, bill - paid);
    }
  });

  const uniquePatientIds = new Set([
    ...patientsInMonth.map(p => p.id),
    ...apptsInMonth.map(a => a.patientId),
    ...recsInMonth.map(r => r.patientId)
  ]);

  return {
    patientCount: uniquePatientIds.size,
    apptCount: apptsInMonth.length,
    totalBill,
    totalPaid,
    totalDue,
    appointments: apptsInMonth,
    records: recsInMonth
  };
}

function renderDashboard() {
  const today = new Date().toISOString().slice(0, 10);
  const nowYear = new Date().getFullYear();
  const nowMonth = new Date().getMonth();
  const curMonthStats = getMonthlySummary(nowYear, nowMonth);

  const todayAppts = state.appointments.filter(a => a.date === today);
  const todayRecs = state.records.filter(r => r.date === today);
  const todayRevenue =
    todayRecs.reduce((s, r) => s + Number(r.paidAmount || 0), 0) +
    todayAppts
      .filter(a => !todayRecs.some(r => r.date === a.date && r.patientId === a.patientId))
      .reduce((s, a) => s + Number(a.paid || 0), 0);

  const pendingCount = state.records.filter(r => r.pendingPlan || (Number(r.totalBill || 0) > Number(r.paidAmount || 0))).length;
  const totalDue = state.records.reduce((s, r) => s + Math.max(0, Number(r.totalBill || 0) - Number(r.paidAmount || 0)), 0);

  const cards = [
    { key: 'total_patients', label: 'মোট রোগী / Total Patients', value: `${state.patients.length} জন`, hint: `এই মাসে: ${curMonthStats.patientCount} জন • ক্লিক করে তালিকা দেখুন` },
    { key: 'today_appts', label: 'আজকের অ্যাপয়েন্টমেন্ট / Today\'s Appointments', value: `${todayAppts.length} টি`, hint: `এই মাসে: ${curMonthStats.apptCount} টি • ক্লিক করে দেখুন` },
    { key: 'today_revenue', label: 'আজকের আয় / Revenue Today', value: formatMoney(todayRevenue), hint: `${todayRecs.length + todayAppts.length} টি এন্ট্রি • ক্লিক করে দেখুন` },
    { key: 'month_revenue', label: `এই মাসের আয় (${MONTHS[nowMonth].bn}) / Revenue This Month`, value: formatMoney(curMonthStats.totalPaid), hint: `${MONTHS[nowMonth].bn} ${nowYear} • ক্লিক করে মাসভিত্তিক হিসাব দেখুন` },
    { key: 'pending_tx', label: 'চলমান চিকিৎসা / Pending Treatments', value: `${pendingCount} টি`, hint: 'বাকি বা চলমান কেস • ক্লিক করে দেখুন' },
    { key: 'outstanding_dues', label: 'বকেয়া টাকা / Outstanding Dues', value: formatMoney(totalDue), hint: 'বকেয়া রোগীর তালিকা • ক্লিক করে দেখুন' }
  ];

  let detailHtml = '';
  if (state.dashboardDetailType === 'total_patients') {
    detailHtml = `<h3>রোগীর তালিকা ও মাসভিত্তিক হিসাব (${MONTHS[nowMonth].bn} ${nowYear}: ${curMonthStats.patientCount} জন)</h3><div class="table-wrap" style="margin-top:10px;"><table><thead><tr><th>ID</th><th>নাম</th><th>ফোন</th><th>বয়স ও লিঙ্গ</th><th>ঠিকানা</th></tr></thead><tbody>${state.patients.map(p => `<tr><td><strong>${p.id}</strong></td><td>${p.name}</td><td>${p.phone || '-'}</td><td>${p.age || '-'} • ${p.gender || '-'}</td><td>${p.address || '-'}</td></tr>`).join('')}</tbody></table></div>`;
  } else if (state.dashboardDetailType === 'today_appts') {
    detailHtml = `<h3>আজকের অ্যাপয়েন্টমেন্ট (${today})</h3><div class="table-wrap" style="margin-top:10px;"><table><thead><tr><th>ID</th><th>রোগী</th><th>সমস্যা</th><th>ফি</th><th>জমা</th></tr></thead><tbody>${todayAppts.map(a => `<tr><td>${a.id}</td><td>${a.patientName}</td><td>${a.complaint || '-'}</td><td>${formatMoney(a.procedureFee)}</td><td>${formatMoney(a.paid)}</td></tr>`).join('') || '<tr><td colspan="5">আজ কোনো অ্যাপয়েন্টমেন্ট নেই</td></tr>'}</tbody></table></div>`;
  } else if (state.dashboardDetailType === 'today_revenue') {
    detailHtml = `<h3>আজকের আয় (${today}) — মোট জমা: ${formatMoney(todayRevenue)}</h3><div class="table-wrap" style="margin-top:10px;"><table><thead><tr><th>ID</th><th>রোগী</th><th>মোট বিল</th><th>জমা</th><th>বকেয়া</th></tr></thead><tbody>${todayRecs.map(r => { const bill = Number(r.totalBill || 0); const paid = Number(r.paidAmount || 0); return `<tr><td>${r.id}</td><td>${r.patientName}</td><td>${formatMoney(bill)}</td><td>${formatMoney(paid)}</td><td>${formatMoney(Math.max(0, bill - paid))}</td></tr>`; }).join('') || '<tr><td colspan="5">আজ কোনো বিল রেকর্ড নেই</td></tr>'}</tbody></table></div>`;
  } else if (state.dashboardDetailType === 'month_revenue') {
    detailHtml = `<h3>মাসভিত্তিক আয় (${nowYear}) — ${MONTHS[nowMonth].bn} মোট জমা: ${formatMoney(curMonthStats.totalPaid)}</h3><div class="grid-4" style="margin-top:12px;">${MONTHS.map(m => { const ms = getMonthlySummary(nowYear, m.idx); return `<div class="month-card ${m.idx === nowMonth ? 'selected' : ''}" onclick="state.selectedMonth=${m.idx};switchTab('appointments');"><div class="month-name">${m.bn} (${m.en})</div><div class="month-meta">রোগী: ${ms.patientCount} জন • ভিজিট: ${ms.apptCount} টি</div><div class="month-amount">আয়: ${formatMoney(ms.totalPaid)}</div></div>`; }).join('')}</div>`;
  } else if (state.dashboardDetailType === 'pending_tx') {
    const pendingList = state.records.filter(r => r.pendingPlan || (Number(r.totalBill || 0) > Number(r.paidAmount || 0)));
    detailHtml = `<h3>চলমান বা বাকি চিকিৎসা</h3><div class="table-wrap" style="margin-top:10px;"><table><thead><tr><th>ID</th><th>তারিখ</th><th>রোগী</th><th>সমস্যা</th><th>বিল</th><th>জমা</th><th>বকেয়া</th></tr></thead><tbody>${pendingList.map(r => { const bill = Number(r.totalBill || 0); const paid = Number(r.paidAmount || 0); return `<tr><td>${r.id}</td><td>${r.date}</td><td>${r.patientName}</td><td>${(r.complaints || []).join(', ') || '-'}</td><td>${formatMoney(bill)}</td><td>${formatMoney(paid)}</td><td>${formatMoney(Math.max(0, bill - paid))}</td></tr>`; }).join('') || '<tr><td colspan="7">কোনো চলমান চিকিৎসা নেই</td></tr>'}</tbody></table></div>`;
  } else {
    const dueList = state.records.filter(r => Number(r.totalBill || 0) > Number(r.paidAmount || 0));
    detailHtml = `<h3>বকেয়া টাকার তালিকা (${formatMoney(totalDue)})</h3><div class="table-wrap" style="margin-top:10px;"><table><thead><tr><th>ID</th><th>তারিখ</th><th>রোগী</th><th>ফোন</th><th>বিল</th><th>জমা</th><th>বকেয়া</th></tr></thead><tbody>${dueList.map(r => { const bill = Number(r.totalBill || 0); const paid = Number(r.paidAmount || 0); return `<tr><td>${r.id}</td><td>${r.date}</td><td>${r.patientName}</td><td>${r.phone || '-'}</td><td>${formatMoney(bill)}</td><td>${formatMoney(paid)}</td><td><strong>${formatMoney(bill - paid)}</strong></td></tr>`; }).join('') || '<tr><td colspan="7">কোনো বকেয়া নেই</td></tr>'}</tbody></table></div>`;
  }

  return `
    <div class="section-header">
      <div><div class="section-title">ড্যাশবোর্ড / Dashboard</div><div class="section-sub">যেকোনো কার্ডে ক্লিক করলে নিচে বিস্তারিত তথ্য ও মাসভিত্তিক হিসাব আসবে</div></div>
      <button class="btn btn-primary" onclick="switchTab('rx')">+ নতুন প্রেসক্রিপশন ও বিল / New Rx</button>
    </div>
    <div class="grid-3">${cards.map(c => `<div class="card stat-card ${state.dashboardDetailType === c.key ? 'month-card selected' : ''}" onclick="selectDashboardDetail('${c.key}')"><div class="stat-label">${c.label}</div><div class="stat-value">${c.value}</div><div class="stat-hint">${c.hint}</div></div>`).join('')}</div>
    <div class="card" style="margin-top:18px;">${detailHtml}</div>
  `;
}

function selectDashboardDetail(key) {
  state.dashboardDetailType = key;
  saveState();
  render();
}

function renderPatients() {
  return `
    <div class="section-header"><div><div class="section-title">রোগী ব্যবস্থাপনা / Patients</div></div></div>
    <div class="grid-2">
      <div class="card">
        <h3 style="margin-bottom:12px;">নতুন রোগী যুক্ত করুন</h3>
        <div class="form-group"><label>রোগীর পূর্ণ নাম *</label><input type="text" id="ptName" placeholder="যেমন: করিম উদ্দিন" /></div>
        <div class="grid-2">
          <div class="form-group"><label>মোবাইল নম্বর *</label><input type="text" id="ptPhone" placeholder="017xxxxxxxx" /></div>
          <div class="form-group"><label>বয়স</label><input type="text" id="ptAge" placeholder="যেমন: 28" /></div>
        </div>
        <div class="grid-2">
          <div class="form-group"><label>লিঙ্গ</label><select id="ptGender"><option>Male / পুরুষ</option><option>Female / মহিলা</option><option>Child / শিশু</option></select></div>
          <div class="form-group"><label>ব্লাড গ্রুপ</label><select id="ptBlood"><option value="">নির্বাচন করুন</option><option>A+</option><option>A-</option><option>B+</option><option>B-</option><option>O+</option><option>O-</option><option>AB+</option><option>AB-</option></select></div>
        </div>
        <div class="form-group"><label>ঠিকানা</label><input type="text" id="ptAddress" placeholder="শিরোমনি বাজার, খুলনা" /></div>
        <div class="grid-2">
          <div class="form-group"><label>এলার্জি</label><input type="text" id="ptAllergy" placeholder="Penicillin..." /></div>
          <div class="form-group"><label>শারীরিক সমস্যা</label><input type="text" id="ptSystemic" placeholder="Diabetes, BP..." /></div>
        </div>
        <button class="btn btn-primary" onclick="addPatient()">💾 রোগী সংরক্ষণ করুন</button>
      </div>
      <div class="card">
        <h3 style="margin-bottom:12px;">রোগীর তালিকা (${state.patients.length})</h3>
        <div class="table-wrap"><table><thead><tr><th>ID</th><th>নাম</th><th>ফোন</th><th>বিস্তারিত</th></tr></thead><tbody>${state.patients.map(p => `<tr><td><strong>${p.id}</strong></td><td>${p.name}</td><td>${p.phone || '-'}</td><td>${p.age || '-'}ব • ${p.bloodGroup || '-'} • ${p.address || '-'}</td></tr>`).join('')}</tbody></table></div>
      </div>
    </div>
  `;
}

function addPatient() {
  const name = document.getElementById('ptName').value.trim();
  if (!name) return alert('রোগীর নাম লিখুন।');
  const nextNum = String(state.patients.length + 1).padStart(5, '0');
  state.patients.unshift({
    id: `P-${nextNum}`,
    name,
    phone: document.getElementById('ptPhone').value.trim(),
    age: document.getElementById('ptAge').value.trim(),
    gender: document.getElementById('ptGender').value,
    bloodGroup: document.getElementById('ptBlood').value,
    address: document.getElementById('ptAddress').value.trim(),
    allergies: document.getElementById('ptAllergy').value.trim(),
    systemic: document.getElementById('ptSystemic').value.trim(),
    createdAt: new Date().toISOString().slice(0, 10)
  });
  saveState();
  render();
}

function renderAppointments() {
  const year = state.selectedYear || new Date().getFullYear();
  const monthIdx = state.selectedMonth;
  const monthInfo = MONTHS[monthIdx];
  const ms = getMonthlySummary(year, monthIdx);

  return `
    <div class="section-header">
      <div><div class="section-title">শিডিউল ও মাসভিত্তিক হিসাব / Monthly Schedule</div><div class="section-sub">যেকোনো মাসে ক্লিক করলে সেই মাসের রোগী, সমস্যা ও টাকা একনজরে আসবে</div></div>
      <div style="display:flex;gap:8px;align-items:center;"><label style="margin:0;">সাল:</label><input type="number" value="${year}" style="width:95px;" onchange="state.selectedYear=parseInt(this.value||new Date().getFullYear(),10);saveState();render();" /></div>
    </div>
    <div class="grid-4" style="margin-bottom:18px;">${MONTHS.map(m => { const info = getMonthlySummary(year, m.idx); return `<div class="month-card ${m.idx === monthIdx ? 'selected' : ''}" onclick="state.selectedMonth=${m.idx};saveState();render();"><div class="month-name">${m.bn} (${m.en})</div><div class="month-meta">রোগী: ${info.patientCount} জন • ভিজিট: ${info.apptCount} টি</div><div class="month-amount">জমা: ${formatMoney(info.totalPaid)} | বকেয়া: ${formatMoney(info.totalDue)}</div></div>`; }).join('')}</div>
    <div class="grid-2">
      <div class="card">
        <h3 style="margin-bottom:12px;">নতুন অ্যাপয়েন্টমেন্ট</h3>
        <div class="form-group"><label>রোগী নির্বাচন (ID + নাম + ফোন)</label><select id="apptPatientSelect">${state.patients.map(p => `<option value="${p.id}">${p.id} — ${p.name} (${p.phone || 'No Phone'})</option>`).join('')}</select></div>
        <div class="grid-2">
          <div class="form-group"><label>তারিখ</label><input type="date" id="apptDate" value="${year}-${String(monthIdx + 1).padStart(2, '0')}-12" /></div>
          <div class="form-group"><label>মূল সমস্যা</label><select id="apptComplaint">${state.ccOptions.map(c => `<option>${c}</option>`).join('')}</select></div>
        </div>
        <div class="grid-2">
          <div class="form-group"><label>ফি (৳)</label><input type="number" id="apptFee" value="500" /></div>
          <div class="form-group"><label>জমা (৳)</label><input type="number" id="apptPaid" value="500" /></div>
        </div>
        <button class="btn btn-primary" onclick="addAppointment()">+ অ্যাপয়েন্টমেন্ট যুক্ত করুন</button>
      </div>
      <div class="card">
        <h3>${monthInfo.bn} ${year} — একনজরে তালিকা</h3>
        <p class="section-sub" style="margin:4px 0 12px;">রোগী: <strong>${ms.patientCount} জন</strong> • বিল: <strong>${formatMoney(ms.totalBill)}</strong> • জমা: <strong>${formatMoney(ms.totalPaid)}</strong> • বকেয়া: <strong>${formatMoney(ms.totalDue)}</strong></p>
        <div class="table-wrap"><table><thead><tr><th>তারিখ</th><th>রোগী</th><th>সমস্যা</th><th>বিল/জমা/বকেয়া</th></tr></thead><tbody>${ms.appointments.map(a => { const fee = Number(a.procedureFee || 0); const paid = Number(a.paid || 0); return `<tr><td>${a.date}</td><td><strong>${a.patientName}</strong><br/><span style="font-size:11px;color:#64748b;">${a.phone || ''}</span></td><td>${a.complaint || '-'}</td><td>বিল: ${formatMoney(fee)}<br/>জমা: ${formatMoney(paid)}<br/>বকেয়া: ${formatMoney(Math.max(0, fee - paid))}</td></tr>`; }).join('') || '<tr><td colspan="4">এই মাসে কোনো রেকর্ড নেই</td></tr>'}</tbody></table></div>
      </div>
    </div>
  `;
}

function addAppointment() {
  const ptId = document.getElementById('apptPatientSelect').value;
  const pt = state.patients.find(p => p.id === ptId);
  const dateVal = document.getElementById('apptDate').value || new Date().toISOString().slice(0, 10);
  const fee = Number(document.getElementById('apptFee').value || 0);
  const paid = Number(document.getElementById('apptPaid').value || 0);
  state.appointments.unshift({
    id: 'A-' + Math.floor(1000 + Math.random() * 9000),
    patientId: pt ? pt.id : '',
    patientName: pt ? pt.name : 'Unknown',
    phone: pt ? pt.phone : '',
    date: dateVal,
    complaint: document.getElementById('apptComplaint').value,
    procedureFee: fee,
    paid,
    status: paid >= fee ? 'Paid' : 'Due'
  });
  state.selectedMonth = getMonthFromDateStr(dateVal);
  state.selectedYear = getYearFromDateStr(dateVal);
  saveState();
  render();
}

function renderDentalChart() {
  const ptId = state.patients[0]?.id || 'P-00001';
  const activePtSelectId = window._chartPatientId || ptId;
  const chartData = state.dentalCharts[activePtSelectId] || {};
  const teeth = ['18','17','16','15','14','13','12','11','21','22','23','24','25','26','27','28','48','47','46','45','44','43','42','41','31','32','33','34','35','36','37','38'];

  return `
    <div class="section-header"><div><div class="section-title">ডেন্টাল চার্ট / Dental Chart</div></div></div>
    <div class="card">
      <div class="grid-3">
        <div class="form-group"><label>রোগী</label><select id="chartPatientSelect" onchange="window._chartPatientId=this.value;render();">${state.patients.map(p => `<option value="${p.id}" ${p.id === activePtSelectId ? 'selected' : ''}>${p.id} — ${p.name}</option>`).join('')}</select></div>
        <div class="form-group"><label>অবস্থা</label><select id="toothConditionSelect"><option>Caries (ক্যারিজ)</option><option>RCT Needed (রুট ক্যানেল)</option><option>Crown / Cap (ক্রাউন)</option><option>Filling (ফিলিং)</option><option>Extraction (দাঁত তোলা)</option></select></div>
        <div class="form-group"><label>নোট</label><input type="text" id="toothNoteInput" placeholder="নোট লিখুন..." /></div>
      </div>
      <div class="odontogram-grid">${teeth.map(t => `<button class="tooth-btn ${chartData[t] ? 'marked' : ''}" onclick="toggleTooth('${activePtSelectId}', '${t}')"><div>#${t}</div><div style="font-size:10px;">${chartData[t] ? chartData[t].condition.split(' ')[0] : 'Normal'}</div></button>`).join('')}</div>
    </div>
  `;
}

function toggleTooth(ptId, toothNum) {
  if (!state.dentalCharts[ptId]) state.dentalCharts[ptId] = {};
  if (state.dentalCharts[ptId][toothNum]) delete state.dentalCharts[ptId][toothNum];
  else state.dentalCharts[ptId][toothNum] = { condition: document.getElementById('toothConditionSelect')?.value || 'Caries', note: document.getElementById('toothNoteInput')?.value.trim() || '' };
  saveState();
  render();
}

function renderRxAndBilling() {
  const editingRec = state.editingRecordId ? state.records.find(r => r.id === state.editingRecordId) : null;
  if (editingRec && !window._loadedEditId) {
    window._loadedEditId = editingRec.id;
    draftRx = { complaints: [...(editingRec.complaints || [])], examinations: [...(editingRec.examinations || [])], medicines: [...(editingRec.medicines || [])], advice: editingRec.advice || '' };
  }
  const defaultPt = editingRec?.patientId || state.patients[0]?.id || '';
  const defaultDate = editingRec?.date || new Date().toISOString().slice(0, 10);
  const defaultBill = editingRec ? editingRec.totalBill : 500;
  const defaultPaid = editingRec ? editingRec.paidAmount : 500;
  const defaultPending = editingRec ? Boolean(editingRec.pendingPlan) : false;

  return `
    <div class="section-header">
      <div><div class="section-title">প্রেসক্রিপশন ও বিলিং / Rx &amp; Billing</div></div>
      ${editingRec ? `<button class="btn btn-warning" onclick="cancelEditRecord()">✕ এডিট বাতিল</button>` : ''}
    </div>
    <div class="card">
      ${editingRec ? `<div class="alert-box alert-warn">এডিট মোড চালু: <strong>${editingRec.id}</strong> (${editingRec.patientName})</div>` : ''}
      <div class="grid-2">
        <div class="form-group"><label>রোগী নির্বাচন (ID + নাম + ফোন)</label><select id="rxPatientSelect">${state.patients.map(p => `<option value="${p.id}" ${p.id === defaultPt ? 'selected' : ''}>${p.id} • ${p.name} • ${p.phone || 'ফোন নেই'}</option>`).join('')}</select></div>
        <div class="form-group"><label>তারিখ</label><input type="date" id="rxDate" value="${defaultDate}" /></div>
      </div>
      <div class="grid-2">
        <div class="form-group">
          <label>মূল সমস্যা / Chief Complaint (C/C)</label>
          <div style="display:flex;gap:6px;"><select id="ccDropdown">${state.ccOptions.map(c => `<option value="${c}">${c}</option>`).join('')}</select><button class="btn btn-sm btn-primary" onclick="addSelectedToDraft('complaints', 'ccDropdown')">+ যুক্ত</button></div>
          <div style="display:flex;gap:6px;margin-top:6px;"><input type="text" id="newCcInput" placeholder="নতুন সমস্যা লিখে সেভ করুন..." /><button class="btn btn-sm" onclick="saveCustomOption('cc')">সেভ</button></div>
          <div class="tag-wrap">${draftRx.complaints.map((c, idx) => `<span class="tag">${c} <button onclick="removeDraftItem('complaints', ${idx})">×</button></span>`).join('')}</div>
        </div>
        <div class="form-group">
          <label>পরীক্ষা / On Examination (O/E)</label>
          <div style="display:flex;gap:6px;"><select id="oeDropdown">${state.oeOptions.map(o => `<option value="${o}">${o}</option>`).join('')}</select><button class="btn btn-sm btn-primary" onclick="addSelectedToDraft('examinations', 'oeDropdown')">+ যুক্ত</button></div>
          <div style="display:flex;gap:6px;margin-top:6px;"><input type="text" id="newOeInput" placeholder="নতুন পরীক্ষা লিখে সেভ করুন..." /><button class="btn btn-sm" onclick="saveCustomOption('oe')">সেভ</button></div>
          <div class="tag-wrap">${draftRx.examinations.map((o, idx) => `<span class="tag">${o} <button onclick="removeDraftItem('examinations', ${idx})">×</button></span>`).join('')}</div>
        </div>
      </div>
      <div style="margin:12px 0;"><button class="btn btn-success" onclick="generateSmartAiRx()">✨ স্মার্ট AI প্রেসক্রিপশন ও পরামর্শ তৈরি করুন</button></div>
      <div class="form-group">
        <label>ঔষধ যুক্ত করুন</label>
        <div style="display:flex;gap:8px;flex-wrap:wrap;"><select id="rxMedSelect" style="flex:1;min-width:220px;">${state.medicines.map(m => `<option value="${m.id}">${m.name} (${m.dose})</option>`).join('')}</select><button class="btn btn-primary" onclick="addMedicineToDraft()">+ ঔষধ যুক্ত</button></div>
        <div class="table-wrap" style="margin-top:8px;"><table><thead><tr><th>ঔষধ</th><th>নিয়ম</th><th>অ্যাকশন</th></tr></thead><tbody>${draftRx.medicines.map((m, idx) => `<tr><td>${m.name}</td><td>${m.dose}</td><td><button class="btn btn-sm btn-danger" onclick="removeDraftItem('medicines', ${idx})">মুছুন</button></td></tr>`).join('') || '<tr><td colspan="3">কোনো ঔষধ নেই</td></tr>'}</tbody></table></div>
      </div>
      <div class="form-group"><label>পরামর্শ / Advice</label><textarea id="rxAdviceInput" oninput="draftRx.advice=this.value">${draftRx.advice}</textarea></div>
      <div class="grid-3">
        <div class="form-group"><label>মোট বিল (৳)</label><input type="number" id="rxTotalBill" value="${defaultBill}" /></div>
        <div class="form-group"><label>জমা (৳)</label><input type="number" id="rxPaidAmount" value="${defaultPaid}" /></div>
        <div class="form-group" style="display:flex;align-items:flex-end;"><label style="display:flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="rxPendingPlan" style="width:auto;" ${defaultPending ? 'checked' : ''} />চলমান চিকিৎসা</label></div>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <button class="btn btn-primary" onclick="saveRxRecord()">${editingRec ? '💾 আপডেট সংরক্ষণ করুন' : '💾 প্রেসক্রিপশন ও বিল সেভ করুন'}</button>
        <button class="btn" onclick="window.print()">🖨️ প্রিন্ট</button>
      </div>
    </div>
    <div class="card" style="margin-top:18px;">
      <h3 style="margin-bottom:12px;">সংরক্ষিত রেকর্ড (${state.records.length})</h3>
      <div class="table-wrap"><table><thead><tr><th>ID</th><th>তারিখ</th><th>রোগী</th><th>সমস্যা/পরীক্ষা</th><th>বিল/জমা/বকেয়া</th><th>অ্যাকশন</th></tr></thead><tbody>${state.records.map(r => { const bill = Number(r.totalBill || 0); const paid = Number(r.paidAmount || 0); return `<tr><td><strong>${r.id}</strong></td><td>${r.date}</td><td>${r.patientName}<br/><span style="font-size:11px;color:#64748b;">${r.phone || ''}</span></td><td><div><strong>C/C:</strong> ${(r.complaints || []).join(', ') || '-'}</div><div><strong>O/E:</strong> ${(r.examinations || []).join(', ') || '-'}</div></td><td>বিল: ${formatMoney(bill)}<br/>জমা: ${formatMoney(paid)}<br/>বকেয়া: <strong>${formatMoney(Math.max(0, bill - paid))}</strong></td><td><button class="btn btn-sm btn-warning" onclick="startEditRecord('${r.id}')">✏️ এডিট</button></td></tr>`; }).join('')}</tbody></table></div>
    </div>
  `;
}

function addSelectedToDraft(field, selectId) {
  const val = document.getElementById(selectId).value;
  if (val && !draftRx[field].includes(val)) { draftRx[field].push(val); render(); }
}

function saveCustomOption(type) {
  if (type === 'cc') {
    const val = document.getElementById('newCcInput').value.trim();
    if (!val) return;
    if (!state.ccOptions.includes(val)) state.ccOptions.unshift(val);
    if (!draftRx.complaints.includes(val)) draftRx.complaints.push(val);
    document.getElementById('newCcInput').value = '';
  } else {
    const val = document.getElementById('newOeInput').value.trim();
    if (!val) return;
    if (!state.oeOptions.includes(val)) state.oeOptions.unshift(val);
    if (!draftRx.examinations.includes(val)) draftRx.examinations.push(val);
    document.getElementById('newOeInput').value = '';
  }
  saveState();
  render();
}

function removeDraftItem(field, index) {
  draftRx[field].splice(index, 1);
  render();
}

function addMedicineToDraft() {
  const medId = document.getElementById('rxMedSelect').value;
  const med = state.medicines.find(m => m.id === medId);
  if (med) { draftRx.medicines.push({ name: med.name, dose: med.dose }); render(); }
}

function generateSmartAiRx() {
  const combinedText = `${draftRx.complaints.join(' ')} ${draftRx.examinations.join(' ')}`.toLowerCase();
  const suggestedMeds = [];
  const adviceLines = [];
  if (combinedText.includes('ব্যথা') || combinedText.includes('pain') || combinedText.includes('caries') || combinedText.includes('ক্যারিজ')) {
    suggestedMeds.push({ name: 'Ketorolac Tromethamine 10mg Tab', dose: '১+০+১ — ভরা পেটে (সর্বোচ্চ ৫ দিন)' });
    suggestedMeds.push({ name: 'Omeprazole 20mg Cap', dose: '১+০+০ — খাবারের ৩০ মিনিট আগে' });
    adviceLines.push('১. আক্রান্ত দাঁত দিয়ে শক্ত খাবার চাবাবেন না।');
  }
  if (combinedText.includes('রক্ত') || combinedText.includes('gum') || combinedText.includes('মাড়ি') || combinedText.includes('ফোলা')) {
    suggestedMeds.push({ name: 'Amoxicillin 500mg Cap', dose: '১+০+১ — খাবারের পর (৭ দিন)' });
    suggestedMeds.push({ name: 'Chlorhexidine Mouthwash 0.2%', dose: 'কুলি করে ফেলে দিন — দিনে ২ বার' });
    adviceLines.push('২. দিনে ২ বার নরম ব্রাশে দাঁত ও মাড়ি পরিষ্কার রাখুন।');
  }
  if (suggestedMeds.length === 0) {
    suggestedMeds.push({ name: 'Paracetamol 500mg Tab', dose: '১+১+১ — প্রয়োজন অনুযায়ী' });
    adviceLines.push('১. নিয়মিত ওরাল হাইজিন বজায় রাখুন এবং নির্ধারিত দিনে ফলোআপ করুন।');
  }
  draftRx.medicines = suggestedMeds;
  draftRx.advice = adviceLines.join('\n');
  render();
}

function saveRxRecord() {
  const ptId = document.getElementById('rxPatientSelect').value;
  const pt = state.patients.find(p => p.id === ptId);
  const payload = {
    patientId: pt ? pt.id : '',
    patientName: pt ? pt.name : 'Unknown',
    phone: pt ? pt.phone : '',
    date: document.getElementById('rxDate').value || new Date().toISOString().slice(0, 10),
    complaints: [...draftRx.complaints],
    examinations: [...draftRx.examinations],
    medicines: [...draftRx.medicines],
    advice: document.getElementById('rxAdviceInput').value,
    totalBill: Number(document.getElementById('rxTotalBill').value || 0),
    paidAmount: Number(document.getElementById('rxPaidAmount').value || 0),
    pendingPlan: document.getElementById('rxPendingPlan').checked
  };

  if (state.editingRecordId) {
    const idx = state.records.findIndex(r => r.id === state.editingRecordId);
    if (idx > -1) state.records[idx] = { ...state.records[idx], ...payload };
    state.editingRecordId = null;
    window._loadedEditId = null;
  } else {
    state.records.unshift({ id: 'RX-' + Math.floor(1000 + Math.random() * 9000), ...payload });
  }
  draftRx = { complaints: [], examinations: [], medicines: [], advice: '' };
  saveState();
  render();
}

function startEditRecord(recId) {
  state.editingRecordId = recId;
  window._loadedEditId = null;
  saveState();
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function cancelEditRecord() {
  state.editingRecordId = null;
  window._loadedEditId = null;
  draftRx = { complaints: [], examinations: [], medicines: [], advice: '' };
  saveState();
  render();
}

function renderCatalog() {
  return `
    <div class="section-header"><div><div class="section-title">ক্যাটালগ / Catalog</div></div></div>
    <div class="grid-2">
      <div class="card"><h3 style="margin-bottom:10px;">চিকিৎসা তালিকা</h3><div class="table-wrap"><table><thead><tr><th>কোড</th><th>চিকিৎসা</th><th>ফি</th></tr></thead><tbody>${state.procedures.map(p => `<tr><td>${p.code}</td><td>${p.name}</td><td>${formatMoney(p.fee)}</td></tr>`).join('')}</tbody></table></div></div>
      <div class="card"><h3 style="margin-bottom:10px;">ঔষধ তালিকা</h3><div class="table-wrap"><table><thead><tr><th>ঔষধ</th><th>নিয়ম</th></tr></thead><tbody>${state.medicines.map(m => `<tr><td><strong>${m.name}</strong></td><td>${m.dose}</td></tr>`).join('')}</tbody></table></div></div>
    </div>
  `;
}

function renderSettings() {
  return `
    <div class="section-header"><div><div class="section-title">সেটিংস ও ক্লাউড সিঙ্ক / Settings &amp; Sync</div></div></div>
    <div class="grid-2">
      <div class="card" style="border:2px solid var(--primary);">
        <h3 style="margin-bottom:8px;color:var(--primary-dark);">🔐 লগইন ইমেইল/ফোন ও পাসওয়ার্ড</h3>
        <div class="form-group"><label>লগইন ইমেইল বা ফোন নম্বর / Login Email or Phone</label><input type="text" id="settingsLoginId" value="${state.auth?.identifier || ''}" placeholder="01918577978 বা email@example.com" /></div>
        <div class="form-group"><label>নতুন পাসওয়ার্ড / Password</label><input type="password" id="settingsLoginPw" value="${state.auth?.password || ''}" placeholder="পাসওয়ার্ড লিখুন" /></div>
        <button class="btn btn-primary" onclick="saveAccountCredentials()">💾 লগইন তথ্য সেভ করুন</button>
      </div>

      <div class="card">
        <h3 style="margin-bottom:8px;color:var(--primary-dark);">☁️ Cloud / Sync (Google Sheets)</h3>
        <div class="form-group"><label>Google Apps Script Web App URL</label><input type="url" id="syncUrlInput" value="${state.syncUrl || ''}" placeholder="https://script.google.com/macros/s/.../exec" /></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-primary" onclick="saveSyncUrl()">💾 Save URL</button>
          <button class="btn btn-success" onclick="pushToCloud()">⬆️ Push to Cloud</button>
          <button class="btn btn-warning" onclick="pullFromCloud()">⬇️ Pull from Cloud</button>
        </div>
        <div class="alert-box alert-info" style="margin-top:12px;">
          URL: <strong>${state.syncUrl || 'সেট করা হয়নি'}</strong><br/>
          সর্বশেষ সিঙ্ক: <strong>${state.lastSyncAt || 'এখনও হয়নি'}</strong>
        </div>
      </div>
    </div>
  `;
}

function saveAccountCredentials() {
  const idVal = document.getElementById('settingsLoginId').value.trim();
  const pwVal = document.getElementById('settingsLoginPw').value;
  if (!idVal || !pwVal) return alert('ইমেইল বা ফোন নম্বর এবং পাসওয়ার্ড উভয়ই দিন।');
  state.auth = { identifier: idVal, password: pwVal, isAuthenticated: true };
  saveState();
  alert('লগইন ইমেইল/ফোন ও পাসওয়ার্ড সংরক্ষণ করা হয়েছে।');
}

function saveSyncUrl() {
  state.syncUrl = document.getElementById('syncUrlInput').value.trim();
  saveState();
  render();
  alert('Web App URL সংরক্ষণ করা হয়েছে।');
}

async function pushToCloud() {
  const url = (document.getElementById('syncUrlInput')?.value || state.syncUrl || '').trim();
  if (!url) return alert('আগে Web App URL বসিয়ে Save URL করুন।');
  state.syncUrl = url;
  saveState();
  try {
    await fetch(url, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ key: STORAGE_KEY, data: state }) });
    state.lastSyncAt = new Date().toLocaleTimeString('bn-BD');
    saveState();
    render();
    alert('Push সম্পন্ন হয়েছে।');
  } catch (err) {
    alert('Push সমস্যা: ' + err.message);
  }
}

async function pullFromCloud() {
  const url = (document.getElementById('syncUrlInput')?.value || state.syncUrl || '').trim();
  if (!url) return alert('আগে Web App URL বসিয়ে Save URL করুন।');
  state.syncUrl = url;
  saveState();
  try {
    const res = await fetch(url);
    const json = await res.json();
    if (json && json.status === 'ok' && json.data) {
      const savedUrl = state.syncUrl;
      const keepAuth = state.auth;
      state = { ...getDefaultState(), ...json.data, syncUrl: savedUrl, auth: keepAuth, lastSyncAt: new Date().toLocaleTimeString('bn-BD') };
      saveState();
      render();
      alert('Pull সম্পন্ন হয়েছে।');
    } else {
      alert('ক্লাউডে কোনো সেভ করা ডেটা পাওয়া যায়নি।');
    }
  } catch (err) {
    alert('Pull সমস্যা: ' + err.message);
  }
}

function render() {
  const container = document.getElementById('appContent');
  switch (state.activeTab) {
    case 'patients': container.innerHTML = renderPatients(); break;
    case 'appointments': container.innerHTML = renderAppointments(); break;
    case 'chart': container.innerHTML = renderDentalChart(); break;
    case 'rx': container.innerHTML = renderRxAndBilling(); break;
    case 'catalog': container.innerHTML = renderCatalog(); break;
    case 'settings': container.innerHTML = renderSettings(); break;
    default: container.innerHTML = renderDashboard();
  }
  updateHeaderAndSyncUI();
}

syncLoginScreen();
render();