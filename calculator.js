


//element html id
var inputGram = document.getElementById("emas-gram");
var tombol = document.getElementById("hitung");
var hasil = document.getElementById("hasil");
var historyList = document.getElementById("history");

// Array untuk menampung data zakat
var zakatHistory = [];//teks riwayat, masuk ke localstorage

// TODO: Isi dengan nilai harga emas/gram rumahan (misal: 1100000)
var hargaEmasRupiah = 1100000;//menyimpan harga emas pergram

// Fungsi untuk menampilkan daftar riwayat ke halaman
function tampilkan() {
  historyList.innerHTML = "";  // Kosongkan isi daftar riwayat 

  for (var i = 0; i < zakatHistory.length; i++) {// Buat elemen <li> baru untuk menampung teks riwayat
    var li = document.createElement("li");
    li.className = "history";
    li.innerHTML = zakatHistory[i];// isi teks dengan data dari array
    historyList.appendChild(li); // tambahkan ke daftar <ul> di HTML
  }
}

// Fungsi untuk memuat data dari localStorage
function muatHistory() {//
  var data = localStorage.getItem("zakatHistory");//ambil data dr localstorage
  if (data !== null) {//ngecek ad null atau ngk
    zakatHistory = JSON.parse(data);//mengembalikan array/object berdasarkan string json
  }
  tampilkan();
}

// Fungsi untuk menyimpan hasil ke localStorage dan update tampilan
function simpanHistory(text) {
  zakatHistory.unshift(text); // Tambah item baru ke depan ya mas
  if (zakatHistory.length > 10) {
    zakatHistory.pop(); //hpus trakhir klo lebih
  }// Maks 10 data terakhir ya mas

  localStorage.setItem("zakatHistory", JSON.stringify(zakatHistory));
  tampilkan();
}

// ketika tombol diklik, hitung zakat
tombol.addEventListener("click", function () {
  var emas = parseFloat(inputGram.value);//ubbah input jadi desimal
  var nisab = 85;//ini adlalah batas minimalny

  if (isNaN(emas) || emas <= 0) {   
    hasil.textContent = "aduh mas kosong inii!!!";
    return;//hentikan fungsi jika input  tidak valid

  }if (emas < nisab) {//jika jumlah emsa kurang
    hasil.textContent = "maaf mas belum wajib yaaa!!!"
    simpanHistory(`Emas ${emas} gram = maaf mas belum wajib yaaa!!!`);
  
  } else {
    var zakatGram = emas * 0.025;
    var zakatRupiah = zakatGram * hargaEmasRupiah;//hitung zakat dalam rupiah

    //menampilkan hasil ke layar
    hasil.textContent =
      "Wajib zakat " + zakatGram + " gram (sekitar Rp " + zakatRupiah + ")";//tampilkan hasil ke layar

    simpanHistory(
      "Emas " + emas + " gram = Zakat " + zakatGram + " gr (Rp " + zakatRupiah + ")"//simpan hasil ke riwayat history
    );
  }

  // TODO: Kosongkan inputGram setelah proses
  inputGram.value = "";//agar siap digunakan lagi
});

// Panggil muatHistory agar data tampil saat halaman dibuka
// muatHistory()