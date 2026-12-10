/* Ruang Belajar TKA Matematika - kelas 6 SD. Data: materi.js (T) dan soal.js (Q) */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const KEY = 'ruang-belajar-tka-matematika-v1';
let S = {riwayat: [], salah: [], dibaca: []};
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) {}
const simpan = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const acak = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const rata = a => a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length) : 0;
const JENIS = {pg: 'Pilihan Ganda', pgk: 'Pilihan Ganda Kompleks', kat: 'Pilihan Ganda Kategori'};
const nHots = () => Q.filter(q => q.l === 'hots').length;
let Z = null; const R = {};

function tampil(id) {
  $$('main section').forEach(s => s.hidden = s.id !== id);
  $$('nav button').forEach(b => b.classList.toggle('on', b.dataset.v === id));
  R[id](); window.scrollTo(0, 0);
}
$$('nav button').forEach(b => b.onclick = () => tampil(b.dataset.v));

/* ===== BERANDA ===== */
R.beranda = () => {
  const p = Math.round(S.dibaca.length / T.length * 100);
  $('#beranda').innerHTML = `
  <div class="card"><h1>Selamat datang di Ruang Belajar TKA Matematika 👋</h1>
  <p>Belajar Matematika kelas 6 SD secara mandiri:</p>
  <ol><li><b>Baca Materi</b> yang mudah dipahami.</li><li>Pelajari <b>Contoh Soal</b> dengan langkah penyelesaian.</li><li>Kerjakan <b>Latihan</b> 10, 20, atau 30 soal (${Q.length} soal tersedia).</li><li>Lihat pembahasan, lalu <b>ulangi soal yang salah</b>.</li></ol>
  <p class="mut">Jenis soal: pilihan ganda, pilihan ganda kompleks (jawaban benar lebih dari satu), dan pilihan ganda kategori (Benar/Salah).</p>
  <button class="btn" onclick="tampil('materi')">Mulai Belajar</button><button class="btn alt" onclick="tampil('latihan')">Langsung Latihan</button></div>
  <div class="grid">
    <div class="card stat"><b>${S.dibaca.length}/${T.length}</b>Materi dibaca<div class="prog"><i style="width:${p}%"></i></div></div>
    <div class="card stat"><b>${S.riwayat.length}</b>Sesi latihan</div>
    <div class="card stat"><b>${S.riwayat.length ? Math.max(...S.riwayat.map(r => r.nilai)) : '-'}</b>Nilai terbaik</div>
    <div class="card stat"><b>${S.salah.length}</b>Soal perlu diulang</div></div>`;
};

/* ===== MATERI ===== */
R.materi = () => {
  $('#materi').innerHTML = '<h1>Materi</h1><p class="mut">Ketuk judul untuk membuka materi. Materi yang dibuka otomatis ditandai sudah dibaca.</p>' +
  T.map(t => `<details data-id="${t.id}"><summary>${t.j}${S.dibaca.includes(t.id) ? '<span class="tag">✓ dibaca</span>' : ''}</summary>${t.m}</details>`).join('');
  $$('#materi details').forEach(d => d.ontoggle = () => {
    if (d.open && !S.dibaca.includes(d.dataset.id)) { S.dibaca.push(d.dataset.id); simpan(); d.querySelector('summary').insertAdjacentHTML('beforeend', '<span class="tag">✓ dibaca</span>'); }
  });
};

/* ===== CONTOH SOAL ===== */
R.contoh = () => {
  $('#contoh').innerHTML = '<h1>Contoh Soal</h1><p class="mut">Tekan tombol untuk membuka langkah pembahasan satu per satu. Coba pikirkan dulu sebelum membukanya!</p>' +
  T.map((t, i) => `<div class="card"><span class="tag">${t.j}</span><p><b>${t.c.q}</b></p><div id="st${i}"></div><button class="btn" id="bt${i}" onclick="langkah(${i})">Tampilkan langkah 1</button></div>`).join('');
};
const stepNow = {};
function langkah(i) {
  const n = stepNow[i] || 0, s = T[i].c.s;
  $('#st' + i).insertAdjacentHTML('beforeend', `<div class="step"><b>Langkah ${n + 1}:</b> ${s[n]}</div>`);
  stepNow[i] = n + 1;
  const b = $('#bt' + i);
  if (n + 1 >= s.length) { b.textContent = 'Selesai ✓'; b.disabled = true; } else b.textContent = `Tampilkan langkah ${n + 2}`;
}

/* ===== LATIHAN ===== */
R.latihan = () => {
  if (Z && !Z.selesai) return soal();
  if (Z) return hasil();
  const sl = S.salah.filter(i => Q[i]).length;
  $('#latihan').innerHTML = `<h1>Latihan Soal</h1><div class="card"><p>Bank soal: <b>${Q.length} soal</b> (pilihan ganda, kompleks, dan kategori). Soal dan pilihan jawaban diacak setiap sesi. Pilih jumlah soal:</p>
  ${[10, 20, 30].map(n => `<button class="btn" onclick="mulai(${n})">${n} Soal</button>`).join('')}</div>
  <div class="card"><p>🧠 <b>Latihan HOTS</b>: ${nHots()} soal penalaran tingkat tinggi.</p><button class="btn alt" onclick="mulai(10,false,true)">10 Soal HOTS</button><button class="btn alt" onclick="mulai(20,false,true)">20 Soal HOTS</button></div>
  ${sl ? `<div class="card"><p>Kamu punya <b>${sl}</b> soal yang belum dikuasai.</p><button class="btn bad" onclick="mulai(0,true)">🔁 Ulangi Soal yang Salah</button></div>` : ''}`;
};
function ambil(n) { // sesi campuran: sekitar 20% kompleks dan 20% kategori
  const P = {pgk: [], kat: []}; Q.forEach((q, i) => P[q.k] && P[q.k].push(i));
  const a = Math.round(n * .2);
  let ids = [...acak(P.pgk).slice(0, a), ...acak(P.kat).slice(0, a)];
  const sisa = acak(Q.map((_, i) => i).filter(i => !ids.includes(i)));
  return acak(ids.concat(sisa.slice(0, n - ids.length)));
}
function mulai(n, ulang, hots) {
  let ids = ulang ? acak(S.salah.filter(i => Q[i])) : hots ? acak(Q.map((_, i) => i).filter(i => Q[i].l === 'hots')).slice(0, n) : ambil(n);
  Z = {no: 0, selesai: false, daftar: ids.map(i => {
    const q = Q[i], isi = q.k === 'kat' ? q.s.map((t, k) => ({t, ok: q.a[k]})) : q.o.map((t, k) => ({t, ok: q.k === 'pg' ? k === q.a : q.a.includes(k)}));
    return {i, opsi: acak(isi), pilih: q.k === 'pg' ? null : q.k === 'pgk' ? [] : isi.map(() => null)};
  })};
  tampil('latihan');
}
const sudah = d => { const k = Q[d.i].k; return k === 'pg' ? d.pilih !== null : k === 'pgk' ? d.pilih.length > 0 : d.pilih.every(x => x !== null); };
const bener = d => { const k = Q[d.i].k;
  if (k === 'pg') return d.pilih !== null && d.opsi[d.pilih].ok;
  if (k === 'pgk') return d.opsi.every((o, j) => o.ok === d.pilih.includes(j));
  return d.opsi.every((o, j) => d.pilih[j] === o.ok); };
const tags = q => `<span class="tag">${JENIS[q.k]}</span>${q.l === 'hots' ? '<span class="tag h">HOTS</span>' : ''}`;

function soal() {
  const d = Z.daftar[Z.no], q = Q[d.i], tot = Z.daftar.length, jwb = Z.daftar.filter(sudah).length;
  let isi;
  if (q.k === 'kat') isi = '<div class="mut">Tentukan setiap pernyataan Benar atau Salah.</div>' + d.opsi.map((o, k) =>
    `<div class="kat"><div>${o.t}</div><div><button class="opt mini ${d.pilih[k] === true ? 'sel' : ''}" onclick="jawab(${k},true)">Benar</button><button class="opt mini ${d.pilih[k] === false ? 'sel' : ''}" onclick="jawab(${k},false)">Salah</button></div></div>`).join('');
  else isi = (q.k === 'pgk' ? '<div class="mut">Pilih SEMUA jawaban yang benar (bisa lebih dari satu).</div>' : '') + d.opsi.map((o, k) => {
    const on = q.k === 'pg' ? d.pilih === k : d.pilih.includes(k);
    return `<button class="opt ${on ? 'sel' : ''}" onclick="jawab(${k})">${q.k === 'pgk' ? (on ? '☑ ' : '☐ ') : String.fromCharCode(65 + k) + '. '}${o.t}</button>`; }).join('');
  $('#latihan').innerHTML = `<div class="card"><div class="mut">Soal ${Z.no + 1} dari ${tot} · terjawab ${jwb} ${tags(q)}</div><div class="prog"><i style="width:${(Z.no + 1) / tot * 100}%"></i></div>
  <h2>${q.q}</h2>${isi}
  <div style="margin-top:12px"><button class="btn alt" onclick="geser(-1)" ${Z.no === 0 ? 'disabled' : ''}>← Sebelumnya</button>
  ${Z.no < tot - 1 ? '<button class="btn" onclick="geser(1)">Berikutnya →</button>' : ''}
  <button class="btn ${Z.no < tot - 1 ? 'alt' : ''}" onclick="selesai()">✔ Selesai & Koreksi</button></div></div>`;
}
function jawab(k, v) {
  const d = Z.daftar[Z.no], t = Q[d.i].k;
  if (t === 'pg') d.pilih = k; else if (t === 'pgk') { const x = d.pilih.indexOf(k); x < 0 ? d.pilih.push(k) : d.pilih.splice(x, 1); } else d.pilih[k] = v;
  soal();
}
const geser = k => { Z.no += k; soal(); window.scrollTo(0, 0); };
function selesai() {
  const kosong = Z.daftar.filter(d => !sudah(d)).length;
  if (kosong && !confirm(`Masih ada ${kosong} soal yang belum dijawab lengkap. Tetap selesaikan?`)) return;
  let benar = 0;
  Z.daftar.forEach(d => { if (bener(d)) { benar++; S.salah = S.salah.filter(x => x !== d.i); } else if (!S.salah.includes(d.i)) S.salah.push(d.i); });
  Z.benar = benar; Z.nilai = Math.round(benar / Z.daftar.length * 100); Z.selesai = true;
  S.riwayat.push({tgl: new Date().toLocaleString('id-ID', {dateStyle: 'medium', timeStyle: 'short'}), jumlah: Z.daftar.length, benar, nilai: Z.nilai});
  simpan(); hasil();
}
function review(d) {
  const q = Q[d.i];
  if (q.k === 'kat') return d.opsi.map((o, k) => { const p = d.pilih[k];
    return `<div class="opt ${p === o.ok ? 'ok' : 'no'}">${o.t}<br><small>Kunci: ${o.ok ? 'Benar' : 'Salah'} · Jawabanmu: ${p === null ? '-' : p ? 'Benar' : 'Salah'}</small></div>`; }).join('');
  return d.opsi.map((o, k) => { const pl = q.k === 'pg' ? d.pilih === k : d.pilih.includes(k);
    return `<div class="opt ${o.ok ? 'ok' : pl ? 'no' : ''}">${q.k === 'pgk' ? (pl ? '☑ ' : '☐ ') : ''}${o.t}${pl ? ' (jawabanmu)' : ''}${o.ok ? ' ✓' : ''}</div>`; }).join('');
}
function hasil() {
  const pesan = Z.nilai >= 80 ? 'Hebat! Pertahankan 🎉' : Z.nilai >= 60 ? 'Bagus, terus berlatih 💪' : 'Jangan menyerah, pelajari lagi materinya 📖';
  const sl = S.salah.filter(i => Q[i]).length;
  $('#latihan').innerHTML = `<div class="card"><div class="score">${Z.nilai}</div><p style="text-align:center">Benar ${Z.benar} dari ${Z.daftar.length} soal. ${pesan}</p>
  <p class="mut" style="text-align:center">Soal kompleks dan kategori dinilai benar jika seluruh jawabannya tepat.</p>
  <div style="text-align:center"><button class="btn" onclick="mulai(0,true)" ${sl ? '' : 'disabled'}>🔁 Ulangi Soal yang Salah (${sl})</button>
  <button class="btn alt" onclick="Z=null;tampil('latihan')">Latihan Baru</button></div></div><h2>Pembahasan</h2>` +
  Z.daftar.map((d, n) => { const q = Q[d.i], ok = bener(d);
    return `<div class="card"><b>${n + 1}. ${q.q}</b> <span class="tag ${ok ? '' : 'h'}">${ok ? '✓ Benar' : '✗ Salah'}</span> ${tags(q)}${review(d)}
    <div class="pembahasan"><b>Pembahasan:</b> ${q.e}</div></div>`; }).join('');
}

/* ===== PROGRES ===== */
R.progres = () => {
  const r = S.riwayat;
  $('#progres').innerHTML = `<h1>Progres Belajar</h1><div class="grid">
  <div class="card stat"><b>${r.length}</b>Sesi latihan</div><div class="card stat"><b>${rata(r.map(x => x.nilai))}</b>Rata-rata nilai</div>
  <div class="card stat"><b>${S.dibaca.length}/${T.length}</b>Materi dibaca</div><div class="card stat"><b>${S.salah.filter(i => Q[i]).length}</b>Soal perlu diulang</div></div>
  <div class="card"><h3>Riwayat</h3>${r.length ? [...r].reverse().slice(0, 20).map(x => `<div>${x.tgl} · ${x.benar}/${x.jumlah} benar · <b>Nilai ${x.nilai}</b></div>`).join('') : '<p class="mut">Belum ada latihan.</p>'}</div>
  <button class="btn bad" onclick="resetData()">Hapus Semua Progres</button>`;
};
function resetData() {
  if (!confirm('Hapus semua progres belajar di perangkat ini?')) return;
  S = {riwayat: [], salah: [], dibaca: []}; Z = null; simpan(); R.progres();
}
tampil('beranda');
