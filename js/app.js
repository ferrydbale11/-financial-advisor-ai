const KEY='fa-v1';
const def={name:'',income:0,limits:{Makan:0,Transport:0,Tagihan:0,Belanja:0,Lainnya:0},expenses:[],
 funds:{tabungan:{target:0,saldo:0},darurat:{target:0,saldo:0},senang:{target:0,saldo:0}},loans:[]};
let S;try{S={...def,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch(e){S=JSON.parse(JSON.stringify(def))}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const $=s=>document.querySelector(s);
const rp=n=>'Rp '+Math.round(n||0).toLocaleString('id-ID');
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const num=id=>Math.max(0,parseFloat($(id).value)||0);
const monthExp=()=>{const m=new Date().toISOString().slice(0,7);return S.expenses.filter(e=>e.date.startsWith(m))};
const catSpent=c=>monthExp().filter(e=>e.cat===c).reduce((a,e)=>a+e.amt,0);
const spent=()=>monthExp().reduce((a,e)=>a+e.amt,0);
const views={},acts={};
const tabs=[['dashboard','Beranda','🏠'],['budget','Budget','💰'],['tabungan','Tabungan','🏦'],['darurat','Darurat','🚨'],['senang','Senang','🎉'],['pinjaman','Pinjaman','👥'],['ai','AI Advisor','🤖']];
const titles={dashboard:'Dashboard',budget:'Budget Bulanan',tabungan:'Tabungan Utama',darurat:'Dana Darurat',senang:'Dana Senang-senang',pinjaman:'Pinjaman Member',ai:'AI Advisor',pengaturan:'Pengaturan'};
let cur='dashboard';
function go(id){cur=id;$('#ttl').textContent=titles[id];$('#view').innerHTML=views[id]();
 $('#nav').innerHTML=tabs.map(t=>`<button data-act="go" data-v="${t[0]}" class="${t[0]===id?'on':''}"><span>${t[2]}</span>${t[1]}</button>`).join('');scrollTo(0,0)}
const redraw=()=>{const y=scrollY;go(cur);scrollTo(0,y)};
acts.go=d=>go(d.v);
views.pengaturan=()=>`<div class="card"><h3>Profil</h3><small>Nama</small><input id="nm" value="${esc(S.name)}"><small>Pemasukan bulanan (Rp)</small><input id="inc" type="number" inputmode="numeric" value="${S.income||''}"><div class="btns"><button data-act="saveSet">Simpan</button></div></div>
<div class="card"><h3>Data</h3><small>Data tersimpan di browser perangkat ini.</small><div class="btns"><button class="alt" data-act="reset">Hapus semua data</button></div></div>`;
acts.saveSet=()=>{S.name=$('#nm').value.trim();S.income=num('#inc');save();go('dashboard')};
acts.reset=()=>{if(confirm('Hapus semua data?')){S=JSON.parse(JSON.stringify(def));save();go('dashboard')}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b&&acts[b.dataset.act])acts[b.dataset.act](b.dataset)});
document.addEventListener('change',e=>{const c=e.target.dataset.lim;if(c){S.limits[c]=Math.max(0,parseFloat(e.target.value)||0);save();redraw()}});
