// Isi halaman makna logo, diambil dari dokumen Logo Guidelines BEM UHN.
import lambang from '../assets/logo/lambang.png'
import lambangAtas from '../assets/logo/lambang-atas.png'
import lambangBawah from '../assets/logo/lambang-bawah.png'
import cincin from '../assets/logo/cincin.png'
import teksHarkat from '../assets/logo/teks-harkat-negeri.png'
import teksBem from '../assets/logo/teks-badan-eksekutif.png'
import lencana from '../assets/logo/lencana.png'
import lingkaran from '../assets/logo/lingkaran.png'
import lockupH from '../assets/logo/lockup-horizontal.png'
import lockupV from '../assets/logo/lockup-vertikal.png'
import bemUhn from '../assets/logo/bem-uhn.png'

export const INTRO =
  'Logo BEM Universitas Harkat Negeri yang bertema futuristik merepresentasikan ambisi untuk menjadi organisasi yang inovatif, berpandangan maju, dan siap menghadapi tantangan di masa depan. Penggunaan desain yang ramping dan bentuk diagonal melambangkan kemampuan untuk berpikir out-of-the-box dan mendorong ide-ide baru di kalangan mahasiswa.'

export const KATA_KUNCI = ['Futuristik', 'Inovatif', 'Berpandangan maju', 'Out-of-the-box']

// Lambang dipecah dua lapisan (kanvas sama) supaya satu bagian bisa disorot.
export const LAMBANG = { semua: lambang, atas: lambangAtas, bawah: lambangBawah }

// fokus: bagian lambang yang disorot ('atas' | 'bawah' | 'semua'). Tanpa fokus, tampil `gambar`.
export const ANATOMI = [
  { id: 'uhn', judul: 'Lambang UHN', fokus: 'atas',
    teks: 'Logo Universitas Harkat Negeri (UHN) melambangkan organisasi mahasiswa (ormawa). Badan Eksekutif Mahasiswa (BEM) adalah organisasi resmi yang dinaungi oleh UHN.' },
  { id: 'tangan', judul: 'Tangan yang Mengadah', fokus: 'bawah',
    teks: 'Melambangkan keterbukaan BEM Universitas Harkat Negeri dalam menerima aspirasi mahasiswa, sekaligus wadah untuk menyumbangkan semangat kreativitas dan berprestasi. Hal ini sejalan dengan Visi dan Misi BEM Universitas Harkat Negeri.' },
  { id: 'seimbang', judul: 'Keseimbangan', fokus: 'semua',
    teks: 'Melambangkan keseimbangan BEM sebagai wadah untuk menyalurkan dan memperjuangkan aspirasi mahasiswa tanpa membeda-bedakan satu sama lain.' },
  { id: 'lingkaran', judul: 'Lingkaran', gambar: cincin,
    teks: 'Lingkaran tidak memiliki awal maupun akhir. Ia melambangkan kesatuan, kebersamaan, dan harmoni, juga keabadian dan keberlanjutan: siklus yang terus berputar, konsistensi, serta komitmen jangka panjang. Lingkaran dianggap sebagai bentuk yang melindungi dan menyatukan, sehingga memberi kesan aman, utuh, dan terpercaya.' },
  { id: 'harkat', judul: 'Tulisan “HARKAT NEGERI”', gambar: teksHarkat,
    teks: 'Menegaskan identitas, legitimasi, dan otoritas lembaga pendidikan tinggi, sekaligus kredibilitas dan profesionalisme sebagai lembaga akademik. Tipografinya tegas, klasik, namun modern, mencerminkan kebijaksanaan, kemajuan, integritas, dan semangat inovasi.' },
  { id: 'bem', judul: 'Tulisan “BADAN EKSEKUTIF MAHASISWA”', gambar: teksBem,
    teks: 'Bukan sekadar nama, tetapi simbol kepemimpinan, keterwakilan, dan peran eksekutif mahasiswa dalam mengelola aspirasi dan kegiatan kampus. Penempatan dan gaya huruf dirancang untuk menegaskan kewibawaan, profesionalisme, dan kedekatan dengan mahasiswa.' },
]

export const VARIASI = [
  { judul: 'Lencana lengkap', gambar: lencana },
  { judul: 'Lambang dalam lingkaran', gambar: lingkaran },
  { judul: 'Lambang', gambar: lambang },
  { judul: 'Susunan horizontal', gambar: lockupH, lebar: true },
  { judul: 'Susunan vertikal', gambar: lockupV },
  { judul: 'Singkatan', gambar: bemUhn, lebar: true },
]

export const WARNA = [
  { nama: 'Dark Red', hex: '#590E16', rgb: '89, 14, 22', cmyk: '37%, 94%, 80%, 58%', hsb: '352°, 83%, 34%', terang: false,
    teks: 'Melambangkan keberanian dan kekuatan dengan nuansa yang lebih matang dan terkendali dibandingkan merah terang: semangat yang stabil, tekad yang kokoh, serta keteguhan dalam mengambil keputusan. Juga mencerminkan kemewahan, kehormatan, dan prestise. Dipilih untuk merepresentasikan kepemimpinan, integritas, dan semangat juang yang berkelas dan berkarakter kuat.' },
  { nama: 'Cream', hex: '#EADBC4', rgb: '234, 219, 196', cmyk: '0%, 6%, 16%, 8%', hsb: '36°, 16%, 92%', terang: true,
    teks: 'Melambangkan ketenangan, kelembutan, dan kesederhanaan. Nuansanya yang hangat memberi kesan nyaman, elegan, dan bersahaja, serta merepresentasikan kestabilan, kebersihan, dan kesan natural.' },
]

export const TIPOGRAFI = [
  { nama: 'Poppins Light', kelas: 'font-light' },
  { nama: 'Poppins Medium', kelas: 'font-medium' },
  { nama: 'Poppins Semi Bold', kelas: 'font-semibold' },
]

// Isi makna logo kabinet di sini (satu kalimat per poin). Selama kosong, tampil pesan sementara.
export const KABINET = { poin: [] }
