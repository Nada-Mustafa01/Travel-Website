const trips = [
  { id: 1, title: 'Ancient Wonders of Giza', city: 'Giza', duration: '1 Day', price: 120, image: 'images/giza.jpg', alt: 'The Great Pyramids of Giza' },
  { id: 6, title: 'Grand Egyptian Museum Experience', city: 'Giza', duration: '1 Day', price: 140, image: 'images/gem.jpg', alt: 'The Grand Egyptian Museum' },
  { id: 2, title: 'Luxor Temple & Valley of Kings', city: 'Luxor', duration: '3 Days / 2 Nights', price: 380, image: 'images/luxor.jpg', alt: 'Ancient temples in Luxor' },
  { id: 3, title: 'Nubian Heritage & Philae Tour', city: 'Aswan', duration: '2 Days / 1 Night', price: 260, image: 'images/aswan.jpg', alt: 'Nile scenery in Aswan' },
  { id: 4, title: 'Red Sea Diving & Ras Mohammed', city: 'Sharm El Sheikh', duration: '4 Days / 3 Nights', price: 450, image: 'images/sharm.jpg', alt: 'The Red Sea near Sharm El Sheikh' },
  { id: 5, title: 'Giftun Island & Coral Escape', city: 'Hurghada', duration: '3 Days / 2 Nights', price: 310, image: 'images/hurghada.jpg', alt: 'A beach in Hurghada' }
];

const form = document.getElementById('booking-form');
const tripSelect = document.getElementById('trip-select');
const travelersInput = document.getElementById('travelers');
const departureInput = document.getElementById('departure-date');
const totalPrice = document.getElementById('total-price');
const priceNote = document.getElementById('price-note');
const tripImage = document.getElementById('trip-image');
const tripTitle = document.getElementById('preview-title');
const tripMeta = document.getElementById('trip-meta');
const pricePerPerson = document.getElementById('price-per-person');
const formMessage = document.getElementById('form-message');

function selectedTrip() {
  return trips.find((trip) => String(trip.id) === tripSelect.value);
}

function formatPrice(amount) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount);
}

function updateSummary() {
  const trip = selectedTrip();
  const travelers = Math.max(1, Math.min(12, Number(travelersInput.value) || 1));
  travelersInput.value = travelers;

  if (!trip) {
    totalPrice.textContent = '—';
    priceNote.textContent = 'Choose a trip to see the price';
    pricePerPerson.textContent = '—';
    tripTitle.textContent = 'A trip worth remembering';
    tripMeta.textContent = 'Pick a trip to see its destination and duration.';
    return;
  }

  totalPrice.textContent = formatPrice(trip.price * travelers);
  priceNote.textContent = `${formatPrice(trip.price)} × ${travelers} ${travelers === 1 ? 'person' : 'people'}`;
  pricePerPerson.textContent = formatPrice(trip.price);
  tripTitle.textContent = trip.title;
  tripMeta.textContent = `${trip.city} · ${trip.duration}`;
  tripImage.src = trip.image;
  tripImage.alt = trip.alt;
}

function setMinimumDate() {
  const today = new Date();
  const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  departureInput.min = localDate;
}

function loadRequestedTrip() {
  const params = new URLSearchParams(window.location.search);
  const queryTitle = params.get('trip');
  let requestedTitle = trips.some((trip) => trip.title === queryTitle) ? queryTitle : null;

  if (!requestedTitle) {
    try {
      const storedTrip = JSON.parse(localStorage.getItem('selectedTrip') || 'null');
      if (storedTrip && typeof storedTrip.title === 'string') requestedTitle = storedTrip.title;
    } catch {
      // Ignore invalid saved selection and use the empty state.
    }
  }

  const trip = trips.find((item) => item.title === requestedTitle);
  if (trip) tripSelect.value = String(trip.id);
}

document.getElementById('decrease-travelers').addEventListener('click', () => {
  travelersInput.value = Math.max(1, (Number(travelersInput.value) || 1) - 1);
  updateSummary();
});

document.getElementById('increase-travelers').addEventListener('click', () => {
  travelersInput.value = Math.min(12, (Number(travelersInput.value) || 1) + 1);
  updateSummary();
});

tripSelect.addEventListener('change', updateSummary);
travelersInput.addEventListener('input', updateSummary);

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const trip = selectedTrip();
  if (!trip) {
    tripSelect.focus();
    return;
  }

  const travelers = Number(travelersInput.value);
  const name = document.getElementById('customer-name').value.trim();
  formMessage.textContent = `Thanks, ${name}. Your ${trip.title} booking details for ${travelers} ${travelers === 1 ? 'person are' : 'people are'} ready for review. This demo does not send the information to a booking service.`;
  formMessage.hidden = false;
  formMessage.focus();
});

setMinimumDate();
loadRequestedTrip();
updateSummary();
