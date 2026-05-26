/* ============================================================
   SEARCH PAGE JAVASCRIPT
   Real room data with Unsplash photos + full filter logic
   ============================================================ */

const ROOMS = [
  {
    id: 1,
    title: 'Furnished PG for Boys',
    location: 'Gomti Nagar, Lucknow',
    price: 7500,
    type: 'pg',
    gender: 'boys',
    rating: 4.8,
    reviews: 32,
    amenities: ['wifi','meals','ac','cctv'],
    amenityLabels: ['📶 WiFi','🍽 Meals','❄️ AC','📹 CCTV'],
    colleges: ['aktu','bbau'],
    desc: 'Spacious fully-furnished PG in the prime Gomti Nagar locality. Just 2 km from AKTU campus. Includes high-speed WiFi, 3 meals daily, 24-hr security, and a dedicated study room. Well-maintained common areas with CCTV surveillance on all floors.',
    images: [
      'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=860&h=400&fit=crop',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=860&h=400&fit=crop',
      'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=860&h=400&fit=crop',
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=860&h=400&fit=crop',
    ],
    owner: 'Ramesh Gupta',
    ownerInit: 'RG',
    available: 'June 2025',
    deposit: 15000,
  },
  {
    id: 2,
    title: 'Girls Hostel — Premium',
    location: 'Hazratganj, Lucknow',
    price: 9000,
    type: 'hostel',
    gender: 'girls',
    rating: 4.9,
    reviews: 56,
    amenities: ['wifi','ac','cctv','parking','meals'],
    amenityLabels: ['📶 WiFi','❄️ AC','📹 CCTV','🚗 Parking','🍽 Meals'],
    colleges: ['lu','amity'],
    desc: 'Premium girls-only hostel in the heart of Hazratganj. Fully secure with 24-hour female warden, CCTV on every floor, biometric entry, and a vibrant student community. Walking distance to Lucknow University. Homely atmosphere with all modern comforts.',
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=860&h=400&fit=crop',
      'https://images.unsplash.com/photo-1556020685-ae41abfc9365?w=860&h=400&fit=crop',
      'https://images.unsplash.com/photo-1523755231516-e43fd2e8dca5?w=860&h=400&fit=crop',
      'https://images.unsplash.com/photo-1630699144641-4d660654f1d0?w=860&h=400&fit=crop',
    ],
    owner: 'Sunita Verma',
    ownerInit: 'SV',
    available: 'Immediately',
    deposit: 18000,
  },
  {
    id: 3,
    title: 'Modern Studio Apartment',
    location: 'Aliganj, Lucknow',
    price: 11000,
    type: 'studio',
    gender: 'all',
    rating: 4.3,
    reviews: 18,
    amenities: ['wifi','powerbackup','laundry','ac'],
    amenityLabels: ['📶 WiFi','⚡ Power Backup','👕 Laundry','❄️ AC'],
    colleges: ['bbau','amity'],
    desc: 'Contemporary self-contained studio apartment in Aliganj, perfect for students who value privacy. Fully equipped kitchenette, high-speed fiber internet, and 24-hour power backup. Near Amity University and BBAU. Ideal for postgraduate and working students.',
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=860&h=400&fit=crop',
      'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=860&h=400&fit=crop',
      'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=860&h=400&fit=crop',
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=860&h=400&fit=crop',
    ],
    owner: 'Anil Srivastava',
    ownerInit: 'AS',
    available: 'July 2025',
    deposit: 22000,
  },
  {
    id: 4,
    title: 'Budget PG Near BBAU',
    location: 'Lucknow University Road',
    price: 4500,
    type: 'pg',
    gender: 'boys',
    rating: 4.0,
    reviews: 41,
    amenities: ['wifi','powerbackup'],
    amenityLabels: ['📶 WiFi','⚡ Power Backup'],
    colleges: ['bbau','lu'],
    desc: 'Affordable and clean PG accommodation just 500m from BBAU main gate. Perfect for first-year students on a tight budget. Basic amenities, clean rooms, and a friendly landlord. Multiple students from top colleges already living here.',
    images: [
      'https://images.unsplash.com/photo-1561049933-c8fbef47b329?w=860&h=400&fit=crop',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=860&h=400&fit=crop',
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=860&h=400&fit=crop',
      'https://images.unsplash.com/photo-1556020685-ae41abfc9365?w=860&h=400&fit=crop',
    ],
    owner: 'Mohan Lal',
    ownerInit: 'ML',
    available: 'Immediately',
    deposit: 9000,
  },
  {
    id: 5,
    title: 'Luxury Girls PG with Meals',
    location: 'Indira Nagar, Lucknow',
    price: 12000,
    type: 'pg',
    gender: 'girls',
    rating: 4.9,
    reviews: 73,
    amenities: ['wifi','meals','ac','gym','cctv','parking'],
    amenityLabels: ['📶 WiFi','🍽 Meals','❄️ AC','🏋️ Gym','📹 CCTV','🚗 Parking'],
    colleges: ['amity','aktu'],
    desc: 'The most premium girls PG in Lucknow, located in the upscale Indira Nagar area. Offers 3 wholesome meals daily, AC rooms, attached bathrooms, gym access, and a rooftop recreation area. Strict security with biometric access. Near Amity University.',
    images: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=860&h=400&fit=crop',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=860&h=400&fit=crop',
      'https://images.unsplash.com/photo-1556020685-ae41abfc9365?w=860&h=400&fit=crop',
      'https://images.unsplash.com/photo-1523755231516-e43fd2e8dca5?w=860&h=400&fit=crop',
    ],
    owner: 'Priya Nanda',
    ownerInit: 'PN',
    available: 'June 2025',
    deposit: 24000,
  },
  {
    id: 6,
    title: 'Co-living Space — Modern',
    location: 'Mahanagar, Lucknow',
    price: 8500,
    type: 'hostel',
    gender: 'all',
    rating: 4.4,
    reviews: 29,
    amenities: ['wifi','ac','laundry','powerbackup'],
    amenityLabels: ['📶 WiFi','❄️ AC','👕 Laundry','⚡ Power Backup'],
    colleges: ['aktu','lu'],
    desc: 'Modern co-living space designed for students and young professionals. High-speed fiber WiFi, AC rooms, common lounge, Netflix TV, and a lively community of students from 10+ colleges. Located in Mahanagar with easy metro and auto access.',
    images: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=860&h=400&fit=crop',
      'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=860&h=400&fit=crop',
      'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=860&h=400&fit=crop',
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=860&h=400&fit=crop',
    ],
    owner: 'Vikram Singh',
    ownerInit: 'VS',
    available: 'Immediately',
    deposit: 17000,
  },
  {
    id: 7,
    title: 'Single AC Room — Private',
    location: 'Rajajipuram, Lucknow',
    price: 6000,
    type: 'studio',
    gender: 'all',
    rating: 4.2,
    reviews: 15,
    amenities: ['wifi','ac','powerbackup'],
    amenityLabels: ['📶 WiFi','❄️ AC','⚡ Power Backup'],
    colleges: ['lu','aktu'],
    desc: 'A clean single private room with attached bathroom and AC. Perfect for students who want complete privacy without spending a lot. RO water, power backup, and easy access to local markets. Landlord lives on-site for quick issue resolution.',
    images: [
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=860&h=400&fit=crop',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=860&h=400&fit=crop',
      'https://images.unsplash.com/photo-1561049933-c8fbef47b329?w=860&h=400&fit=crop',
      'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=860&h=400&fit=crop',
    ],
    owner: 'Deepak Sharma',
    ownerInit: 'DS',
    available: 'Immediately',
    deposit: 12000,
  },
  {
    id: 8,
    title: 'Boys Hostel with Mess',
    location: 'Aminabad, Lucknow',
    price: 5500,
    type: 'hostel',
    gender: 'boys',
    rating: 4.1,
    reviews: 38,
    amenities: ['wifi','meals','gym','powerbackup','cctv'],
    amenityLabels: ['📶 WiFi','🍽 Mess','🏋️ Gym','⚡ Power Backup','📹 CCTV'],
    colleges: ['lu','bbau'],
    desc: 'Well-established boys hostel in the busy Aminabad area. In-house mess serves hygienic and wholesome food three times a day. Gym facility, study room, and fast WiFi included. 24-hour warden and CCTV for security. Close to Lucknow University.',
    images: [
      'https://images.unsplash.com/photo-1523755231516-e43fd2e8dca5?w=860&h=400&fit=crop',
      'https://images.unsplash.com/photo-1561049933-c8fbef47b329?w=860&h=400&fit=crop',
      'https://images.unsplash.com/photo-1556020685-ae41abfc9365?w=860&h=400&fit=crop',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=860&h=400&fit=crop',
    ],
    owner: 'Arvind Kumar',
    ownerInit: 'AK',
    available: 'July 2025',
    deposit: 11000,
  },
  {
    id: 9,
    title: 'Fully Furnished Shared Flat',
    location: 'Vikas Nagar, Lucknow',
    price: 5000,
    type: 'shared',
    gender: 'boys',
    rating: 3.9,
    reviews: 22,
    amenities: ['wifi','laundry','powerbackup'],
    amenityLabels: ['📶 WiFi','👕 Laundry','⚡ Power Backup'],
    colleges: ['aktu','lu'],
    desc: 'Affordable 3-bedroom shared flat. Each student gets their own room in a fully furnished apartment with shared kitchen, drawing room, and bathrooms. Great for students who want the freedom of a flat at an affordable price.',
    images: [
      'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=860&h=400&fit=crop',
      'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=860&h=400&fit=crop',
      'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=860&h=400&fit=crop',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=860&h=400&fit=crop',
    ],
    owner: 'Rahul Verma',
    ownerInit: 'RV',
    available: 'June 2025',
    deposit: 10000,
  },
  {
    id: 10,
    title: 'Girls PG near Amity',
    location: 'Sector 125, Lucknow',
    price: 7000,
    type: 'pg',
    gender: 'girls',
    rating: 4.6,
    reviews: 44,
    amenities: ['wifi','meals','cctv','ac'],
    amenityLabels: ['📶 WiFi','🍽 Meals','📹 CCTV','❄️ AC'],
    colleges: ['amity'],
    desc: 'Comfortable girls PG just 200 metres from Amity University gate. Highly popular among Amity students. Includes 2 meals daily (breakfast + dinner), 24-hr hot water, AC in all rooms, and strict no-boys policy for maximum safety.',
    images: [
      'https://images.unsplash.com/photo-1630699144641-4d660654f1d0?w=860&h=400&fit=crop',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=860&h=400&fit=crop',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=860&h=400&fit=crop',
      'https://images.unsplash.com/photo-1556020685-ae41abfc9365?w=860&h=400&fit=crop',
    ],
    owner: 'Kavita Singh',
    ownerInit: 'KS',
    available: 'Immediately',
    deposit: 14000,
  },
];

let currentView = 'grid';
let minRating = 0;
let quickFilter = 'all';
let likedRooms = new Set();
let activeRoom = null;

// ─── INIT ───────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  applyFilters();
});

// ─── STAR HELPER ────────────────────────────────────────────
function stars(r) {
  const full = Math.floor(r);
  const half = r % 1 >= 0.5 ? 1 : 0;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(5 - full - half);
}

// ─── BADGE CONFIG ───────────────────────────────────────────
function badgeClass(type) {
  return { pg: 'badge-pg', hostel: 'badge-hostel', studio: 'badge-studio', shared: 'badge-shared' }[type] || 'badge-pg';
}
function badgeLabel(type) {
  return { pg: 'PG', hostel: 'Hostel', studio: 'Studio', shared: 'Shared' }[type] || type;
}

// ─── RENDER CARD ────────────────────────────────────────────
function renderCard(r) {
  const liked = likedRooms.has(r.id);
  return `
  <div class="room-card" onclick="openRoomDetail(${r.id})">
    <div class="rc-img-wrap">
      <img src="${r.images[0]}" alt="${r.title}" class="rc-img-main" loading="lazy"
           onerror="this.src='https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=400&h=220&fit=crop'">
      <span class="rc-badge ${badgeClass(r.type)}">${badgeLabel(r.type)}</span>
      <button class="rc-fav ${liked ? 'liked' : ''}"
        onclick="event.stopPropagation(); toggleLike(${r.id}, this)">
        <i class="${liked ? 'fas' : 'far'} fa-heart"></i>
      </button>
    </div>
    <div class="rc-body">
      <div class="rc-loc"><i class="fas fa-map-marker-alt"></i> ${r.location}</div>
      <h3>${r.title}</h3>
      <div class="rc-rating">
        <span class="rc-stars">${stars(r.rating)}</span>
        <span style="font-weight:600;color:#0f172a">${r.rating}</span>
        <span class="rc-rev">(${r.reviews} reviews)</span>
      </div>
      <div class="rc-amenities">
        ${r.amenityLabels.slice(0, 4).map(a => `<span>${a}</span>`).join('')}
        ${r.amenityLabels.length > 4 ? `<span>+${r.amenityLabels.length - 4} more</span>` : ''}
      </div>
      <div class="rc-footer">
        <span class="rc-price">₹${r.price.toLocaleString('en-IN')}<small>/mo</small></span>
        <button class="btn-view-room">View Room</button>
      </div>
    </div>
  </div>`;
}

// ─── APPLY FILTERS ──────────────────────────────────────────
function applyFilters() {
  const query = (document.getElementById('main-search')?.value || '').toLowerCase().trim();
  const minPrice = parseInt(document.getElementById('price-min')?.value || 2000);
  const maxPrice = parseInt(document.getElementById('price-max')?.value || 20000);
  const checkedTypes = [...document.querySelectorAll('.rtype:checked')].map(e => e.value);
  const gender = document.querySelector('input[name=gender]:checked')?.value || 'all';
  const checkedAmen = [...document.querySelectorAll('.amen:checked')].map(e => e.value);
  const checkedColleges = [...document.querySelectorAll('.college:checked')].map(e => e.value);
  const sortVal = document.querySelector('.sort-select')?.value || 'relevant';

  let results = ROOMS.filter(r => {
    // Quick filter
    if (quickFilter !== 'all') {
      if (quickFilter === 'pg' && r.type !== 'pg') return false;
      if (quickFilter === 'hostel' && r.type !== 'hostel') return false;
      if (quickFilter === 'studio' && r.type !== 'studio') return false;
      if (quickFilter === 'girls' && r.gender !== 'girls') return false;
      if (quickFilter === 'boys' && r.gender !== 'boys') return false;
      if (quickFilter === 'ac' && !r.amenities.includes('ac')) return false;
      if (quickFilter === 'meals' && !r.amenities.includes('meals')) return false;
    }
    // Search query
    if (query && !r.title.toLowerCase().includes(query) && !r.location.toLowerCase().includes(query)) return false;
    // Price
    if (r.price < minPrice || r.price > maxPrice) return false;
    // Type checkboxes
    if (checkedTypes.length > 0 && !checkedTypes.includes(r.type)) return false;
    // Gender
    if (gender !== 'all' && r.gender !== 'all' && r.gender !== gender) return false;
    // Amenities
    if (checkedAmen.length > 0 && !checkedAmen.every(a => r.amenities.includes(a))) return false;
    // Colleges
    if (checkedColleges.length > 0 && !checkedColleges.some(c => r.colleges.includes(c))) return false;
    // Rating
    if (r.rating < minRating) return false;
    return true;
  });

  // Sort
  if (sortVal === 'price-low') results.sort((a, b) => a.price - b.price);
  else if (sortVal === 'price-high') results.sort((a, b) => b.price - a.price);
  else if (sortVal === 'rating') results.sort((a, b) => b.rating - a.rating);
  else if (sortVal === 'newest') results.sort((a, b) => b.id - a.id);

  const grid = document.getElementById('rooms-grid');
  const noRes = document.getElementById('no-results');
  const countEl = document.getElementById('result-count');

  if (results.length === 0) {
    grid.innerHTML = '';
    noRes.classList.remove('hidden');
    countEl.innerHTML = '<span style="color:#ef4444">0 rooms found</span>';
  } else {
    noRes.classList.add('hidden');
    grid.innerHTML = results.map(r => renderCard(r)).join('');
    countEl.innerHTML = `Showing <span style="color:var(--primary);font-weight:700">${results.length}</span> room${results.length !== 1 ? 's' : ''}`;
  }
}

// ─── QUICK FILTER ───────────────────────────────────────────
function setQuick(btn, filter) {
  document.querySelectorAll('.qf').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  quickFilter = filter;
  applyFilters();
}

// ─── PRICE RANGE ────────────────────────────────────────────
function updatePriceRange() {
  let min = parseInt(document.getElementById('price-min').value);
  let max = parseInt(document.getElementById('price-max').value);
  if (min > max) { const t = min; min = max; max = t; }
  document.getElementById('price-min-lbl').textContent = min.toLocaleString('en-IN');
  document.getElementById('price-max-lbl').textContent = max.toLocaleString('en-IN');
  applyFilters();
}

// ─── RATING FILTER ──────────────────────────────────────────
function setRating(val, btn) {
  document.querySelectorAll('.rf-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  minRating = val;
  applyFilters();
}

// ─── RESET ──────────────────────────────────────────────────
function resetFilters() {
  document.getElementById('main-search').value = '';
  document.getElementById('price-min').value = 2000;
  document.getElementById('price-max').value = 20000;
  document.getElementById('price-min-lbl').textContent = '2,000';
  document.getElementById('price-max-lbl').textContent = '20,000';
  document.querySelectorAll('.rtype, .amen, .college').forEach(el => el.checked = false);
  document.querySelectorAll('input[name=gender]')[0].checked = true;
  document.querySelectorAll('.qf')[0].click();
  document.querySelectorAll('.rf-btn')[0].click();
  minRating = 0;
  quickFilter = 'all';
  applyFilters();
  showToast('Filters reset', 'info');
}

// ─── VIEW TOGGLE ────────────────────────────────────────────
function setView(view, btn) {
  currentView = view;
  document.querySelectorAll('.vt-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const grid = document.getElementById('rooms-grid');
  if (view === 'list') grid.classList.add('list-view');
  else grid.classList.remove('list-view');
}

// ─── LIKE / WISHLIST ────────────────────────────────────────
function toggleLike(id, btn) {
  if (likedRooms.has(id)) {
    likedRooms.delete(id);
    btn.innerHTML = '<i class="far fa-heart"></i>';
    btn.classList.remove('liked');
    showToast('Removed from wishlist', 'info');
  } else {
    likedRooms.add(id);
    btn.innerHTML = '<i class="fas fa-heart"></i>';
    btn.classList.add('liked');
    showToast('Saved to wishlist ❤️', 'success');
  }
}

// ─── ROOM DETAIL MODAL ──────────────────────────────────────
function openRoomDetail(id) {
  const r = ROOMS.find(x => x.id === id);
  if (!r) return;
  activeRoom = r;

  const content = document.getElementById('room-modal-content');
  content.innerHTML = `
    <div class="rmd-gallery">
      <img src="${r.images[0]}" alt="${r.title}" class="rmd-main-img" id="rmd-main-img"
           onerror="this.src='https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=860&h=340&fit=crop'">
    </div>
    <div class="rmd-thumbs">
      ${r.images.map((img, i) => `
        <img src="${img}" alt="Room photo ${i+1}" class="rmd-thumb ${i===0?'active':''}"
             onclick="switchImg('${img}', this)"
             onerror="this.style.display='none'">
      `).join('')}
    </div>
    <div class="rmd-body">
      <div class="rmd-top">
        <div>
          <h2>${r.title}</h2>
          <div class="rmd-meta">
            <span><i class="fas fa-map-marker-alt" style="color:var(--primary)"></i> ${r.location}</span>
            <span><i class="fas fa-user-friends" style="color:var(--primary)"></i> ${r.gender === 'all' ? 'All Genders' : r.gender === 'girls' ? 'Girls Only' : 'Boys Only'}</span>
            <span><i class="fas fa-home" style="color:var(--primary)"></i> ${r.type.charAt(0).toUpperCase() + r.type.slice(1)}</span>
            <span><i class="fas fa-calendar" style="color:var(--primary)"></i> Available: ${r.available}</span>
          </div>
        </div>
        <div class="rmd-price-box">
          <div class="rmd-price">₹${r.price.toLocaleString('en-IN')}<small>/mo</small></div>
          <div class="rmd-rating-big"><span style="color:#f59e0b">★</span> ${r.rating} <span style="font-size:12px;color:var(--text-muted);font-weight:400">(${r.reviews} reviews)</span></div>
          <div style="font-size:11px;color:var(--text-muted);margin-top:4px">Security deposit: ₹${r.deposit.toLocaleString('en-IN')}</div>
        </div>
      </div>

      <div class="rmd-section">
        <h4>About This Room</h4>
        <p>${r.desc}</p>
      </div>

      <div class="rmd-section">
        <h4>Amenities & Features</h4>
        <div class="rmd-amenities-grid">
          ${r.amenityLabels.map(a => {
            const iconMap = {'📶 WiFi':'fa-wifi','🍽 Meals':'fa-utensils','❄️ AC':'fa-snowflake','📹 CCTV':'fa-video','🚗 Parking':'fa-car','👕 Laundry':'fa-tshirt','🏋️ Gym':'fa-dumbbell','⚡ Power Backup':'fa-bolt'};
            const icon = Object.entries(iconMap).find(([k]) => a.startsWith(k.split(' ')[0]))?.[1] || 'fa-check-circle';
            return `<div class="rmd-amen-item"><i class="fas ${icon}"></i><span>${a.split(' ').slice(1).join(' ')}</span></div>`;
          }).join('')}
          <div class="rmd-amen-item"><i class="fas fa-tint"></i><span>RO Water</span></div>
          <div class="rmd-amen-item"><i class="fas fa-broom"></i><span>Daily Cleaning</span></div>
          <div class="rmd-amen-item"><i class="fas fa-lock"></i><span>24hr Security</span></div>
        </div>
      </div>

      <div class="rmd-section">
        <h4>Nearby Colleges</h4>
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          ${r.colleges.map(c => {
            const names = {bbau:'BBAU',aktu:'AKTU/UPTU',lu:'Lucknow University',amity:'Amity University'};
            return `<span style="padding:6px 14px;background:var(--primary-light);color:var(--primary);border-radius:20px;font-size:12px;font-weight:600;border:1px solid rgba(59,110,248,0.2)">🎓 ${names[c]||c}</span>`;
          }).join('')}
        </div>
      </div>

      <div class="rmd-section">
        <h4>Contact Landlord</h4>
        <div class="rmd-owner">
          <div class="rmd-owner-avatar">${r.ownerInit}</div>
          <div class="rmd-owner-info">
            <h5>${r.owner}</h5>
            <span><i class="fas fa-shield-check"></i> KYC Verified Landlord</span>
            <span style="font-size:11px;color:var(--text-muted);margin-top:2px">Usually responds within 1 hour</span>
          </div>
          <div class="rmd-owner-actions">
            <button class="btn-wa" onclick="showToast('Opening WhatsApp…','success')"><i class="fab fa-whatsapp"></i> WhatsApp</button>
            <button class="btn-call" onclick="showToast('Calling ${r.owner}…','info')"><i class="fas fa-phone"></i> Call</button>
          </div>
        </div>
      </div>

      <div style="height:80px"></div>
    </div>

    <div class="rmd-actions">
      <button class="btn-book" onclick="showToast('Booking request sent to ${r.owner}! 🎉','success')">
        <i class="fas fa-calendar-check"></i> Book a Visit
      </button>
      <button class="btn-wishlist" onclick="saveToWishlist(${r.id})">
        ❤️ Save
      </button>
    </div>
  `;

  document.getElementById('roomModal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function switchImg(src, thumb) {
  document.getElementById('rmd-main-img').src = src;
  document.querySelectorAll('.rmd-thumb').forEach(t => t.classList.remove('active'));
  thumb.classList.add('active');
}

function saveToWishlist(id) {
  likedRooms.add(id);
  showToast('Saved to wishlist! ❤️', 'success');
  applyFilters();
}
