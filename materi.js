const T = [
{id:'hitung',j:'Operasi Hitung & Bilangan Bulat',
m:`<p>Urutan mengerjakan operasi hitung campuran:</p><ol><li>Hitung yang ada di <b>dalam kurung</b> dulu.</li><li>Pangkat dan akar.</li><li><b>Kali (×) dan bagi (:)</b> dari kiri ke kanan.</li><li><b>Tambah (+) dan kurang (−)</b> dari kiri ke kanan.</li></ol>
<div class="box"><b>Bilangan bulat:</b> bilangan negatif ada di sebelah kiri nol pada garis bilangan. Naik suhu berarti ditambah. Contoh: −3 + 8 = 5.</div>
<p><b>Pangkat dua:</b> 5² = 5 × 5 = 25. <b>Akar kuadrat</b> kebalikannya: √144 = 12 karena 12 × 12 = 144.</p>`,
c:{q:'Hitunglah 48 : 6 + 3 × (10 − 4)',s:['Kerjakan kurung dulu: 10 − 4 = 6. Soal menjadi 48 : 6 + 3 × 6.','Kerjakan bagi dan kali: 48 : 6 = 8 dan 3 × 6 = 18.','Terakhir tambah: 8 + 18 = 26.','Jawaban: <b>26</b>']}},
{id:'pecahan',j:'Pecahan, Desimal & Persen',
m:`<p><b>Menjumlah/mengurang pecahan</b> berpenyebut beda: samakan penyebut dengan KPK-nya.</p>
<p><b>Mengalikan:</b> pembilang × pembilang, penyebut × penyebut. <b>Membagi:</b> kalikan dengan kebalikan pecahan pembagi.</p>
<div class="box"><b>Mengubah bentuk:</b><br>Desimal → pecahan: 0,75 = 75/100 = 3/4<br>Pecahan → persen: 3/4 = 75%<br>Persen dari bilangan: 40% dari 250 = 40/100 × 250 = 100</div>`,
c:{q:'Hitunglah 3/4 + 2/3',s:['Cari KPK dari 4 dan 3, yaitu 12.','Ubah: 3/4 = 9/12 dan 2/3 = 8/12.','Jumlahkan pembilang: 9 + 8 = 17, jadi 17/12.','Ubah ke campuran: 17/12 = <b>1 5/12</b>']}},
{id:'desimal',j:'Desimal & Persen',
m:`<p><b>Desimal:</b> koma memisahkan bagian utuh dan pecahan. 0,1 = 1/10 dan 0,01 = 1/100.</p>
<ul><li>Menjumlah dan mengurang: <b>sejajarkan koma</b> dulu.</li><li>Mengalikan: kalikan seperti bilangan bulat, lalu banyak angka di belakang koma hasil = jumlah angka di belakang koma kedua bilangan (0,6 × 0,15 = 0,09).</li></ul>
<div class="box"><b>Persen</b> = per seratus. 25% = 25/100 = 0,25 = 1/4.<br>Persen dari bilangan: p% × n. Contoh: 40% dari 250 = 100.<br><b>Diskon bertingkat</b> dihitung satu per satu, diskon kedua dari harga yang sudah turun.</div>`,
c:{q:'Harga sepatu Rp200.000 didiskon 20%, lalu diskon tambahan 10% dari harga setelah diskon pertama. Berapa harga akhir?',s:['Diskon pertama: 20% × 200.000 = 40.000, harga menjadi 160.000.','Diskon kedua: 10% × 160.000 = 16.000.','Harga akhir: 160.000 − 16.000 = <b>Rp144.000</b>.','Ingat: ini bukan diskon 30% (yang hasilnya Rp140.000).']}},
{id:'kpk',j:'KPK & FPB',
m:`<p><b>KPK</b> (Kelipatan Persekutuan Terkecil): kelipatan sama terkecil dari dua bilangan atau lebih. Dipakai untuk soal yang <i>terjadi bersamaan lagi</i> (lampu menyala, jadwal berulang).</p>
<p><b>FPB</b> (Faktor Persekutuan Terbesar): faktor sama terbesar. Dipakai untuk soal <i>membagi sama banyak</i> (membuat kantong, kelompok).</p>
<div class="box"><b>Cara pohon faktor:</b><br>12 = 2 × 2 × 3 = 2² × 3<br>18 = 2 × 3 × 3 = 2 × 3²<br>KPK: ambil semua faktor, pangkat <b>terbesar</b>. FPB: faktor sama, pangkat <b>terkecil</b>.</div>`,
c:{q:'Tentukan KPK dan FPB dari 12 dan 18.',s:['Faktorkan: 12 = 2² × 3 dan 18 = 2 × 3².','KPK: ambil pangkat terbesar, 2² × 3² = 4 × 9 = <b>36</b>.','FPB: ambil pangkat terkecil, 2 × 3 = <b>6</b>.','Cek: 6 × 36 = 216 dan 12 × 18 = 216. Cocok!']}},
{id:'satuan',j:'Satuan Baku',
m:`<p><b>Panjang:</b> km, hm, dam, m, dm, cm, mm. Turun satu tingkat dikali 10, naik satu tingkat dibagi 10. 1 km = 1.000 m, 1 m = 100 cm.</p>
<p><b>Berat:</b> 1 ton = 1.000 kg, 1 kuintal = 100 kg, 1 kg = 1.000 gram.</p>
<p><b>Volume:</b> 1 liter = 1.000 ml = 1 dm³ = 1.000 cm³. 1 m³ = 1.000 liter.</p>
<p><b>Waktu:</b> 1 jam = 60 menit, 1 menit = 60 detik, 1 hari = 24 jam.</p>
<div class="box">Mengubah ke satuan yang <b>lebih kecil</b>: kalikan. Ke satuan yang <b>lebih besar</b>: bagi.</div>`,
c:{q:'Ubah 2,5 km ke meter dan 3,5 liter ke cm³.',s:['1 km = 1.000 m, satuan lebih kecil jadi dikali: 2,5 × 1.000 = <b>2.500 m</b>.','1 liter = 1.000 cm³, maka 3,5 × 1.000 = <b>3.500 cm³</b>.']}},
{id:'bangun',j:'Bangun Datar & Bangun Ruang',
m:`<ul><li>Persegi panjang: Luas = p × l, Keliling = 2 × (p + l)</li><li>Segitiga: Luas = ½ × alas × tinggi</li><li>Lingkaran: Luas = π × r × r, Keliling = π × d. (π = 22/7 jika r kelipatan 7, atau 3,14)</li><li>Kubus: Volume = s × s × s, Luas permukaan = 6 × s × s</li><li>Balok: Volume = p × l × t</li></ul>
<div class="box">Ingat satuan: luas memakai <b>cm²</b>, volume memakai <b>cm³</b>. Jari-jari (r) adalah setengah diameter (d).</div>`,
c:{q:'Sebuah balok berukuran panjang 8 cm, lebar 5 cm, tinggi 4 cm. Berapa volumenya?',s:['Rumus balok: V = p × l × t.','Masukkan angka: V = 8 × 5 × 4.','8 × 5 = 40, lalu 40 × 4 = 160.','Jawaban: <b>160 cm³</b>']}},
{id:'kecepatan',j:'Kecepatan, Skala & Perbandingan',
m:`<p><b>Kecepatan</b> = jarak : waktu. Jarak = kecepatan × waktu. Waktu = jarak : kecepatan.</p>
<p><b>Skala</b> = jarak pada peta : jarak sebenarnya. Skala 1 : 500.000 artinya 1 cm di peta = 500.000 cm = 5 km sebenarnya.</p>
<div class="box"><b>Perbandingan:</b> jika a : b = 3 : 5 dan jumlahnya 40, jumlah bagian = 8. Satu bagian = 40 : 8 = 5. Maka a = 15 dan b = 25.</div>`,
c:{q:'Mobil melaju 90 km/jam selama 2,5 jam. Berapa jarak yang ditempuh?',s:['Rumus: jarak = kecepatan × waktu.','Masukkan angka: 90 × 2,5.','90 × 2 = 180 dan 90 × 0,5 = 45.','180 + 45 = <b>225 km</b>']}},
{id:'data',j:'Pengolahan Data',
m:`<ul><li><b>Rata-rata (mean)</b> = jumlah seluruh data : banyak data.</li><li><b>Modus</b> = data yang paling sering muncul.</li><li><b>Median</b> = nilai tengah setelah data <b>diurutkan</b> dari kecil ke besar.</li></ul>
<div class="box">Jika banyak data genap, median = rata-rata dua nilai di tengah.</div>`,
c:{q:'Nilai 5 siswa: 7, 8, 6, 9, 10. Tentukan rata-rata, modus, dan median.',s:['Jumlah data: 7 + 8 + 6 + 9 + 10 = 40. Rata-rata = 40 : 5 = <b>8</b>.','Tidak ada nilai yang muncul berulang, jadi <b>tidak ada modus</b>.','Urutkan: 6, 7, 8, 9, 10. Nilai tengah (ke-3) adalah <b>8</b>.']}}
];
