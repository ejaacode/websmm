// ================= TAB =================
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');
const indicator = document.querySelector('.tab-indicator');

tabBtns.forEach((btn, index) => {
    btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));
        btn.classList.add('active');
        tabContents[index].classList.add('active');
        indicator.style.left = index * 50 + '%';
    });
});

// ================= DATA LAYANAN =================
const services = { /* SAMA PERSIS */
  instagram: {
      "Followers No Garansi": [
      { name: "Followers no garansi Termurah - Maks: 500K - Old Account - Low Drop - NR (Rp. 13K per 1000)", price: 11 },
      { name: "Followers no garansi PROVIDER - Old Quality - Maks: 100K - NR (Rp. 18K per 1000)", price: 18 },
      { name: "Followers no garansi - Maks: 1M - Mix Quality - Superinstan - Recomended - NR (Rp. 20K per 1000)", price: 20 },
      { name: "Followers no garansi - Maks: 500K - Real People + post - Low Drop - PROVIDER - NR (Rp. 25K per 1000)", price: 25 },
      { name: "Followers no garansi High Quality - Maks: 5M - Less Drop - Superfast - NR (Rp. 29K per 1000)", price: 29 },
      { name: "Followers no garansi High Quality - 98% Real people + Post - PROVIDER - NR (Rp. 35K per 1000)", price: 35 }
      ],
      "Followers Bergaransi": [
      { name: "Followers bergaransi termurah - Maks: 20K - LOW QUALIYY - Bisa Refill (30H) - Superinstan (Rp. 13K per 1000)", price: 13 },
      { name: "Followers bergaransi - Maks: 10M - Old Quality + Post - Superinstan - Bisa Refill (30H) (Rp. 16K per 1000)", price: 16 },
      { name: "Followers bergaransi Real Quality - Maks: 100K - superinstan - Bisa refill (30H) (Rp. 20K per 1000)", price: 20 },
      { name: "Followers bergaransi Recommended - Real Quality - Maks: 10M - Superinstan - Bisa refill (30H) (Rp. 22K per 1000)", price: 22 },
      { name: "Followers bergaransi Old Quality - Maks: 10M - 15 Post - Less Drop - Superinstan - Bisa Refill (30H) (Rp. 29K per 1000)", price: 29 },
      { name: "Followers bergaransi High Quality - Maks: 1M - Less Drop - Bisa Refill (360H) (Rp. 43K per 1000)", price: 43 },
      { name: "Followers bergaransi High Quality - Maks: 50K - Real acc + Post - Superinstan - bisa refill (30H) (Rp. 57K per 1000)", price: 57 },
      { name: "Followers Terbaik - Super Premium Quality - Anti Turun 99% - SuperFast - Bisa Refill (30H) (Rp. 999K per 1000)", price: 999 }
      ],
      "Followers Instagram Recommended": [
      { name: "Followers Super murah - Maks: 1M - Real Quality + Post - Low Drop - NR (Rp. 10K per 1000)", price: 10 },
      { name: "Followers Recommended - Maks: 100K - Old Quality + Post - Low Drop - Superinstan - NR (Rp. 13K per 1000)", price: 13 },
      { name: "Followers S-1 - Maks: 100K - Old Quality - Super instan - bisa refill (25H) (Rp. 16K per 100)", price: 16 },
      { name: "Followers Real Quality - Maks: 100K - Low Drop - NR (Rp. 21K per 1000)", price: 21 },
      { name: "Followers High Quality - NR - SuperInstan - Less Drop (Rp. 23K per 1000)", price: 23 },
      { name: "Followers Real Quality - Maks: 100K - Low Drop - Superinstan - bisa refill (90H) (Rp. 26K per 1000)", price: 26 },
      { name: "Followers S-2 Old Quality - Maks: 1M - SuperInstan - Low Drop - NR (Rp. 38K per 1000)", price: 38 },
      { name: "Followers Real Quality - 85% akun asli - Maks: 3M - Low Drop - Bisa refill (90H) - SuperInstan (Rp. 50K per 1000)", price: 50 },
      { name: "Followers Super High Quality - Maks: 10M - Akun Old + ada postingan - Less Drop - bisa refill (365H) - SuperInstan (Rp. 155K per 1000)", price: 155 }
      ]
  },
  tiktok: {
      "Followers TikTok Bergaransi": [
      { name: "Followers High Quality + Profil picture - Maks: 5M - Superinstan - bisa refill (30H) (Rp. 25K per 1000)", price: 25 },
      { name: "Followers Real Active - Low Drop - Maks: 1M - Bisa refill (30H) - Superinstan (Rp. 26K per 1000)", price: 26 },
      { name: "Followwrs Emergency - High Quality - Maks: 1M - Bisa Refill (365H) - Superinstan (Rp. 27K per 1000)", price: 27 },
      { name: "Followers High Quality - Maks: 100K - Low Drop - Bisa Refill (Lifetime) - Superinstan (Rp. 29K per 1000)", price: 29 },
      { name: "Followers High Quality + 85% Akun Real - Maks: 10M - Less Drop - bisa refill (30H) - Ultrainstan (Rp. 32K per 1000)", price: 32 },
      { name: "Followers PROVIDER - High Quality - Maks: 500K - Low Drop - bisa refill (20H) (Rp. 35K per 1000)", price: 35 },
      { name: "Followers Real Akun - Maks: 1M - InstanStart - bisa refill (7H) (Rp. 40K per 1000)", price: 40 },
      { name: "Followers Best Quality - Maks: 10M - SuperFast - Lessdrop - bisa refill (30H) (Rp. 83K per 1000)", price: 83 },
      { name: "Followers Best Quality - Maks: 5K - Bisa Refill (30H) - Less drop (Awet) (Rp. 95K per 1000)", price: 95 }
      ],
      "Followers TikTok Recommended": [
      { name: "Followers TikTok Recommended - ALWAYS WORKING - Maks: 1M - High Quality - Bisa Refill (360H) - Emergency - Superinstan (Rp. 27K per 1000)", price: 27 }
      ]
  }
};

// ================= FORMAT RUPIAH =================
function formatRupiah(angka) {
    return angka.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// ================= ELEMENT =================
const appSelect = document.getElementById('appSelect');
const categorySelect = document.getElementById('categorySelect');
const serviceSelect = document.getElementById('serviceSelect');
const quantity = document.getElementById('quantity');
const price = document.getElementById('price');
const username = document.getElementById('username');
const orderBtn = document.getElementById('orderBtn');

// ================= AUTO @ USERNAME =================
username.addEventListener('input', () => {
    let val = username.value;
    if (val.startsWith('http://') || val.startsWith('https://')) return;
    let cursorPos = username.selectionStart;
    val = val.replace(/@+/g, '');
    if (val.length > 0) {
        username.value = '@' + val;
        username.setSelectionRange(cursorPos + 1, cursorPos + 1);
    } else username.value = '';
});

// ================= STATE =================
let selectedApp = "";
let selectedCategory = "";
let selectedService = null;

// ================= DROPDOWN =================
function closeAllDropdown() {
    document.querySelectorAll('.custom-select').forEach(d => d.classList.remove('active'));
}
document.addEventListener('click', closeAllDropdown);

document.querySelectorAll('.custom-select .select-box').forEach(box => {
    box.addEventListener('click', e => {
        e.stopPropagation();
        closeAllDropdown();
        box.parentElement.classList.toggle('active');
    });
});

// ================= PILIH APLIKASI =================
appSelect.querySelectorAll('.option').forEach(opt => {
    opt.addEventListener('click', () => {
        selectedApp = opt.dataset.value;
        appSelect.querySelector('.select-box').innerHTML =
            `<img src="${selectedApp}.png"><span>${opt.textContent}</span>`;
        selectedCategory = "";
        selectedService = null;
        price.value = "";
        categorySelect.querySelector('.select-box').textContent = "Pilih Kategori";
        serviceSelect.querySelector('.select-box').textContent = "Pilih Layanan";
        categorySelect.querySelector('.select-options').innerHTML = "";
        serviceSelect.querySelector('.select-options').innerHTML = "";
        Object.keys(services[selectedApp]).forEach(cat => {
            categorySelect.querySelector('.select-options').innerHTML +=
                `<div class="option" data-value="${cat}"><img src="${selectedApp}.png"><span>${cat}</span></div>`;
        });
    });
});

// ================= PILIH KATEGORI =================
categorySelect.querySelector('.select-options').addEventListener('click', e => {
    const opt = e.target.closest('.option');
    if (!opt) return;
    selectedCategory = opt.dataset.value;
    categorySelect.querySelector('.select-box').innerHTML =
        `<img src="${selectedApp}.png"><span>${opt.textContent}</span>`;
    serviceSelect.querySelector('.select-options').innerHTML = "";
    serviceSelect.querySelector('.select-box').textContent = "Pilih Layanan";
    services[selectedApp][selectedCategory].forEach((srv, i) => {
        serviceSelect.querySelector('.select-options').innerHTML +=
            `<div class="option" data-index="${i}"><img src="${selectedApp}.png"><span>${srv.name}</span></div>`;
    });
});

// ================= PILIH LAYANAN =================
serviceSelect.querySelector('.select-options').addEventListener('click', e => {
    const opt = e.target.closest('.option');
    if (!opt) return;
    selectedService = services[selectedApp][selectedCategory][opt.dataset.index];
    serviceSelect.querySelector('.select-box').innerHTML =
        `<img src="${selectedApp}.png"><span>${selectedService.name}</span>`;
    hitungHarga();
});

// ================= HITUNG HARGA =================
function hitungHarga() {
    if (!selectedService || !quantity.value) return price.value = "";
    const total = quantity.value * selectedService.price;
    price.value = "Rp. " + formatRupiah(total);
}
quantity.addEventListener('input', hitungHarga);

// ================= KONFIRMASI FIX (ANTI MUNCUL LAGI) =================
const confirmSheet = document.getElementById('confirmSheet');
const confirmDetail = document.getElementById('confirmDetail');
const cancelConfirm = document.getElementById('cancelConfirm');
const sendWa = document.getElementById('sendWa');

let waMessage = "";
let isModalOpen = false;
let modalLock = false;

function openModal() {
    confirmSheet.classList.add('show');
    isModalOpen = true;
}

function closeModal() {
    confirmSheet.classList.remove('show');
    isModalOpen = false;
    modalLock = true;
    setTimeout(() => modalLock = false, 400);
}

orderBtn.addEventListener('click', (e) => {
    if (modalLock || isModalOpen) return;
    if (!selectedService || !username.value || !quantity.value) return;

    waMessage =
`Hai admin lannefy.id, mau konfirmasi pesanan nih!

- Aplikasi = ${selectedApp}
- Username = ${username.value}
- Layanan = ${selectedService.name}
- Kuantitas = ${quantity.value}
- Total = ${price.value}`;

    confirmDetail.innerHTML = `
      <p><b>Aplikasi:</b> ${selectedApp}</p>
      <p><b>Username:</b> ${username.value}</p>
      <p><b>Layanan:</b> ${selectedService.name}</p>
      <p><b>Kuantitas:</b> ${quantity.value}</p>
      <p><b>Total:</b> ${price.value}</p>
    `;

    openModal();
});

cancelConfirm.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    closeModal();
});

confirmSheet.addEventListener('click', (e) => {
    if (e.target === confirmSheet) closeModal();
});

sendWa.addEventListener('click', () => {
    window.open(`https://wa.me/6283894934396?text=${encodeURIComponent(waMessage)}`);
});