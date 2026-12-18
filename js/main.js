// 1. Telefonda menuyu acip kapatir
function menuAc() {
  var menu = document.getElementById("anaMenu");
  if (menu) {
    menu.classList.toggle("acik");
  }
}

// 2. Calismalarim sayfasinda kategoriye gore kart gosterir
function filtrele(kategori, buton) {
  var kartlar = document.querySelectorAll(".proje-kart");
  var butonlar = document.querySelectorAll(".filtre-btn");

  for (var i = 0; i < butonlar.length; i++) {
    butonlar[i].classList.remove("aktif");
  }
  buton.classList.add("aktif");

  for (var j = 0; j < kartlar.length; j++) {
    var kart = kartlar[j];
    if (kategori === "hepsi" || kart.getAttribute("data-kategori") === kategori) {
      kart.style.display = "block";
    } else {
      kart.style.display = "none";
    }
  }
}

// 3. Iletisim formunu kontrol eder
function formKontrol() {
  var ad = document.getElementById("ad").value.trim();
  var email = document.getElementById("email").value.trim();
  var mesaj = document.getElementById("mesaj").value.trim();
  var kutu = document.getElementById("formMesaj");

  if (ad === "") {
    kutu.className = "form-mesaj hata";
    kutu.textContent = "Lütfen ad soyad yazın.";
    return false;
  }

  if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
    kutu.className = "form-mesaj hata";
    kutu.textContent = "Geçerli bir e-posta adresi yazın.";
    return false;
  }

  if (mesaj.length < 10) {
    kutu.className = "form-mesaj hata";
    kutu.textContent = "Mesaj en az 10 karakter olmalı.";
    return false;
  }

  kutu.className = "form-mesaj basarili";
  kutu.textContent = "Teşekkürler " + ad + ", mesajınız alındı.";
  document.getElementById("iletisimForm").reset();
  return false;
}
