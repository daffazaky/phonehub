let jumlahItem = 0;

function tambahKeranjang(namaHP) {
  jumlahItem = jumlahItem + 1;
  document.getElementById("keranjang-info").innerText = "🛒 " + jumlahItem + " item";
  alert(namaHP + " berhasil ditambahkan ke keranjang!");
}