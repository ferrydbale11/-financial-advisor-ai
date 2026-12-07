const SIM_STORAGE_KEY = 'simulasi_aman_keuangan_pjmn_v2';

// Data simulasi awal sesuai Keuangan_Pintasan_v4 & Pjmn fix
const INITIAL_STATE = {
  privacy: false,
  periodLabel: '05 Des 2026 - 04 Jan 2027',
  remainingDays: 28,
  lastStatus: 'Simulasi lokal siap',
  kasPinjamanSeaBank: 284667,
  baseProfitSeaBank: 902001,
  extraProfitSeaBank: 0,
  funFundUsedSeaBank: 0,
  shopeeSavingsBase: 2000000,
  rolloverShopeeSavings: 0,
  closeBookHistory: [],
  funFundLedger: [
    { id: 'ff_1', date: '05 Des 2026', label: 'Estimasi Untung Bersih Awal (Pjmn fix → SeaBank)', amount: 902001, type: 'in' }
  ],
  // 12 Kategori Anggaran (Gaji Rp 4.000.000, terpakai Rp 746.500, sisa Rp 3.253.500)
  categories: [
    { id: 'c1', name: 'Kos', budget: 270000, spent: 270000, color: '#34D399' },
    { id: 'c2', name: 'Kendaraan + oli', budget: 200000, spent: 100000, color: '#F59E0B' },
    { id: 'c3', name: 'Paket data internet', budget: 150000, spent: 0, color: '#60A5FA' },
    { id: 'c4', name: 'Sarapan/gorengan', budget: 150000, spent: 16000, color: '#A3E635' },
    { id: 'c5', name: 'Makan siang', budget: 450000, spent: 26000, color: '#FBBF24' },
    { id: 'c6', name: 'Makan malam', budget: 600000, spent: 29000, color: '#818CF8' },
    { id: 'c7', name: 'Kopi', budget: 300000, spent: 9500, color: '#F472B6' },
    { id: 'c8', name: 'Tabungan', budget: 800000, spent: 0, color: '#10B981' },
    { id: 'c9', name: 'Dana darurat', budget: 300000, spent: 0, color: '#FB7185' },
    { id: 'c10', name: 'Hiburan/nongkrong/PS', budget: 300000, spent: 32000, color: '#C084FC' },
    { id: 'c11', name: 'Keperluan pribadi', budget: 200000, spent: 0, color: '#38BDF8' },
    { id: 'c12', name: 'Dana cadangan', budget: 280000, spent: 264000, color: '#FBBF24' }
  ],
  // Riwayat transaksi bulanan (read-only dari Shortcuts)
  transactions: [
    { id: 't1', date: '07/12/2026', category: 'Hiburan/nongkrong/PS', wallet: 'ShopeePay', amount: 32000, note: 'Hiburan/nongkrong/PS (Shortcuts)' },
    { id: 't2', date: '28/11/2026', category: 'Dana cadangan', wallet: 'Bank Jago', amount: 264000, note: 'Dana cadangan (Shortcuts)' },
    { id: 't3', date: '24/11/2026', category: 'Makan malam', wallet: 'SeaBank', amount: 29000, note: 'Makan malam (Shortcuts)' },
    { id: 't4', date: '20/11/2026', category: 'Makan siang', wallet: 'ShopeePay', amount: 26000, note: 'Makan siang (Shortcuts)' },
    { id: 't5', date: '18/11/2026', category: 'Sarapan/gorengan', wallet: 'ShopeePay', amount: 16000, note: 'Sarapan/gorengan (Shortcuts)' },
    { id: 't6', date: '15/11/2026', category: 'Kopi', wallet: 'ShopeePay', amount: 9500, note: 'Kopi (Shortcuts)' },
    { id: 't7', date: '12/11/2026', category: 'Kendaraan + oli', wallet: 'SeaBank', amount: 100000, note: 'Kendaraan + oli (Shortcuts)' },
    { id: 't8', date: '07/11/2026', category: 'Kos', wallet: 'Bank Jago', amount: 270000, note: 'Kos (Shortcuts)' }
  ],
  // Member pinjaman aktif (total sisa Rp 5.936.000)
  members: [
    { id: 'm1', name: 'Didi', loanDate: '2026-11-17', principal: 750000, totalBill: 840000, paid: 0, remaining: 840000, dueDate: '17 Des 2026', status: 'aktif' },
    { id: 'm2', name: 'Cak nur', loanDate: '2026-11-20', principal: 2000000, totalBill: 2240000, paid: 1400000, remaining: 840000, dueDate: '20 Des 2026', status: 'aktif' },
    { id: 'm3', name: 'Defit', loanDate: '2026-11-25', principal: 200000, totalBill: 224000, paid: 0, remaining: 224000, dueDate: '25 Des 2026', status: 'aktif' },
    { id: 'm4', name: 'Didii', loanDate: '2026-12-03', principal: 1500000, totalBill: 1680000, paid: 0, remaining: 1680000, dueDate: '02 Jan 2027', status: 'aktif' },
    { id: 'm5', name: 'Dimas', loanDate: '2026-12-07', principal: 600000, totalBill: 672000, paid: 0, remaining: 672000, dueDate: '06 Jan 2027', status: 'aktif' },
    { id: 'm6', name: 'Ripo', loanDate: '2027-01-01', principal: 600000, totalBill: 672000, paid: 0, remaining: 672000, dueDate: '31 Jan 2027', status: 'aktif' },
    { id: 'm7', name: 'Fandii', loanDate: '2027-01-06', principal: 900000, totalBill: 1008000, paid: 0, remaining: 1008000, dueDate: '05 Feb 2027', status: 'aktif' }
  ],
  // Jadwal cicilan pinjol (total sisa Rp 3.818.666)
  pinjolSchedule: [
    { id: 'pj1', label: 'Pinjol #1 (12 Nov 2026)', monthly: 354000, remainingMonths: 2, nextDue: '12 Jan 2027' },
    { id: 'pj2', label: 'Pinjol #2 (12 Nov 2026)', monthly: 354000, remainingMonths: 2, nextDue: '12 Jan 2027' },
    { id: 'pj3', label: 'Pinjol #3 (12 Nov 2026)', monthly: 706667, remainingMonths: 2, nextDue: '12 Jan 2027' },
    { id: 'pj4', label: 'Pinjol #4 (12 Nov 2026)', monthly: 212000, remainingMonths: 2, nextDue: '12 Jan 2027' },
    { id: 'pj5', label: 'Pinjol #5 (12 Nov 2026)', monthly: 212000, remainingMonths: 2, nextDue: '12 Jan 2027' },
    { id: 'pj6', label: 'Pinjol #6 (12 Nov 2026)', monthly: 70666, remainingMonths: 2, nextDue: '12 Jan 2027' }
  ],
  // 4 Dompet Utama
  wallets: {
    'BRI': 25000,
    'ShopeePay': 640000,
    'SeaBank': 1420000,
    'Bank Jago': 1168500
  }
};

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(SIM_STORAGE_KEY);
    if (raw) {
      return { ...JSON.parse(JSON.stringify(INITIAL_STATE)), ...JSON.parse(raw) };
    }
  } catch (err) {
    console.error('Error memuat state simulasi:', err);
  }
  return JSON.parse(JSON.stringify(INITIAL_STATE));
}

function saveAndRender(statusText) {
  try {
    if (statusText) state.lastStatus = statusText;
    localStorage.setItem(SIM_STORAGE_KEY, JSON.stringify(state));
    renderDashboard();
  } catch (err) {
    console.error('Error menyimpan state simulasi:', err);
  }
}

function syncSimulation() {
  const icon = document.getElementById('syncIcon');
  if (icon) {
    icon.classList.add('spin-once');
    setTimeout(() => icon.classList.remove('spin-once'), 600);
  }
  renderDashboard();
  showToast('Simulasi disinkronkan (mode lokal aman)');
}

function togglePrivacy() {
  state.privacy = !state.privacy;
  saveAndRender(state.privacy ? 'Mode privasi aktif' : 'Nominal ditampilkan');
}

function fmtRp(val) {
  if (state.privacy) return 'Rp •••••••';
  return 'Rp ' + Math.round(Number(val) || 0).toLocaleString('id-ID');
}

function showToast(msg) {
  const box = document.getElementById('toastBox');
  const txt = document.getElementById('toastText');
  if (!box || !txt) return;
  txt.innerText = msg;
  box.classList.remove('opacity-0', '-translate-y-3');
  box.classList.add('opacity-100', 'translate-y-0');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    box.classList.remove('opacity-100', 'translate-y-0');
    box.classList.add('opacity-0', '-translate-y-3');
  }, 2600);
}

function switchTab(tab) {
  ['pos', 'jatuh-tempo', 'proyeksi', 'ringkasan'].forEach(t => {
    const sec = document.getElementById('tab-' + t);
    const nav = document.getElementById('nav-' + t);
    if (sec) sec.classList.toggle('hidden', t !== tab);
    if (nav) {
      nav.classList.toggle('text-emerald-400', t === tab);
      nav.classList.toggle('bg-emerald-500/15', t === tab);
      nav.classList.toggle('text-slate-400', t !== tab);
    }
  });
}

function renderDashboard() {
  document.getElementById('eyeOpenIcon').classList.toggle('hidden', state.privacy);
  document.getElementById('eyeClosedIcon').classList.toggle('hidden', !state.privacy);
  document.getElementById('statusSimLabel').innerText = state.lastStatus || 'Simulasi lokal siap';
  document.getElementById('periodBadge').innerText = state.periodLabel;

  const totalBudget = state.categories.reduce((a, c) => a + Number(c.budget || 0), 0);
  const totalSpent = state.categories.reduce((a, c) => a + Number(c.spent || 0), 0);
  const sisaBudget = totalBudget - totalSpent;
  const pctSisa = totalBudget > 0 ? Math.max(0, Math.min(100, (sisaBudget / totalBudget) * 100)) : 0;

  const activeMembers = state.members.filter(m => m.status === 'aktif' && Number(m.remaining) > 0);
  const piutangMember = activeMembers.reduce((a, m) => a + Number(m.remaining || 0), 0);
  const sisaPinjol = state.pinjolSchedule.reduce((a, p) => a + (Number(p.monthly || 0) * Number(p.remainingMonths || 0)), 0);

  const danaKesenangan = Math.max(
    0,
    Number(state.baseProfitSeaBank || 0) + Number(state.extraProfitSeaBank || 0) - Number(state.funFundUsedSeaBank || 0)
  );

  const tabunganCat = state.categories.find(c => c.name === 'Tabungan');
  const posTabungan = tabunganCat ? Math.max(0, Number(tabunganCat.budget) - Number(tabunganCat.spent)) : 0;
  const shopeeBase = Number(state.shopeeSavingsBase || 0);
  const rolloverSav = Number(state.rolloverShopeeSavings || 0);
  const totalTabungan = shopeeBase + posTabungan + rolloverSav;

  document.getElementById('topSisaPribadi').innerText = fmtRp(sisaBudget);
  document.getElementById('topKasPinjaman').innerText = fmtRp(state.kasPinjamanSeaBank);
  document.getElementById('topPiutangSub').innerText = fmtRp(piutangMember);

  document.getElementById('heroSisaDana').innerText = fmtRp(sisaBudget);
  document.getElementById('heroTerpakai').innerText = fmtRp(totalSpent);
  document.getElementById('heroAnggaran').innerText = fmtRp(totalBudget);
  document.getElementById('heroAnggaranRight').innerText = fmtRp(totalBudget);
  document.getElementById('heroPctLabel').innerText = `Sisa: ${pctSisa.toFixed(1)}%`;
  document.getElementById('heroProgressBar').style.width = `${pctSisa}%`;

  const days = Math.max(1, Number(state.remainingDays || 28));
  document.getElementById('sisaHariText').innerText = String(days);
  document.getElementById('safeDailyText').innerText = `${fmtRp(Math.max(0, sisaBudget) / days)} / hari`;

  document.getElementById('subSisaAnggaran').innerText = fmtRp(sisaBudget);
  document.getElementById('subDanaAwal').innerText = fmtRp(totalBudget);
  document.getElementById('subTerpakai').innerText = fmtRp(totalSpent);

  document.getElementById('cardDanaKesenangan').innerText = fmtRp(danaKesenangan);
  document.getElementById('cardTotalTabungan').innerText = fmtRp(totalTabungan);
  document.getElementById('shopeeBaseLabel').innerText = fmtRp(shopeeBase);
  document.getElementById('posTabunganLabel').innerText = fmtRp(posTabungan);
  document.getElementById('rolloverTabunganLabel').innerText = fmtRp(rolloverSav);

  const circ = 238.76;
  document.getElementById('donutPercentText').innerText = `${Math.round(pctSisa)}%`;
  document.getElementById('donutRing').style.strokeDashoffset = circ - (pctSisa / 100) * circ;

  renderCategories();
  renderTransactions();
  renderJatuhTempo(activeMembers, piutangMember, sisaPinjol, danaKesenangan);
  renderProyeksi(danaKesenangan, totalTabungan);
  renderRingkasan(sisaBudget, totalTabungan, danaKesenangan, piutangMember, sisaPinjol);
}

function renderCategories() {
  const wrap = document.getElementById('categoriesList');
  wrap.innerHTML = '';
  let maxRem = -1;
  let maxName = 'Tabungan';

  state.categories.forEach(c => {
    const budget = Number(c.budget || 0);
    const spent = Number(c.spent || 0);
    const rem = Math.max(0, budget - spent);
    if (rem > maxRem) {
      maxRem = rem;
      maxName = c.name;
    }
    const pct = budget > 0 ? Math.max(0, Math.min(100, (rem / budget) * 100)) : 0;

    const el = document.createElement('div');
    el.className = 'space-y-1';
    el.innerHTML = `
      <div class="flex items-center justify-between gap-2 text-[11px]">
        <div class="flex items-center gap-1.5 min-w-0">
          <span class="w-2 h-2 rounded-full shrink-0" style="background:${c.color}"></span>
          <span class="text-slate-200 font-medium truncate">${c.name}</span>
        </div>
        <div class="text-right shrink-0">
          <span class="font-bold text-white">Sisa ${fmtRp(rem)}</span>
          <span class="text-slate-400"> / ${fmtRp(budget)}</span>
        </div>
      </div>
      <div class="w-full h-1.5 bg-[#0D1310] rounded-full overflow-hidden">
        <div class="h-full rounded-full" style="width:${pct}%; background:${c.color}"></div>
      </div>
    `;
    wrap.appendChild(el);
  });

  document.getElementById('largestPosText').innerText = `Sisa terbesar: ${maxName}`;
}

function renderTransactions() {
  const wrap = document.getElementById('transactionsList');
  const filterVal = document.getElementById('txWalletFilter').value;
  const list = state.transactions.filter(t => filterVal === 'ALL' || t.wallet === filterVal);
  wrap.innerHTML = '';

  if (list.length === 0) {
    wrap.innerHTML = `<div class="text-xs text-slate-500 text-center py-4 bg-[#0D1310] rounded-2xl border border-[#1E2E25]">Belum ada transaksi bulanan pada periode ini.</div>`;
    return;
  }

  list.forEach((tx, idx) => {
    const row = document.createElement('div');
    row.className = 'bg-[#0D1310] border border-[#1E2E25] rounded-2xl p-3 flex items-center justify-between gap-2';
    row.innerHTML = `
      <div class="min-w-0">
        <div class="flex items-center gap-1.5 flex-wrap">
          <span class="text-xs font-bold text-white truncate">${tx.category}</span>
          ${idx === 0 ? '<span class="px-1.5 py-0.5 text-[9px] font-bold rounded bg-emerald-500/20 text-emerald-300">Terbaru</span>' : ''}
          <span class="px-1.5 py-0.5 text-[9px] font-semibold rounded bg-[#16221C] text-slate-300 border border-[#24382D]">${tx.wallet}</span>
        </div>
        <div class="text-[11px] text-slate-400 truncate mt-0.5">${tx.note} • ${tx.date}</div>
      </div>
      <div class="text-xs font-extrabold text-rose-400 shrink-0">-${fmtRp(tx.amount)}</div>
    `;
    wrap.appendChild(row);
  });
}

function renderJatuhTempo(activeMembers, piutangMember, sisaPinjol, danaKesenangan) {
  document.getElementById('jtPiutangMember').innerText = fmtRp(piutangMember);
  document.getElementById('jtSisaPinjol').innerText = fmtRp(sisaPinjol);
  document.getElementById('jtDanaKesenangan').innerText = fmtRp(danaKesenangan);
  document.getElementById('pinjolScheduleTotal').innerText = fmtRp(sisaPinjol);
  document.getElementById('activeMemberCount').innerText = `${activeMembers.length} member aktif`;

  const badge = document.getElementById('dueCountBadge');
  badge.innerText = String(activeMembers.length);
  badge.classList.toggle('hidden', activeMembers.length === 0);

  const mList = document.getElementById('activeMembersList');
  mList.innerHTML = '';

  if (activeMembers.length === 0) {
    mList.innerHTML = `<div class="card-emerald rounded-2xl p-4 text-center text-xs font-semibold text-emerald-300">Semua tagihan member sudah lunas!</div>`;
  } else {
    activeMembers.forEach(m => {
      const card = document.createElement('div');
      card.className = 'card-emerald rounded-2xl p-3.5 space-y-2.5';
      card.innerHTML = `
        <div class="flex items-start justify-between gap-2">
          <div>
            <div class="flex items-center gap-2">
              <span class="text-sm font-bold text-white">${m.name}</span>
              <span class="px-2 py-0.5 text-[10px] font-bold rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">JT ${m.dueDate}</span>
            </div>
            <div class="text-[11px] text-slate-400 mt-1">
              Pokok: <span class="text-slate-200 font-medium">${fmtRp(m.principal)}</span> • Tagihan (12%): <span class="text-slate-200 font-medium">${fmtRp(m.totalBill)}</span>
            </div>
          </div>
          <div class="text-right shrink-0">
            <div class="text-[10px] text-slate-400">Sisa Tagihan</div>
            <div class="text-sm font-extrabold text-amber-400">${fmtRp(m.remaining)}</div>
          </div>
        </div>
        <div class="flex items-center justify-between pt-2 border-t border-[#1E2E25] gap-2">
          <span class="text-[10px] text-slate-400">Masuk ke <strong class="text-emerald-300">SeaBank</strong> • Terbayar ${fmtRp(m.paid)}</span>
          <button onclick="openPayMemberModal('${m.id}')" class="px-3.5 py-1.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-extrabold text-[11px] transition active:scale-95">
            Bayar / Cicil
          </button>
        </div>
      `;
      mList.appendChild(card);
    });
  }

  const pList = document.getElementById('pinjolScheduleList');
  pList.innerHTML = '';
  state.pinjolSchedule.forEach(pj => {
    const rem = Number(pj.monthly || 0) * Number(pj.remainingMonths || 0);
    const row = document.createElement('div');
    row.className = 'bg-[#0D1310] border border-[#1E2E25] rounded-2xl p-3 flex items-center justify-between gap-2 text-xs';
    row.innerHTML = `
      <div class="min-w-0">
        <div class="font-bold text-white truncate">${pj.label}</div>
        <div class="text-[10px] text-slate-400 mt-0.5">
          Cicilan: <span class="text-slate-200 font-semibold">${fmtRp(pj.monthly)}</span> • Sisa <span class="text-rose-300 font-semibold">${pj.remainingMonths}x</span> • JT ${pj.nextDue}
        </div>
      </div>
      <div class="text-right shrink-0">
        <div class="text-[10px] text-slate-400">Sisa</div>
        <div class="font-extrabold text-rose-400">${fmtRp(rem)}</div>
      </div>
    `;
    pList.appendChild(row);
  });
}
function renderProyeksi(danaKesenangan, totalTabungan) {
  document.getElementById('projDanaKesenangan').innerText = fmtRp(danaKesenangan);
  document.getElementById('projTotalTabungan').innerText = fmtRp(totalTabungan);

  document.getElementById('funFundHistoryList').innerHTML = state.funFundLedger.map(item => `
    <div class="bg-[#0D1310] border border-[#1E2E25] rounded-xl px-3 py-2 flex items-center justify-between gap-2">
      <div class="min-w-0">
        <div class="font-semibold text-slate-200 truncate">${item.label}</div>
        <div class="text-[10px] text-slate-500">${item.date}</div>
      </div>
      <span class="font-bold shrink-0 ${item.type === 'in' ? 'text-emerald-400' : 'text-amber-400'}">
        ${item.type === 'in' ? '+' : '-'}${fmtRp(item.amount)}
      </span>
    </div>
  `).join('');

  const cbList = document.getElementById('closeBookHistoryList');
  if (!state.closeBookHistory || state.closeBookHistory.length === 0) {
    cbList.innerHTML = `<div class="text-slate-500 text-[11px] bg-[#0D1310] border border-[#1E2E25] rounded-xl p-3">Belum ada tutup buku. Sisa anggaran bulanan akan masuk ke Total Tabungan (Shopee) saat tutup buku.</div>`;
  } else {
    cbList.innerHTML = state.closeBookHistory.map(h => `
      <div class="bg-[#0D1310] border border-[#1E2E25] rounded-xl p-2.5 flex items-center justify-between gap-2">
        <div>
          <div class="font-bold text-white">${h.oldPeriod} → ${h.newPeriod}</div>
          <div class="text-[10px] text-slate-400">Rollover ke Total Tabungan (Shopee)</div>
        </div>
        <span class="font-extrabold text-emerald-400">+${fmtRp(h.rolloverAmount)}</span>
      </div>
    `).join('');
  }
}

function renderRingkasan(sisaBudget, totalTabungan, danaKesenangan, piutangMember, sisaPinjol) {
  const grid = document.getElementById('ringkasanWalletsGrid');
  const order = ['BRI', 'ShopeePay', 'SeaBank', 'Bank Jago'];
  grid.innerHTML = order.map(w => `
    <div onclick="openWalletModal()" class="bg-[#0D1310] border border-[#1E2E25] hover:border-emerald-400/35 rounded-2xl p-3 cursor-pointer transition">
      <div class="text-xs font-bold text-white">${w}</div>
      <div class="text-sm font-extrabold text-emerald-400 mt-1">${fmtRp(state.wallets[w] || 0)}</div>
    </div>
  `).join('');

  document.getElementById('sumSisaAnggaran').innerText = fmtRp(sisaBudget);
  document.getElementById('sumTotalTabungan').innerText = fmtRp(totalTabungan);
  document.getElementById('sumDanaKesenangan').innerText = fmtRp(danaKesenangan);
  document.getElementById('sumKasPinjaman').innerText = fmtRp(state.kasPinjamanSeaBank);
  document.getElementById('sumPiutangMember').innerText = fmtRp(piutangMember);
  document.getElementById('sumSisaPinjol').innerText = fmtRp(sisaPinjol);
}

function openWalletModal() {
  const order = ['BRI', 'ShopeePay', 'SeaBank', 'Bank Jago'];
  document.getElementById('modalWalletGrid').innerHTML = order.map(w => `
    <div class="bg-[#0D1310] border border-[#203228] rounded-2xl p-3">
      <div class="text-[11px] text-slate-400 font-semibold">${w}</div>
      <div class="text-sm font-extrabold text-emerald-400 mt-0.5">${fmtRp(state.wallets[w] || 0)}</div>
    </div>
  `).join('');
  document.getElementById('tfAmount').value = '';
  openModal('walletModal');
}

function submitWalletTransfer(e) {
  e.preventDefault();
  const from = document.getElementById('tfFrom').value;
  const to = document.getElementById('tfTo').value;
  const amt = Number(document.getElementById('tfAmount').value);
  if (from === to || amt <= 0) {
    showToast('Pilih dompet asal dan tujuan berbeda');
    return;
  }
  state.wallets[from] = Math.max(0, Number(state.wallets[from] || 0) - amt);
  state.wallets[to] = Number(state.wallets[to] || 0) + amt;
  closeModal('walletModal');
  saveAndRender(`Transfer ${from} → ${to}`);
  showToast(`Dipindahkan ${fmtRp(amt)} dari ${from} ke ${to}`);
}

function openPjmnCenterModal() {
  const activeMembers = state.members.filter(m => m.status === 'aktif' && Number(m.remaining) > 0);
  const piutang = activeMembers.reduce((s, m) => s + Number(m.remaining), 0);
  const sisaPinjol = state.pinjolSchedule.reduce((s, p) => s + (Number(p.monthly) * Number(p.remainingMonths)), 0);
  const untung = Math.max(0, Number(state.baseProfitSeaBank || 0) + Number(state.extraProfitSeaBank || 0) - Number(state.funFundUsedSeaBank || 0));

  document.getElementById('modalKasSeaBank').innerText = fmtRp(state.kasPinjamanSeaBank);
  document.getElementById('modalPiutangMember').innerText = fmtRp(piutang);
  document.getElementById('modalSisaPinjol').innerText = fmtRp(sisaPinjol);
  document.getElementById('modalUntungBersih').innerText = fmtRp(untung);
  document.getElementById('calcPrincipal').value = '';
  document.getElementById('kasAmount').value = '';
  updateLoanCalc();
  openModal('pjmnCenterModal');
}

function updateLoanCalc() {
  const p = Math.max(0, Number(document.getElementById('calcPrincipal').value) || 0);
  const profit = Math.round(p * 0.12);
  document.getElementById('calcProfit').innerText = '+' + fmtRp(profit);
  document.getElementById('calcTotal').innerText = fmtRp(p + profit);
}

function submitSeaBankKasAdjust(e) {
  e.preventDefault();
  const mode = document.getElementById('kasMode').value;
  const amt = Number(document.getElementById('kasAmount').value);
  if (amt <= 0) return;

  if (mode === 'topup') {
    state.kasPinjamanSeaBank = Number(state.kasPinjamanSeaBank || 0) + amt;
    state.wallets['SeaBank'] = Number(state.wallets['SeaBank'] || 0) + amt;
    closeModal('pjmnCenterModal');
    saveAndRender(`Kas SeaBank +${fmtRp(amt)}`);
    showToast(`Kas pinjaman & saldo SeaBank ditambah ${fmtRp(amt)}`);
  } else {
    const pull = Math.min(Number(state.kasPinjamanSeaBank || 0), amt);
    state.kasPinjamanSeaBank = Math.max(0, Number(state.kasPinjamanSeaBank || 0) - pull);
    state.wallets['SeaBank'] = Math.max(0, Number(state.wallets['SeaBank'] || 0) - pull);
    closeModal('pjmnCenterModal');
    saveAndRender(`Kas SeaBank -${fmtRp(pull)}`);
    showToast(`Kas pinjaman SeaBank ditarik ${fmtRp(pull)}`);
  }
}

function openAddMemberModal() {
  document.getElementById('memberNameInput').value = '';
  document.getElementById('memberPrincipalInput').value = '';
  document.getElementById('memberLoanDateInput').value = '2026-12-07';
  updateNewMemberPreview();
  openModal('addMemberModal');
}

function updateNewMemberPreview() {
  const p = Math.max(0, Number(document.getElementById('memberPrincipalInput').value) || 0);
  const profit = Math.round(p * 0.12);
  const total = p + profit;
  const dateStr = document.getElementById('memberLoanDateInput').value || '2026-12-07';
  const d = new Date(dateStr + 'T00:00:00');
  d.setMonth(d.getMonth() + 1);
  const dueStr = d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });

  document.getElementById('newMemProfitPreview').innerText = '+' + fmtRp(profit);
  document.getElementById('newMemTotalPreview').innerText = fmtRp(total);
  document.getElementById('newMemDuePreview').innerText = dueStr;
}

function submitAddMember(e) {
  e.preventDefault();
  const name = document.getElementById('memberNameInput').value.trim();
  const loanDate = document.getElementById('memberLoanDateInput').value;
  const principal = Number(document.getElementById('memberPrincipalInput').value);
  if (!name || principal <= 0) return;

  const totalBill = principal + Math.round(principal * 0.12);
  const d = new Date(loanDate + 'T00:00:00');
  d.setMonth(d.getMonth() + 1);
  const dueDate = d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });

  state.members.unshift({
    id: 'm_' + Date.now(),
    name,
    loanDate,
    principal,
    totalBill,
    paid: 0,
    remaining: totalBill,
    dueDate,
    status: 'aktif'
  });

  closeModal('addMemberModal');
  saveAndRender(`Tambah member ${name} (+12%)`);
  showToast(`Member ${name} ditambahkan (Tagihan ${fmtRp(totalBill)})`);
}

function openPayMemberModal(id) {
  const m = state.members.find(x => x.id === id);
  if (!m) return;
  document.getElementById('payMemId').value = m.id;
  document.getElementById('payMemName').innerText = m.name;
  document.getElementById('payMemCurrentRem').innerText = fmtRp(m.remaining);
  const inp = document.getElementById('payMemAmountInput');
  inp.max = m.remaining;
  inp.value = '';
  updateMemberPayPreview();
  openModal('payMemberModal');
}

function fillFullMemberPayment() {
  const id = document.getElementById('payMemId').value;
  const m = state.members.find(x => x.id === id);
  if (!m) return;
  document.getElementById('payMemAmountInput').value = m.remaining;
  updateMemberPayPreview();
}

function updateMemberPayPreview() {
  const id = document.getElementById('payMemId').value;
  const m = state.members.find(x => x.id === id);
  if (!m) return;

  const raw = Math.max(0, Number(document.getElementById('payMemAmountInput').value) || 0);
  const pay = Math.min(m.remaining, raw);
  const nextRem = Math.max(0, m.remaining - pay);
  const profitPart = Math.round(pay * (0.12 / 1.12));
  const kasPart = pay - profitPart;

  document.getElementById('payMemNextRem').innerText = (nextRem === 0 && pay > 0) ? 'Rp 0 (Lunas)' : fmtRp(nextRem);
  document.getElementById('payMemKasPart').innerText = fmtRp(kasPart);
  document.getElementById('payMemProfitPart').innerText = '+' + fmtRp(profitPart);
  document.getElementById('payMemSubmitBtn').innerText = (nextRem === 0 && pay > 0)
    ? 'Lunaskan & Hilangkan dari Daftar'
    : `Simpan ke SeaBank (${fmtRp(pay)})`;
}

function submitMemberPayment(e) {
  e.preventDefault();
  const id = document.getElementById('payMemId').value;
  const m = state.members.find(x => x.id === id);
  if (!m) return;

  const raw = Math.max(0, Number(document.getElementById('payMemAmountInput').value) || 0);
  const pay = Math.min(m.remaining, raw);
  if (pay <= 0) return;

  const profitPart = Math.round(pay * (0.12 / 1.12));
  const kasPart = pay - profitPart;

  m.paid = Number(m.paid || 0) + pay;
  m.remaining = Math.max(0, Number(m.remaining || 0) - pay);

  state.kasPinjamanSeaBank = Number(state.kasPinjamanSeaBank || 0) + kasPart;
  state.wallets['SeaBank'] = Number(state.wallets['SeaBank'] || 0) + pay;
  state.extraProfitSeaBank = Number(state.extraProfitSeaBank || 0) + profitPart;

  if (profitPart > 0) {
    state.funFundLedger.unshift({
      id: 'ff_' + Date.now(),
      date: '07 Des 2026',
      label: `Profit cicilan ${m.name} (SeaBank)`,
      amount: profitPart,
      type: 'in'
    });
  }

  const isLunas = m.remaining === 0;
  if (isLunas) {
    m.status = 'lunas';
  }

  closeModal('payMemberModal');
  if (isLunas) {
    saveAndRender(`${m.name} lunas → SeaBank`);
    showToast(`${m.name} lunas! Hilang dari daftar aktif & masuk SeaBank.`);
  } else {
    saveAndRender(`Cicilan ${m.name} ${fmtRp(pay)} → SeaBank`);
    showToast(`Cicilan ${fmtRp(pay)} masuk SeaBank. Sisa ${m.name}: ${fmtRp(m.remaining)}`);
  }
}

function bayarCicilanPinjol() {
  let paidTotal = 0;
  state.pinjolSchedule.forEach(pj => {
    if (Number(pj.remainingMonths || 0) > 0) {
      paidTotal += Number(pj.monthly || 0);
      pj.remainingMonths = Number(pj.remainingMonths) - 1;
      pj.nextDue = pj.remainingMonths === 1 ? '12 Feb 2027' : 'Lunas';
    }
  });

  if (paidTotal > 0) {
    saveAndRender(`Bayar cicilan pinjol ${fmtRp(paidTotal)}`);
    showToast(`Cicilan pinjol ${fmtRp(paidTotal)} dicatat`);
  } else {
    showToast('Seluruh cicilan pinjol sudah lunas');
  }
}

function openFunFundModal() {
  const avail = Math.max(
    0,
    Number(state.baseProfitSeaBank || 0) + Number(state.extraProfitSeaBank || 0) - Number(state.funFundUsedSeaBank || 0)
  );
  document.getElementById('modalFunBalance').innerText = fmtRp(avail);
  document.getElementById('funWithdrawAmount').value = '';
  document.getElementById('modalFunLedger').innerHTML = state.funFundLedger.map(item => `
    <div class="bg-[#0D1310] border border-[#1E2E25] rounded-xl px-2.5 py-2 flex items-center justify-between">
      <div>
        <div class="font-semibold text-slate-200">${item.label}</div>
        <div class="text-[10px] text-slate-500">${item.date}</div>
      </div>
      <span class="font-bold ${item.type === 'in' ? 'text-emerald-400' : 'text-amber-400'}">
        ${item.type === 'in' ? '+' : '-'}${fmtRp(item.amount)}
      </span>
    </div>
  `).join('');
  openModal('funFundModal');
}

function submitFunWithdraw(e) {
  e.preventDefault();
  const amt = Number(document.getElementById('funWithdrawAmount').value);
  const avail = Math.max(
    0,
    Number(state.baseProfitSeaBank || 0) + Number(state.extraProfitSeaBank || 0) - Number(state.funFundUsedSeaBank || 0)
  );
  if (amt <= 0 || amt > avail) {
    showToast('Nominal melebihi saldo Dana Kesenangan');
    return;
  }
  state.funFundUsedSeaBank = Number(state.funFundUsedSeaBank || 0) + amt;
  state.funFundLedger.unshift({
    id: 'ff_' + Date.now(),
    date: '07 Des 2026',
    label: 'Cairkan Dana Kesenangan (SeaBank)',
    amount: amt,
    type: 'out'
  });
  closeModal('funFundModal');
  saveAndRender(`Cairkan Dana Kesenangan ${fmtRp(amt)}`);
  showToast(`Dana Kesenangan ${fmtRp(amt)} dicairkan`);
}

function openCloseBookModal() {
  const totalBudget = state.categories.reduce((s, c) => s + Number(c.budget || 0), 0);
  const totalSpent = state.categories.reduce((s, c) => s + Number(c.spent || 0), 0);
  const surplus = Math.max(0, totalBudget - totalSpent);
  document.getElementById('closeBookSurplus').innerText = fmtRp(surplus);
  openModal('closeBookModal');
}

function executeCloseBook() {
  const totalBudget = state.categories.reduce((s, c) => s + Number(c.budget || 0), 0);
  const totalSpent = state.categories.reduce((s, c) => s + Number(c.spent || 0), 0);
  const surplus = Math.max(0, totalBudget - totalSpent);
  const nextPeriod = document.getElementById('nextPeriodInput').value.trim() || 'Periode Baru';
  const oldPeriod = state.periodLabel;

  state.rolloverShopeeSavings = Number(state.rolloverShopeeSavings || 0) + surplus;
  state.closeBookHistory.unshift({
    oldPeriod,
    newPeriod: nextPeriod,
    rolloverAmount: surplus
  });

  state.periodLabel = nextPeriod;
  state.remainingDays = 30;
  state.categories.forEach(c => {
    c.spent = 0;
  });
  state.transactions = [];

  closeModal('closeBookModal');
  saveAndRender(`Tutup buku (${fmtRp(surplus)} → Shopee)`);
  showToast(`Tutup buku selesai! Sisa ${fmtRp(surplus)} masuk ke Total Tabungan Shopee.`);
}

function openModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('hidden');
  el.classList.add('flex');
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add('hidden');
  el.classList.remove('flex');
}

window.addEventListener('DOMContentLoaded', () => {
  renderDashboard();
});
