const countries = [
  {
    name: "France",
    intro: "From charming village streets to world-famous art, France invites you to slow down and savour every moment.",
    capital: "Paris",
    currency: "Euro",
    language: "French",
    about: "France brings together celebrated museums, elegant cities, mountain scenery, and a coastline for every kind of traveller. Take time to enjoy local markets and regional food along the way.",
    stats: [
      { value: "45", label: "UNESCO World Heritage sites" },
      { value: "18", label: "regions to explore" },
      { value: "3,400 km", label: "of coastline" }
    ],
    heroImage: "images/france-hero.jpg",
    places: [
      { name: "Eiffel Tower", description: "See Paris from above at its most famous landmark.", location: "Paris", image: "images/france-place1.jpg" },
      { name: "Mont Saint-Michel", description: "Wander the medieval island abbey and its tidal bay.", location: "Normandy", image: "images/france-place2.jpg" },
      { name: "Palace of Versailles", description: "Discover royal halls and gardens just outside Paris.", location: "Versailles", image: "images/france-place3.jpg" }
    ],
    activities: [
      { title: "Cafe hopping", description: "Pause at a neighbourhood cafe for coffee and pastries.", icon: "☕" },
      { title: "Art & museums", description: "Spend a day with masterpieces and local galleries.", icon: "🎨" },
      { title: "Market strolls", description: "Browse fresh produce, flowers, and regional treats.", icon: "🧺" },
      { title: "Wine country", description: "Enjoy vineyard views and a taste of local tradition.", icon: "🍇" }
    ],
    bestTime: { period: "April – October", description: "Longer days and mild weather make it easy to enjoy cities and countryside." },
    tripText: "Find your own little corner of France and make it unforgettable."
  },
  {
    name: "Egypt",
    intro: "Follow the Nile through a land of ancient wonders, colourful markets, and warm desert skies.",
    capital: "Cairo",
    currency: "Egyptian pound",
    language: "Arabic",
    about: "Egypt's story stretches from the temples of the Nile Valley to the lively streets of Cairo. Explore iconic ancient sites, then unwind by the Red Sea or enjoy a quiet evening along the river.",
    stats: [
      { value: "7", label: "UNESCO World Heritage sites" },
      { value: "5,000+", label: "years of recorded history" },
      { value: "2 seas", label: "to discover" }
    ],
    heroImage: "images/egypt-hero.jpg",
    places: [
      { name: "Pyramids of Giza", description: "Stand before the last surviving wonder of the ancient world.", location: "Giza", image: "images/egypt-place1.jpg" },
      { name: "Karnak Temple", description: "Walk among monumental columns and ancient sanctuaries.", location: "Luxor", image: "images/egypt-place2.jpg" },
      { name: "Abu Simbel", description: "See the remarkable temples carved into a sandstone cliff.", location: "Aswan", image: "images/egypt-place3.jpg" }
    ],
    activities: [
      { title: "Nile cruise", description: "Watch river life drift by from a traditional boat.", icon: "⛵" },
      { title: "Temple visits", description: "Discover stories carved into ancient stone.", icon: "🏛️" },
      { title: "Desert safari", description: "Travel across dunes beneath a wide open sky.", icon: "🐪" },
      { title: "Red Sea snorkelling", description: "Explore bright coral reefs and clear blue water.", icon: "🤿" }
    ],
    bestTime: { period: "October – April", description: "Cooler days are ideal for exploring temples, tombs, and busy city streets." },
    tripText: "Let Egypt's ancient stories and warm hospitality inspire your next journey."
  },
  {
    name: "USA",
    intro: "Big cities, open roads, and vast national parks make every American journey its own adventure.",
    capital: "Washington, D.C.",
    currency: "US dollar",
    language: "English",
    about: "The United States offers an enormous variety of landscapes and experiences. Pair an iconic city break with a scenic drive, a national park visit, or a few relaxing days on the coast.",
    stats: [
      { value: "63", label: "national parks" },
      { value: "50", label: "states to explore" },
      { value: "6", label: "time zones" }
    ],
    heroImage: "images/usa-hero.jpg",
    places: [
      { name: "Grand Canyon", description: "Take in immense cliffs and layered desert colours.", location: "Arizona", image: "images/usa-place1.jpg" },
      { name: "Central Park", description: "Find a peaceful green escape in the heart of Manhattan.", location: "New York", image: "images/usa-place2.jpg" },
      { name: "Golden Gate Bridge", description: "Enjoy bay views from San Francisco's famous red bridge.", location: "California", image: "images/usa-place3.jpg" }
    ],
    activities: [
      { title: "Road trips", description: "Follow scenic highways at your own pace.", icon: "🚗" },
      { title: "Park trails", description: "Hike among forests, canyons, and mountain views.", icon: "🥾" },
      { title: "City nights", description: "Catch a show, game, or late-night food spot.", icon: "🌃" },
      { title: "Local eats", description: "Try regional favourites from coast to coast.", icon: "🍔" }
    ],
    bestTime: { period: "May – October", description: "Warm weather suits outdoor adventures, though the best season depends on the region." },
    tripText: "Choose your route and make the wide-open road your own."
  },
  {
    name: "Japan",
    intro: "Experience a thoughtful blend of serene temples, mountain scenery, and energetic city life.",
    capital: "Tokyo",
    currency: "Japanese yen",
    language: "Japanese",
    about: "Japan rewards curious travellers with a remarkable mix of old and new. Ride between lively cities, peaceful gardens, and mountain towns, and take time to enjoy the care behind every meal.",
    stats: [
      { value: "26", label: "UNESCO World Heritage sites" },
      { value: "4", label: "distinct seasons" },
      { value: "14", label: "UNESCO Global Geoparks" }
    ],
    heroImage: "images/japan-hero.jpg",
    places: [
      { name: "Fushimi Inari Shrine", description: "Follow a hillside trail through thousands of red gates.", location: "Kyoto", image: "images/japan-place1.jpg" },
      { name: "Mount Fuji", description: "Admire Japan's celebrated peak from lake and forest paths.", location: "Yamanashi", image: "images/japan-place2.jpg" },
      { name: "Shibuya Crossing", description: "Feel the bright, fast-moving energy of central Tokyo.", location: "Tokyo", image: "images/japan-place3.jpg" }
    ],
    activities: [
      { title: "Tea ceremony", description: "Take a quiet moment with a traditional cup of tea.", icon: "🍵" },
      { title: "Bullet train ride", description: "Travel between cities smoothly and at speed.", icon: "🚄" },
      { title: "Temple walks", description: "Explore peaceful grounds and historic streets.", icon: "⛩️" },
      { title: "Street food", description: "Sample noodles, snacks, and sweets from local stalls.", icon: "🍜" }
    ],
    bestTime: { period: "March – May", description: "Spring brings mild weather and beautiful blossoms; autumn is another lovely season." },
    tripText: "Discover the quiet details and bright surprises waiting around every corner."
  },
  {
    name: "Turkey",
    intro: "Where continents meet, Turkey offers lively bazaars, coastal escapes, and landscapes unlike any other.",
    capital: "Ankara",
    currency: "Turkish lira",
    language: "Turkish",
    about: "Turkey connects ancient cities, dramatic natural scenery, and a generous food culture. Move from Istanbul's busy waterfront to the Aegean coast or the rock valleys of central Anatolia.",
    stats: [
      { value: "21", label: "UNESCO World Heritage sites" },
      { value: "2", label: "continents connected" },
      { value: "8,000 km", label: "of coastline" }
    ],
    heroImage: "images/turkey-hero.jpg",
    places: [
      { name: "Hagia Sophia", description: "Explore a landmark shaped by centuries of history.", location: "Istanbul", image: "images/turkey-place1.jpg" },
      { name: "Cappadocia", description: "See otherworldly rock valleys and cave dwellings.", location: "Central Anatolia", image: "images/turkey-place2.jpg" },
      { name: "Pamukkale", description: "Walk beside bright white terraces and warm pools.", location: "Denizli", image: "images/turkey-place3.jpg" }
    ],
    activities: [
      { title: "Bazaar browsing", description: "Shop for spices, ceramics, and handmade treasures.", icon: "🛍️" },
      { title: "Hot-air ballooning", description: "Float over Cappadocia's sunrise-coloured valleys.", icon: "🎈" },
      { title: "Turkish bath", description: "Unwind with a traditional hammam experience.", icon: "🫧" },
      { title: "Meze tasting", description: "Share small plates packed with local flavour.", icon: "🫒" }
    ],
    bestTime: { period: "April – June", description: "Spring is comfortable for city visits and outdoor exploring before summer heat." },
    tripText: "Bring your curiosity and find a new favourite between two continents."
  },
  {
    name: "Switzerland",
    intro: "Breathe in crisp mountain air, ride scenic railways, and discover charming lakeside towns.",
    capital: "Bern",
    currency: "Swiss franc",
    language: "German, French, Italian",
    about: "Switzerland's compact size makes it easy to combine alpine scenery, clear lakes, and welcoming cities. Scenic trains connect the highlights, leaving more time to enjoy the view.",
    stats: [
      { value: "13", label: "UNESCO World Heritage sites" },
      { value: "48", label: "mountain peaks over 4,000 m" },
      { value: "1,500+", label: "lakes" }
    ],
    heroImage: "images/switzerland-hero.jpg",
    places: [
      { name: "Matterhorn", description: "Admire one of the Alps' most recognisable peaks.", location: "Zermatt", image: "images/switzerland-place1.jpg" },
      { name: "Lake Geneva", description: "Relax by the water with mountain views all around.", location: "Geneva", image: "images/switzerland-place2.jpg" },
      { name: "Chapel Bridge", description: "Cross a storybook wooden bridge in the old town.", location: "Lucerne", image: "images/switzerland-place3.jpg" }
    ],
    activities: [
      { title: "Mountain hiking", description: "Follow well-marked trails to incredible viewpoints.", icon: "🥾" },
      { title: "Scenic railways", description: "Watch valleys and peaks unfold from the train.", icon: "🚞" },
      { title: "Lake days", description: "Swim, sail, or simply relax beside the water.", icon: "🛶" },
      { title: "Chocolate tasting", description: "Treat yourself to a much-loved local speciality.", icon: "🍫" }
    ],
    bestTime: { period: "June – September", description: "Summer is a favourite for hiking, lake swims, and open mountain routes." },
    tripText: "Take the scenic route and let the mountains set the pace."
  }
];

function renderCountry(country) {
  let statsHtml = "";
  let placesHtml = "";
  let activitiesHtml = "";

  for (let i = 0; i < country.stats.length; i++) {
    statsHtml += `
      <div class="stat-card">
        <strong>${country.stats[i].value}</strong>
        <span>${country.stats[i].label}</span>
      </div>`;
  }

  for (let i = 0; i < country.places.length; i++) {
    placesHtml += `
      <article class="place-card">
        <img class="place-image" src="${country.places[i].image}" alt="${country.places[i].name}" loading="lazy">
        <div class="place-info">
          <h3>${country.places[i].name}</h3>
          <p>${country.places[i].description}</p>
          <span class="location-tag">${country.places[i].location}</span>
        </div>
      </article>`;
  }

  for (let i = 0; i < country.activities.length; i++) {
    activitiesHtml += `
      <article class="activity-card">
        <div class="activity-icon" aria-hidden="true">${country.activities[i].icon}</div>
        <h3>${country.activities[i].title}</h3>
        <p>${country.activities[i].description}</p>
      </article>`;
  }

  return `
    <section class="hero" style="background-image: url('${country.heroImage}')">
      <div class="hero-content">
        <p class="breadcrumb">Home <span>/</span> Countries <span>/</span> ${country.name}</p>
        <p class="eyebrow">Your next adventure starts here</p>
        <h1>${country.name}</h1>
        <p class="hero-intro">${country.intro}</p>
        <div class="country-facts">
          <div class="fact-box"><span>Capital</span><strong>${country.capital}</strong></div>
          <div class="fact-box"><span>Currency</span><strong>${country.currency}</strong></div>
          <div class="fact-box"><span>Language</span><strong>${country.language}</strong></div>
        </div>
      </div>
    </section>

    <section class="section about-section" id="about">
      <div class="about-copy">
        <p class="section-kicker">A place to discover</p>
        <h2 class="section-heading">A little about ${country.name}</h2>
        <p>${country.about}</p>
      </div>
      <div class="stats-grid">${statsHtml}</div>
    </section>

    <section class="section places-section" id="places">
      <p class="section-kicker">Make a memory</p>
      <h2 class="section-heading">Famous places</h2>
      <p class="section-intro">Start with a few of the sights that make ${country.name} special.</p>
      <div class="places-grid">${placesHtml}</div>
    </section>

    <section class="section activities-section" id="activities">
      <p class="section-kicker">Try something new</p>
      <h2 class="section-heading">Things to do</h2>
      <p class="section-intro">A few simple ways to make the most of your time in ${country.name}.</p>
      <div class="activities-grid">${activitiesHtml}</div>
    </section>

    <section class="section visit-section" id="best-time">
      <p class="section-kicker">Plan your visit</p>
      <h2 class="section-heading">Best time to visit</h2>
      <div class="season-card">
        <div>
          <p class="visit-period">${country.bestTime.period}</p>
          <p class="visit-description">${country.bestTime.description}</p>
        </div>
        <div class="seasons-list">
          <div class="season-item"><strong>Spring</strong><span>Fresh days and new colour in the landscape.</span></div>
          <div class="season-item"><strong>Summer</strong><span>Longer days for outdoor plans and sightseeing.</span></div>
          <div class="season-item"><strong>Autumn</strong><span>Milder weather and beautiful seasonal colours.</span></div>
          <div class="season-item"><strong>Winter</strong><span>A quieter trip with a cosy seasonal feel.</span></div>
        </div>
      </div>
    </section>

    <section class="cta-band">
      <div>
        <h2>Ready for ${country.name}?</h2>
        <p>${country.tripText}</p>
      </div>
      <a class="primary-button" href="booking.html">Book this trip</a>
    </section>`;
}
