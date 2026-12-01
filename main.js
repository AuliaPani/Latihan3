// komputer memilih angka acak dari 1 sampai 100let
let angkarahasia  = Math.floor(Math.random() * 100) + 1.
let percobaan = 0

function cektebakan() {
  // ambil angka tebakan dari kotak teks input 
  let tebakan = Number(document.getElementById('input-tebakan'). value )
  
  // tekas pesan hasil tebakan
  let pesan = document.getElementById('pesan-hasil')
  
  //tambah jumblah percobaan tebakan 
  percobaan = percobaan + 1
  
// menampilkan jumblah percobaan 
document.getElementById('teks-percobaan'). innerText = percobaan

// logika perbandigan angka rahasia dan angka tebakan
if (tebakan == angkarahasia) {
  // tebakan cocok,tampilkan pesan bahwa tebakan benar 
  pesan.innerText = " 🥳TEBAKAN BENAR"
  
  
} else if (tebakan > angkarahasia) {
  //tebakan lebih besar,tampilan pesan bahwa tebakan terlalu besar 
  pesan.innerText = "TERLALU BESAR! coba turunkan.!"
  } else {
  //tebakan lebih kecil ,tampilkan pesan bahwa tebakan terlalu kecil 
  pesan.innerText = "TERLALU KECIL! coba naikan." 
  
}
}