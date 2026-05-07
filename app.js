// ===================================================
// MR GORUWALA AGRO — app.js
// ===================================================
// The cow photos come from ONE image file: cows.jpg
// It's a 5-column x 3-row grid of 15 cows.
// We use CSS to "crop" each cow out of the grid.
// ===================================================

const WA_NUMBER = "8801859534208";

// Grid layout: 5 cols x 3 rows = 15 cows
// col: 0-4 (left to right), row: 0-2 (top to bottom)
const cattle = [
  { id:1,  name:"Black Bull",         col:0, row:0, category:"large",  breed:"Local Deshi",    weight:"22+ মণ",  desc:"Big, healthy black bull. Excellent build.",      status:"available" },
  { id:2,  name:"Spotted White Bull", col:1, row:0, category:"large",  breed:"Sahiwal Cross",  weight:"18 মণ",   desc:"Spotted white & black coat. Very calm.",         status:"available" },
  { id:3,  name:"Dalmatian Bull",     col:2, row:0, category:"large",  breed:"Sahiwal Mix",    weight:"20 মণ",   desc:"Unique spotted pattern. Strong & healthy.",     status:"available" },
  { id:4,  name:"Cream Bull",         col:3, row:0, category:"medium", breed:"Deshi Cross",    weight:"14 মণ",   desc:"Light cream colored. Good weight, healthy.",    status:"available" },
  { id:5,  name:"Fawn Bull",          col:4, row:0, category:"medium", breed:"Deshi",          weight:"12 মণ",   desc:"Fawn colored, well-fed and active.",            status:"available" },
  { id:6,  name:"White Cow",          col:0, row:1, category:"medium", breed:"Local White",    weight:"11 মণ",   desc:"Pure white, gentle temperament.",               status:"available" },
  { id:7,  name:"Light Deshi Cow",    col:1, row:1, category:"small",  breed:"Deshi",          weight:"8 মণ",    desc:"Light colored deshi cow. Great for Qurbani.",   status:"available" },
  { id:8,  name:"Goat",               col:2, row:1, category:"goat",   breed:"Black Bengal",   weight:"—",       desc:"Healthy Black Bengal goat. Vet certified.",     status:"available" },
  { id:9,  name:"Brown Bull",         col:3, row:1, category:"large",  breed:"Brahman Mix",    weight:"19 মণ",   desc:"Solid brown, muscular build. Top quality.",     status:"available" },
  { id:10, name:"Dark Brown Bull",    col:4, row:1, category:"large",  breed:"Deshi Cross",    weight:"17 মণ",   desc:"Dark brown coat, strong and healthy.",          status:"available" },
  { id:11, name:"Red-Brown Cow",      col:0, row:2, category:"medium", breed:"Deshi",          weight:"13 মণ",   desc:"Reddish brown, healthy & well-nourished.",      status:"available" },
  { id:12, name:"Dark Bull",          col:1, row:2, category:"large",  breed:"Shahiwal Mix",   weight:"21 মণ",   desc:"Deep dark coat, large frame, premium bull.",    status:"available" },
  { id:13, name:"Tan Bull",           col:2, row:2, category:"medium", breed:"Deshi Cross",    weight:"15 মণ",   desc:"Tan colored, calm and easy to handle.",         status:"available" },
  { id:14, name:"Ginger Cow",         col:3, row:2, category:"small",  breed:"Deshi",          weight:"9 মণ",    desc:"Ginger colored small cow, perfect size.",       status:"available" },
  { id:15, name:"Cream Cow",          col:4, row:2, category:"small",  breed:"Local Deshi",    weight:"7 মণ",    desc:"Light cream, healthy small cow for Qurbani.",   status:"available" },
];

// ===== RENDER CATTLE =====
function renderCattle(filter = "all") {
  const grid = document.getElementById("cattle-grid");
  grid.innerHTML = "";

  const list = filter === "all" ? cattle : cattle.filter(c => c.category === filter);

  if (list.length === 0) {
    grid.innerHTML = `<p style="text-align:center;color:#999;grid-column:1/-1;padding:40px 0">No cattle in this category right now.</p>`;
    return;
  }

  list.forEach((cow, i) => {
    const tagClass = cow.status === "sold" ? "tag-sold" : cow.status === "booked" ? "tag-booked" : "tag-available";
    const tagLabel = cow.status === "sold" ? "Sold Out" : cow.status === "booked" ? "Booked" : "Available";

    const waMsg = `Assalamu Alaikum! I'm interested in: ${cow.name} (${cow.weight}). Please share price and details. I found you on your website.`;
    const waLink = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(waMsg)}`;
    const callLink = `tel:01859534208`;

    // CSS crop: image is 5 cols x 3 rows
    // Each cell = 20% wide, 33.33% tall of the full image
    const xPct = cow.col * 20;
    const yPct = cow.row * 33.333;

    const card = document.createElement("div");
    card.className = "cattle-card";
    card.style.animationDelay = `${i * 0.05}s`;
    card.innerHTML = `
      <div class="cattle-img-wrap" id="imgwrap-${cow.id}">
        <img src="cows.jpg" alt="${cow.name}" 
             style="width:500%; height:300%; 
                    left:-${xPct * 5}%; top:-${yPct * 3}%;
                    object-fit:cover;"
             onerror="this.parentElement.innerHTML='<div style=\\'display:flex;align-items:center;justify-content:center;height:100%;font-size:4rem;\\'>🐄</div>'"
        />
      </div>
      <div class="cattle-body">
        <span class="cattle-tag ${tagClass}">${tagLabel}</span>
        <h3 class="cattle-name">${cow.name}</h3>
        <div class="cattle-details">
          ⚖️ Est. Weight: ${cow.weight}<br/>
          🐄 Breed: ${cow.breed}<br/>
          📝 ${cow.desc}
        </div>
        <div class="cattle-price">💰 Call / WhatsApp for Price</div>
        ${cow.status === "available" ? `
          <div style="display:flex;gap:8px;">
            <a href="${callLink}" class="btn-call" style="flex:1;">📞 Call</a>
            <a href="${waLink}" target="_blank" class="btn-call" style="flex:1;background:#25d366;">💬 WhatsApp</a>
          </div>
        ` : `<button class="btn-call sold-btn">${tagLabel}</button>`}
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
  const name = document.getElementById("fname").value;
  const phone = document.getElementById("fphone").value;
  const interest = document.getElementById("finterest").value || "Not specified";
  const message = document.getElementById("fmessage").value || "No extra message";

  const text = `Assalamu Alaikum! New inquiry from website:\n\n👤 Name: ${name}\n📞 Phone: ${phone}\n🐄 Interested in: ${interest}\n💬 Message: ${message}`;
  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, "_blank");
  this.reset();
});

// ===== HAMBURGER =====
document.getElementById("hamburger").addEventListener("click", () => {
  document.getElementById("nav-links").classList.toggle("open");
});

// ===== INIT =====
renderCattle();
