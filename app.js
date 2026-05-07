// ===== CATTLE DATA =====
// To add more cows, just copy one object and change the details!
const cattleData = [
  {
    id: 1,
    name: "Black Bull #1",
    category: "large",
    weight: "28 মণ (1050 kg)",
    age: "4 Years",
    breed: "Sahiwal Mix",
    price: "৳ 1,85,000",
    status: "available", // "available", "booked", "sold"
    emoji: "🐂"
  },
  {
    id: 2,
    name: "Red Cow #2",
    category: "medium",
    weight: "15 মণ (560 kg)",
    age: "3 Years",
    breed: "Deshi",
    price: "৳ 90,000",
    status: "available",
    emoji: "🐄"
  },
  {
    id: 3,
    name: "White Bull #3",
    category: "large",
    weight: "24 মণ (900 kg)",
    age: "4 Years",
    breed: "Friesian Mix",
    price: "৳ 1,55,000",
    status: "booked",
    emoji: "🐂"
  },
  {
    id: 4,
    name: "Brown Cow #4",
    category: "small",
    weight: "8 মণ (300 kg)",
    age: "2 Years",
    breed: "Deshi",
    price: "৳ 55,000",
    status: "available",
    emoji: "🐄"
  },
  {
    id: 5,
    name: "Large Bull #5",
    category: "large",
    weight: "32 মণ (1200 kg)",
    age: "5 Years",
    breed: "Hariana",
    price: "৳ 2,20,000",
    status: "available",
    emoji: "🐃"
  },
  {
    id: 6,
    name: "Medium Cow #6",
    category: "medium",
    weight: "12 মণ (450 kg)",
    age: "3 Years",
    breed: "Deshi Cross",
    price: "৳ 72,000",
    status: "sold",
    emoji: "🐄"
  },
  {
    id: 7,
    name: "Small Cow #7",
    category: "small",
    weight: "7 মণ (262 kg)",
    age: "2 Years",
    breed: "Deshi",
    price: "৳ 45,000",
    status: "available",
    emoji: "🐄"
  },
  {
    id: 8,
    name: "Big Bull #8",
    category: "large",
    weight: "26 মণ (975 kg)",
    age: "4 Years",
    breed: "Brahman Mix",
    price: "৳ 1,70,000",
    status: "available",
    emoji: "🐂"
  }
];

// ===== PHONE NUMBER — CHANGE THIS =====
const WHATSAPP_NUMBER = "8801XXXXXXXXX"; // Replace with your real WhatsApp number

// ===== RENDER CATTLE CARDS =====
function renderCattle(filter = "all") {
  const grid = document.getElementById("cattle-grid");
  grid.innerHTML = "";

  const filtered = filter === "all"
    ? cattleData
    : cattleData.filter(c => c.category === filter);

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="text-align:center;color:#999;grid-column:1/-1;padding:40px">No cattle found in this category.</p>`;
    return;
  }

  filtered.forEach(cow => {
    const statusLabel =
      cow.status === "sold" ? "Sold Out" :
      cow.status === "booked" ? "Booked" : "Available";

    const tagClass =
      cow.status === "sold" ? "sold" :
      cow.status === "booked" ? "booked" : "";

    const btnClass = cow.status !== "available" ? "disabled" : "";
    const waMsg = `Hello! I'm interested in booking ${cow.name} (${cow.price}). Please provide more details.`;
    const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waMsg)}`;

    const card = document.createElement("div");
    card.className = "cattle-card";
    card.innerHTML = `
      <div class="cattle-img">${cow.emoji}</div>
      <div class="cattle-body">
        <span class="cattle-tag ${tagClass}">${statusLabel}</span>
        <h3 class="cattle-name">${cow.name}</h3>
        <div class="cattle-details">
          ⚖️ Weight: ${cow.weight}<br/>
          🎂 Age: ${cow.age}<br/>
          🐄 Breed: ${cow.breed}
        </div>
        <div class="cattle-price">${cow.price} <span>/ negotiable</span></div>
        ${cow.status === "available"
          ? `<a href="${waLink}" target="_blank" class="btn-book">📲 Book via WhatsApp</a>`
          : `<button class="btn-book disabled">${statusLabel}</button>`
        }
      </div>
    `;
    grid.appendChild(card);
  });
}

// ===== FILTER BUTTONS =====
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderCattle(btn.dataset.filter);
  });
});

// ===== CONTACT FORM =====
document.getElementById("contact-form").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const interest = document.getElementById("interest").value;
  const message = document.getElementById("message").value;

  // Send via WhatsApp
  const waText = `New Inquiry from Website!\n\nName: ${name}\nPhone: ${phone}\nInterested in: ${interest || "Not specified"}\nMessage: ${message || "No message"}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`, "_blank");

  // Show success
  document.getElementById("form-success").style.display = "block";
  this.reset();
  setTimeout(() => {
    document.getElementById("form-success").style.display = "none";
  }, 4000);
});

// ===== HAMBURGER MENU (Mobile) =====
document.getElementById("hamburger").addEventListener("click", () => {
  const links = document.querySelector(".nav-links");
  if (links.style.display === "flex") {
    links.style.display = "none";
  } else {
    links.style.display = "flex";
    links.style.flexDirection = "column";
    links.style.position = "absolute";
    links.style.top = "70px";
    links.style.right = "5%";
    links.style.background = "#0f1f12";
    links.style.padding = "16px 24px";
    links.style.borderRadius = "12px";
    links.style.gap = "14px";
    links.style.boxShadow = "0 8px 24px rgba(0,0,0,0.3)";
  }
});

// ===== INIT =====
renderCattle();
