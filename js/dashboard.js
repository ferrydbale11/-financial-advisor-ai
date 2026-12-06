const cats=()=>Object.keys(S.limits);
views.dashboard=()=>{const sp=spent(),left=S.income-sp,total=Object.values(S.funds).reduce((a,f)=>a+f.saldo,0);
 const max=Math.max(1,...cats().map(catSpent));
 return `<section class="hero"><p>Halo${S.name?', '+esc(S.name):''}</p><h2>${rp(total)}</h2><small>Total semua dana</small></section>
<div class="row"><div class="card"><small>Pemasukan</small><b>${rp(S.income)}</b></div><div class="card"><small>Pengeluaran</small><b>${rp(sp)}</b></div></div>
<div class="card"><small>Sisa bulan ini</small><b class="${left<0?'neg':''}">${rp(left)}</b></div>
<div class="card"><h3>Pengeluaran per kategori</h3>${cats().map(c=>`<div class="bar"><span>${c}</span><i style="--w:${catSpent(c)/max*100}%"></i><em>${rp(catSpent(c))}</em></div>`).join('')}</div>`};
views.budget=()=>`<div class="card"><h3>Catat pengeluaran</h3><select id="ec">${cats().map(c=>`<option>${c}</option>`).join('')}</select>
<input id="ea" type="number" inputmode="numeric" placeholder="Nominal (Rp)"><input id="en" placeholder="Catatan (opsional)"><div class="btns"><button data-act="addExp">Simpan pengeluaran</button></div></div>
<div class="card"><h3>Batas per kategori</h3>${cats().map(c=>{const l=S.limits[c],p=l?catSpent(c)/l*100:0;return `<div class="bar ${p>100?'over':''}"><span>${c}</span><i style="--w:${Math.min(p,100)}%"></i><input type="number" inputmode="numeric" data-lim="${c}" value="${l||''}" placeholder="Batas Rp"></div>`}).join('')}</div>
<div class="card"><h3>Riwayat bulan ini</h3>${monthExp().slice().reverse().map(e=>`<div class="li"><span>${e.cat}<br><small>${esc(e.note)}</small></span><span>${rp(e.amt)} <button class="alt" data-act="delExp" data-id="${e.id}">Hapus</button></span></div>`).join('')||'<small>Belum ada pengeluaran. Catat yang pertama di atas.</small>'}</div>`;
acts.addExp=()=>{const a=num('#ea');if(!a)return;S.expenses.push({id:Date.now(),cat:$('#ec').value,amt:a,note:$('#en').value,date:new Date().toISOString()});save();redraw()};
acts.delExp=d=>{S.expenses=S.expenses.filter(e=>e.id!=d.id);save();redraw()};
const fundView=k=>{const f=S.funds[k],p=f.target?Math.min(100,f.saldo/f.target*100):0;
 return `<section class="hero"><small>Saldo</small><h2>${rp(f.saldo)}</h2><small>${f.target?Math.round(p)+'% dari target '+rp(f.target):'Target belum diatur'}</small></section>
<div class="card"><h3>Setor atau tarik</h3><input id="fa" type="number" inputmode="numeric" placeholder="Nominal (Rp)"><div class="btns"><button data-act="fund" data-k="${k}" data-op="1">Setor</button><button class="alt" data-act="fund" data-k="${k}" data-op="-1">Tarik</button></div></div>
<div class="card"><h3>Target</h3><input id="ft" type="number" inputmode="numeric" value="${f.target||''}" placeholder="Target (Rp)"><div class="btns"><button data-act="target" data-k="${k}">Simpan target</button></div></div>`};
['tabungan','darurat','senang'].forEach(k=>views[k]=()=>fundView(k));
acts.fund=d=>{const a=num('#fa'),f=S.funds[d.k];if(!a)return;f.saldo=Math.max(0,f.saldo+a*d.op);save();redraw()};
acts.target=d=>{S.funds[d.k].target=num('#ft');save();redraw()};
views.pinjaman=()=>`<div class="card"><h3>Catat pinjaman</h3><input id="ln" placeholder="Nama member"><input id="la" type="number" inputmode="numeric" placeholder="Nominal (Rp)"><div class="btns"><button data-act="addLoan">Simpan pinjaman</button></div></div>
<div class="card"><h3>Belum lunas: ${rp(S.loans.filter(l=>!l.paid).reduce((a,l)=>a+l.amt,0))}</h3>${S.loans.map(l=>`<div class="li ${l.paid?'done':''}"><span>${esc(l.name)}<br><small>${rp(l.amt)}</small></span><span><button data-act="payLoan" data-id="${l.id}">${l.paid?'Batal':'Lunas'}</button> <button class="alt" data-act="delLoan" data-id="${l.id}">Hapus</button></span></div>`).join('')||'<small>Belum ada pinjaman tercatat.</small>'}</div>`;
acts.addLoan=()=>{const n=$('#ln').value.trim(),a=num('#la');if(!n||!a)return;S.loans.push({id:Date.now(),name:n,amt:a,paid:false});save();redraw()};
acts.payLoan=d=>{const l=S.loans.find(x=>x.id==d.id);l.paid=!l.paid;save();redraw()};
acts.delLoan=d=>{S.loans=S.loans.filter(x=>x.id!=d.id);save();redraw()};
