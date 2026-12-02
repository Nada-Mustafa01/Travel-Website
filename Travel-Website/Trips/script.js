// 1. بيانات الرحلات (تقدري تزودي أو تعدلي الصور والأسعار براحتك)
const tripsData = [
  {
    id: 1,
    title: "Ancient Wonders of Giza",
    city: "Giza",
    duration: "1 Day",
    price: 120,
    rating: "4.9",
    image: "image/giza.jpg",
    description: "Explore the Great Pyramids of Giza, the Sphinx, and the Grand Egyptian Museum with an expert Egyptologist.",
    itinerary: [
      "Morning pickup from your hotel in Cairo/Giza",
      "Guided tour of Khufu, Khafre, and Menkaure Pyramids",
      "Visit the Great Sphinx & Valley Temple",
      "Traditional Egyptian lunch & Museum visit"
    ],
    included: ["Private A/C transport", "Professional tour guide", "Lunch", "Entrance tickets"]
  },
  {
  id: 6,
  title: "Grand Egyptian Museum Experience",
  city: "Giza",
  duration: "1 Day",
  price: 140,
  rating: "4.9",
  image: "image/gem.jpg",
  description: "Discover the treasures of Tutankhamun, the Grand Staircase, and ancient Egyptian galleries at the Grand Egyptian Museum.",
  itinerary: [
    "Morning pickup from your hotel in Cairo or Giza",
    "Guided tour of the Grand Staircase and main galleries",
    "Explore the Tutankhamun collection and royal artifacts",
    "Free time at the museum shops & return transfer"
  ],
  included: [
    "Private A/C transport",
    "Licensed Egyptologist guide",
    "Museum entrance assistance"
  ]
},
  {
    id: 2,
    title: "Luxor Temple & Valley of Kings",
    city: "Luxor",
    duration: "3 Days / 2 Nights",
    price: 380,
    rating: "4.8",
    image: "image/luxor.jpg",
    description: "Step back into ancient Thebes with visits to Karnak Temple, Hatshepsut Temple, and royal tombs.",
    itinerary: [
      "Day 1: East Bank — Karnak & Luxor Temples",
      "Day 2: West Bank — Valley of the Kings & Hatshepsut Temple",
      "Day 3: Optional sunrise hot air balloon & departure"
    ],
    included: ["4-star hotel stay", "Breakfast & dinner", "All transfers", "Egyptologist guide"]
  },
  {
    id: 3,
    title: "Nubian Heritage & Philae Tour",
    city: "Aswan",
    duration: "2 Days / 1 Night",
    price: 260,
    rating: "4.9",
    image: "image/aswan.jpg",
    description: "Sail the Nile on a traditional felucca, visit Philae Temple, and experience colorful Nubian culture.",
    itinerary: [
      "Day 1: High Dam, Unfinished Obelisk & Philae Temple",
      "Day 2: Felucca boat ride to a traditional Nubian Village"
    ],
    included: ["Nile-view hotel", "Felucca ride", "Guided tours", "Breakfast"]
  },
  {
    id: 4,
    title: "Red Sea Diving & Ras Mohammed",
    city: "Sharm El Sheikh",
    duration: "4 Days / 3 Nights",
    price: 450,
    rating: "4.7",
    image: "image/sharm.jpg",
    description: "Discover vibrant coral reefs, crystal-clear waters, and desert safari adventures in South Sinai.",
    itinerary: [
      "Day 1: Arrival & Naama Bay evening walk",
      "Day 2: Yacht snorkeling trip to Ras Mohammed National Park",
      "Day 3: Desert quad biking & Bedouin dinner",
      "Day 4: Free beach time & departure"
    ],
    included: ["Beach resort stay", "Snorkeling gear", "Yacht lunch", "Airport transfers"]
  },
  {
    id: 5,
    title: "Giftun Island & Coral Escape",
    city: "Hurghada",
    duration: "3 Days / 2 Nights",
    price: 310,
    rating: "4.8",
    image: "image/hurghada.jpg",
    description: "Relax on white sandy beaches and swim alongside dolphins in the Red Sea.",
    itinerary: [
      "Day 1: Resort check-in & Hurghada Marina tour",
      "Day 2: Full-day boat trip to Giftun Island",
      "Day 3: Leisure morning & return"
    ],
    included: ["All-inclusive resort", "Boat cruise", "Snorkeling stops", "Transfers"]
  }
];

const tripsContainer = document.getElementById("trips-container");
const filterButtons = document.querySelectorAll(".filter-btn");
const modal = document.getElementById("trip-modal");
const closeModalBtn = document.getElementById("close-modal");

// 2. دالة عرض الكروت في الصفحة
function renderTrips(trips) {
  tripsContainer.innerHTML = "";

  trips.forEach((trip) => {
    const card = document.createElement("div");
    card.classList.add("trip-card");
    card.innerHTML = `
      <div class="card-img-wrapper">
        <img src="${trip.image}" alt="${trip.title}" decoding="async" />
        <span class="duration-badge">${trip.duration}</span>
      </div>
      <div class="card-body">
        <span class="card-city">${trip.city}</span>
        <h3 class="card-title">${trip.title}</h3>
        <p class="card-desc">${trip.description}</p>
        <div class="card-meta">
          <span class="rating">★ ${trip.rating}</span>
          <div class="price">$${trip.price} <span>/ person</span></div>
        </div>
        <div class="card-actions">
          <button class="btn-outline" onclick="openModal(${trip.id})">View Details</button>
          <button class="btn-primary" onclick="bookTrip(${trip.id})">Book Now</button>
        </div>
      </div> 
     `;

    tripsContainer.appendChild(card);
  });
}

// 3. تشغيل أزرار الفلترة
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const selectedCity = btn.getAttribute("data-city");
    if (selectedCity === "All") {
      renderTrips(tripsData);
    } else {
      const filtered = tripsData.filter((trip) => trip.city === selectedCity);
      renderTrips(filtered);
    }
  });
});

// 4. فتح نافذة التفاصيل (Modal)
function openModal(tripId) {
  const trip = tripsData.find((t) => t.id === tripId);
  if (!trip) return;

  document.getElementById("modal-img").src = trip.image;
  document.getElementById("modal-city").textContent = trip.city;
  document.getElementById("modal-title").textContent = trip.title;
  document.getElementById("modal-duration").textContent =` Duration: ${trip.duration} | Rating: ★ ${trip.rating}`;
  document.getElementById("modal-desc").textContent = trip.description;
  document.getElementById("modal-price").textContent =` $${trip.price} / person`;

  const itineraryList = document.getElementById("modal-itinerary");
  itineraryList.innerHTML = trip.itinerary.map((item) => `<li>${item}</li>`).join("");

  const includedList = document.getElementById("modal-included");
  includedList.innerHTML = trip.included.map((item) => `<li>${item}</li>`).join("");

  document.getElementById("modal-book-btn").onclick = () => bookTrip(trip.id);

  modal.classList.add("show");
}

// قفل الـ Modal
closeModalBtn.addEventListener("click", () => modal.classList.remove("show"));
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.remove("show");
});

// 5. الانتقال لصفحة Booking مع بيانات الرحلة
function bookTrip(tripId) {
  const trip = tripsData.find((t) => t.id === tripId);
  if (!trip) return;

  // حفظ الرحلة في localStorage عشان زميلتك تقدر تقرأها في Booking
  localStorage.setItem("selectedTrip", JSON.stringify(trip));

  // وكمان نبعتها في الـ URL كـ Query Parameters
  window.location.href = `../Booking/index.html?trip=${encodeURIComponent(trip.title)}&price=${trip.price}`;
}

// تشغيل العرض أول ما الصفحة تفتح
renderTrips(tripsData);