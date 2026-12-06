// Saran otomatis berbasis aturan dari datamu. Tidak butuh API key.
function advice(){const t=[],sp=spent(),inc=S.income;
 if(!inc)return [['warn','Isi pemasukan bulanan di Pengaturan supaya saran bisa dihitung.']];
 if(sp>inc)t.push(['warn',`Pengeluaran melebihi pemasukan sebesar ${rp(sp-inc)}. Kurangi kategori terbesar dulu.`]);
 else if(sp>inc*.8)t.push(['warn',`Pengeluaran sudah ${Math.round(sp/inc*100)}% dari pemasukan. Sisa ${rp(inc-sp)} untuk sisa bulan.`]);
 cats().forEach(c=>{const l=S.limits[c];if(l&&catSpent(c)>l)t.push(['warn',`${c} melewati batas ${rp(l)} (terpakai ${rp(catSpent(c))}).`])});
 const need=Math.max(sp,inc*.5)*3;
 if(S.funds.darurat.saldo<need)t.push(['',`Dana darurat idealnya 3 bulan pengeluaran, sekitar ${rp(need)}. Saat ini ${rp(S.funds.darurat.saldo)}.`]);
 t.push(['',`Pola 50/30/20: kebutuhan ${rp(inc*.5)}, keinginan ${rp(inc*.3)}, tabungan ${rp(inc*.2)} per bulan.`]);
 const ln=S.loans.filter(l=>!l.paid).reduce((a,l)=>a+l.amt,0);
 if(ln)t.push(['',`Ada pinjaman member belum lunas ${rp(ln)}. Tagih dulu sebelum menambah pengeluaran besar.`]);
 return t}
views.ai=()=>`<div class="card"><h3>Saran untukmu bulan ini</h3>${advice().map(a=>`<p class="tip ${a[0]}">${a[1]}</p>`).join('')}<small>Saran dihitung otomatis dari data di aplikasi ini, bukan nasihat keuangan profesional.</small></div>`;
