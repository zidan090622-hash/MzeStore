function login() {
  const name = document.getElementById("username").value;
  if (!name) return alert("Masukkan nama dulu");
  document.getElementById("userName").innerText = name;
  document.getElementById("loginBox").style.display = "none";
  document.getElementById("website").classList.remove("hidden");
}

document.getElementById("orderForm").addEventListener("submit", function(e){
  e.preventDefault();

  const produk = document.getElementById("produk").value;
  const catatan = document.getElementById("catatan").value;
  const harga = document.getElementById("harga").value;

  if (harga < 10000) {
    alert("Minimal nego harga 10.000");
    return;
  }

  const pesan = `Pesan Jasa:
Produk: ${produk}
Catatan: ${catatan}
Harga: ${harga}`;

  window.open(`https://wa.me/6281216814560?text=${encodeURIComponent(pesan)}`);
});


/* ====== TAMBAHAN ANIMASI SCROLL (AMAN) ====== */
const animItems = document.querySelectorAll("section, .jasa-card");

window.addEventListener("scroll", () => {
  animItems.forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 80) {
      el.style.opacity = 1;
      el.style.transform = "translateY(0)";
    }
  });
});

animItems.forEach(el => {
  el.style.opacity = 0;
  el.style.transform = "translateY(25px)";
  el.style.transition = "all 0.6s ease";
});
