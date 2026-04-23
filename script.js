document.addEventListener("DOMContentLoaded", function () {

  function createCart() {
    localStorage.removeItem("cartCount");
    let count = 0;

    return function () {
      count++;
      localStorage.setItem("cartCount", count);
      return count;
    }
  }

  window.addToCart = createCart();

  document.querySelectorAll(".cart-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const total = window.addToCart();
    });
  });

  /* ================= VIEW MORE / LESS ================= */

  const seeMoreBtn = document.getElementById("seeMoreBtn");
  const bookCards = document.querySelectorAll(".book-card");
  let isExpanded = false;

  function updateVisibility() {
    bookCards.forEach((card, index) => {
      if (isExpanded) {
        card.classList.remove("hidden");
      } else {
        if (index >= 10) {
          card.classList.add("hidden");
        } else {
          card.classList.remove("hidden");
        }
      }
    });
    if (seeMoreBtn) {
      seeMoreBtn.textContent = isExpanded ? "View Less" : "View More Books";
    }
  }

  // Initial call
  updateVisibility();

  if (seeMoreBtn) {
    seeMoreBtn.onclick = () => {
      isExpanded = !isExpanded;
      updateVisibility();
      if (!isExpanded) {
        window.scrollTo({ top: document.querySelector(".book-grid").offsetTop - 100, behavior: "smooth" });
      }
    };
  }



  document.getElementById("search").addEventListener("keyup", function () {
    const val = this.value.toLowerCase();

    document.querySelectorAll(".book-card").forEach(book => {
      const title = book.querySelector(".book-title").innerText.toLowerCase();
      book.style.display = title.includes(val) ? "" : "none";
    });
  });


  document.getElementById("getLocation").onclick = () => {
    navigator.geolocation.getCurrentPosition(pos => {

      const map = L.map('map').setView(
        [pos.coords.latitude, pos.coords.longitude], 15
      );

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png')
        .addTo(map);

      L.marker([pos.coords.latitude, pos.coords.longitude])
        .addTo(map)
        .bindPopup("You are here")
        .openPopup();

      document.getElementById("map").style.display = "block";
    });
  };

  document.body.insertAdjacentHTML("beforeend", `
    <div class="about-overlay" id="aboutOverlay">
      <div class="about-panel">
        <button class="about-close" id="aboutClose">✕</button>

        <div style="display: flex; gap: 24px; align-items: center; margin-bottom: 24px;">
          <div style="background: #f5f5f7; width: 80px; height: 80px; border-radius: 16px; display: flex; align-items: center; justify-content: center; font-size: 32px;">📚</div>
          <div>
            <div class="about-logo">BookCart</div>
            <div class="about-tagline" style="margin-bottom: 0;">Read beautifully. Discover endlessly.</div>
          </div>
        </div>

        <div class="about-section">
          <h3>About</h3>
          <p>BookCart is a curated online bookstore designed to help readers discover great books across every genre — from timeless classics to modern bestsellers. Our mission is to make finding your next favourite book effortless and enjoyable.</p>
        </div>

        <hr class="about-divider">

        <div class="about-section">
          <h3>Our Collection</h3>
          <div class="about-stat-row">
            <div class="about-stat">
              <div class="stat-num">35+</div>
              <div class="stat-label">Books</div>
            </div>
            <div class="about-stat">
              <div class="stat-num">10+</div>
              <div class="stat-label">Genres</div>
            </div>
            <div class="about-stat">
              <div class="stat-num">4.6★</div>
              <div class="stat-label">Avg Rating</div>
            </div>
          </div>
        </div>

        <hr class="about-divider">

        <div class="about-section">
          <h3>Features</h3>
          <ul class="about-feature-list">
            <li>Browse and search 35+ handpicked books</li>
            <li>Detailed book info with ratings and descriptions</li>
            <li>One-click purchase via Amazon</li>
            <li>Add books to your cart instantly</li>
            <li>Find your location with the built-in map</li>
            <li>Contact us directly through the form</li>
          </ul>
        </div>

        <hr class="about-divider">

        <div class="about-section">
          <h3>Our Promise</h3>
          <p>Every book in our collection is personally reviewed and selected for quality, impact, and readability. Whether you are looking for a gripping thriller, a life-changing self-help book, or a sweeping fantasy epic — BookCart has something for you.</p>
        </div>

        <div class="about-built-with">
          Built with <span>HTML</span> · <span>CSS</span> · <span>JavaScript</span>
        </div>
      </div>
    </div>
  `);

  const aboutOverlay = document.getElementById("aboutOverlay");

  document.getElementById("aboutBtn").addEventListener("click", () => {
    aboutOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
  });

  document.getElementById("aboutClose").addEventListener("click", () => {
    aboutOverlay.classList.remove("active");
    document.body.style.overflow = "";
  });

  aboutOverlay.addEventListener("click", e => {
    if (e.target === aboutOverlay) {
      aboutOverlay.classList.remove("active");
      document.body.style.overflow = "";
    }
  });

});


document.getElementById("contactForm").addEventListener("submit", function (e) {

  e.preventDefault();

  let valid = true;

  const name = document.getElementById("name");
  const phone = document.getElementById("phone");
  const email = document.getElementById("email");
  const message = document.getElementById("message");

  const nameError = document.getElementById("nameError");
  const phoneError = document.getElementById("phoneError");
  const emailError = document.getElementById("emailError");

  document.querySelectorAll(".error").forEach(e => e.textContent = "");

  if (name.value.length < 10) {
    nameError.textContent = "Minimum 10 characters";
    valid = false;
  }

  if (!/^[0-9]{10}$/.test(phone.value)) {
    phoneError.textContent = "10 digit number";
    valid = false;
  }

  if (!/^[^ ]+@[^ ]+\.[a-z]{2,3}$/.test(email.value)) {
    emailError.textContent = "Invalid email";
    valid = false;
  }

  if (!valid) return;


  function User(name, phone, email, message) {
    this.name = name;
    this.phone = phone;
    this.email = email;
    this.message = message;
  }


  function getMessage(msg = "No message provided") {
    return msg;
  }


  if (!window.counter) {
    window.counter = (function () {
      let count = 0;
      return function () {
        count++;
        return count;
      }
    })();
  }

  const user = new User(
    name.value,
    phone.value,
    email.value,
    getMessage(message.value)
  );

  let users = JSON.parse(localStorage.getItem("users")) || [];
  users.push(user);
  localStorage.setItem("users", JSON.stringify(users));

  const total = window.counter();

  alert("Form submitted!\nTotal submissions: " + total);

  this.reset();

});


const bookData = [
  { title: "Harry Potter and the Philosopher's Stone", author: "J.K. Rowling", genre: "Fantasy", rating: 5.0, desc: "A young boy discovers he is a wizard on his 11th birthday and begins his journey at Hogwarts School of Witchcraft and Wizardry, where he uncovers the truth about his parents' fate." },
  { title: "The Great Gatsby", author: "F. Scott Fitzgerald", genre: "Classic Fiction", rating: 4.2, desc: "A mysterious millionaire throws lavish parties in 1920s New York, all in pursuit of a lost love. A sharp portrait of the American Dream and the hollowness beneath its glittering surface." },
  { title: "Atomic Habits", author: "James Clear", genre: "Self-Improvement", rating: 4.8, desc: "A practical guide to building good habits and breaking bad ones, grounded in neuroscience. Clear argues that tiny 1% improvements compound into remarkable life-long results." },
  { title: "To Kill a Mockingbird", author: "Harper Lee", genre: "Classic Fiction", rating: 4.7, desc: "Seen through the eyes of young Scout Finch, this Pulitzer Prize-winning novel follows her father Atticus as he defends a Black man falsely accused of a crime in the American South." },
  { title: "Crime and Punishment", author: "Fyodor Dostoevsky", genre: "Classic Fiction", rating: 4.5, desc: "A destitute student in St. Petersburg convinces himself he can justify murder for a greater good — and is then consumed by guilt. A landmark of psychological fiction." },
  { title: "The Lord of the Rings", author: "J.R.R. Tolkien", genre: "Fantasy", rating: 5.0, desc: "The defining epic of high fantasy. A Fellowship of heroes embarks on a quest to destroy the One Ring before the Dark Lord Sauron can use it to enslave all of Middle-earth." },
  { title: "Dune", author: "Frank Herbert", genre: "Science Fiction", rating: 5.0, desc: "Set in the distant future, Dune follows Paul Atreides as his family accepts control of desert planet Arrakis — the only source of the most valuable substance in the universe." },
  { title: "1984", author: "George Orwell", genre: "Dystopian Fiction", rating: 4.8, desc: "In a totalitarian future, Winston Smith secretly rebels against an all-seeing government called Big Brother. A chilling and prescient warning about surveillance, language, and power." },
  { title: "The Subtle Art of Not Giving a F*ck", author: "Mark Manson", genre: "Self-Improvement", rating: 4.3, desc: "A counterintuitive self-help book arguing that the key to a good life isn't positive thinking, but learning to choose what truly matters and accepting life's inherent pain." },
  { title: "The Alchemist", author: "Paulo Coelho", genre: "Philosophical Fiction", rating: 4.6, desc: "A young shepherd leaves Spain to travel to the Egyptian pyramids in search of treasure. A short, fable-like novel about following your dreams and listening to your heart." },
  { title: "Project Hail Mary", author: "Andy Weir", genre: "Science Fiction", rating: 5.0, desc: "An astronaut wakes up alone on a spaceship with no memory of how he got there — and realizes he may be humanity's last hope against an extinction-level threat." },
  { title: "The Name of the Wind", author: "Patrick Rothfuss", genre: "Fantasy", rating: 4.9, desc: "The legendary wizard Kvothe recounts his life story: from his childhood among travelling performers to his years at a prestigious magical university — and the darkness beyond." },
  { title: "Dark Matter", author: "Blake Crouch", genre: "Thriller / Sci-Fi", rating: 4.5, desc: "A physicist is abducted and wakes up in a life that isn't his own. A mind-bending thriller about parallel realities, identity, and what we would risk to reclaim the life we love." },
  { title: "Mistborn: The Final Empire", author: "Brandon Sanderson", genre: "Fantasy", rating: 4.9, desc: "In a world where ash falls from the sky and mists dominate the night, a crew of thieves plans a seemingly impossible heist: overthrow an immortal god-emperor who has ruled for a thousand years." },
  { title: "Hyperion", author: "Dan Simmons", genre: "Science Fiction", rating: 4.8, desc: "Seven pilgrims travel to the Time Tombs on Hyperion, each carrying a terrible secret. Structured like Canterbury Tales, it weaves together stories of war, religion, love, and artificial intelligence." },
  { title: "Gone Girl", author: "Gillian Flynn", genre: "Psychological Thriller", rating: 4.4, desc: "On their fifth wedding anniversary, Amy Dunne disappears. Her husband Nick becomes the prime suspect. Told in alternating voices, this twisting thriller asks: how well do we know anyone?" },
  { title: "The Book Thief", author: "Markus Zusak", genre: "Historical Fiction", rating: 4.8, desc: "Narrated by Death, this novel follows young Liesel in Nazi Germany, who steals books and shares them with her neighbours and a Jewish man hiding in her basement." },
  { title: "The Kite Runner", author: "Khaled Hosseini", genre: "Literary Fiction", rating: 4.7, desc: "A wealthy Afghan boy's betrayal of his servant's son haunts him into adulthood. A sweeping story of guilt, redemption, and the long shadow cast by the choices we make." },
  { title: "The Shadow of the Wind", author: "Carlos Ruiz Zafón", genre: "Mystery / Literary", rating: 4.7, desc: "In post-war Barcelona, a boy discovers a mysterious novel whose author seems to have been erased from history. A labyrinthine mystery full of dark secrets and passionate love." },
  { title: "The Girl with the Dragon Tattoo", author: "Stieg Larsson", genre: "Crime Thriller", rating: 4.5, desc: "A disgraced journalist and a brilliant but troubled hacker investigate a decades-old disappearance within one of Sweden's wealthiest families. The first in the Millennium trilogy." },
  { title: "Big Little Lies", author: "Liane Moriarty", genre: "Domestic Thriller", rating: 4.4, desc: "Three women in a wealthy Australian suburb are connected by school-gate gossip — and a death at a trivia night. A sharp, witty look at marriage, friendship, and hidden violence." },
  { title: "The Silent Patient", author: "Alex Michaelides", genre: "Psychological Thriller", rating: 4.5, desc: "A famous painter shoots her husband five times and then never speaks again. Her therapist becomes obsessed with uncovering why. A taut, shocking debut with a jaw-dropping twist." },
  { title: "All the Light We Cannot See", author: "Anthony Doerr", genre: "Historical Fiction", rating: 4.8, desc: "A blind French girl and a German soldier's paths converge in occupied France during World War II. A Pulitzer Prize-winning novel of extraordinary beauty and moral complexity." },
  { title: "A Gentleman in Moscow", author: "Amor Towles", genre: "Historical Fiction", rating: 4.9, desc: "A Russian count is sentenced to house arrest in a luxury Moscow hotel in 1922. Confined for decades, he builds a rich inner world — and discovers that an unexamined life can still be extraordinary." },
  { title: "The Nightingale", author: "Kristin Hannah", genre: "Historical Fiction", rating: 4.9, desc: "Two sisters in Nazi-occupied France choose very different paths to survive the war and protect what they love. A devastating and inspiring story of female courage and sacrifice." },
  { title: "A Man Called Ove", author: "Fredrik Backman", genre: "Literary Fiction", rating: 4.8, desc: "Ove is a curmudgeonly old man with strict principles about how things should be done — and a hidden broken heart. A funny and deeply moving story about friendship and second chances." },
  { title: "The God of Small Things", author: "Arundhati Roy", genre: "Literary Fiction", rating: 4.6, desc: "Twin siblings in Kerala have their lives irrevocably altered by a forbidden love affair and a tragic death. Booker Prize-winning novel told in lyrical, non-linear prose." },
  { title: "Life of Pi", author: "Yann Martel", genre: "Adventure / Philosophical", rating: 4.5, desc: "After a shipwreck, Pi Patel finds himself stranded on a lifeboat in the Pacific Ocean with a Bengal tiger. A fantastical survival story that asks what stories we tell to make sense of the world." },
  { title: "The Handmaid's Tale", author: "Margaret Atwood", genre: "Dystopian Fiction", rating: 4.7, desc: "In the theocratic Republic of Gilead, women have been stripped of their rights. Offred, a Handmaid, navigates this world with quiet defiance. A chilling masterpiece of speculative fiction." },
  { title: "Slaughterhouse-Five", author: "Kurt Vonnegut", genre: "Satire / Sci-Fi", rating: 4.6, desc: "Billy Pilgrim becomes 'unstuck in time', moving back and forth between his capture at Dresden in WWII and alien abduction. Vonnegut's darkly comic anti-war masterpiece." },
  { title: "Sapiens", author: "Yuval Noah Harari", genre: "Non-Fiction / History", rating: 4.7, desc: "A sweeping history of the human species — from the Stone Age to the twenty-first century — examining how biology, culture, and imagination shaped the world we inhabit." },
  { title: "Shutter Island", author: "Dennis Lehane", genre: "Psychological Thriller", rating: 4.5, desc: "Two US marshals investigate a missing patient at a remote mental institution on a Boston Harbor island. As a hurricane closes in, reality begins to unravel in deeply unsettling ways." },
  { title: "When Breath Becomes Air", author: "Paul Kalanithi", genre: "Memoir / Non-Fiction", rating: 4.9, desc: "A neurosurgeon diagnosed with terminal lung cancer reflects on his life, identity, and what makes a life meaningful. One of the most profound and beautiful memoirs ever written." },
  { title: "Into the Wild", author: "Jon Krakauer", genre: "Non-Fiction / Adventure", rating: 4.4, desc: "The true story of Christopher McCandless, who gave away his savings and hitchhiked into the Alaskan wilderness, never to return. A riveting investigation into nature, idealism, and identity." },
  { title: "Quiet", author: "Susan Cain", genre: "Non-Fiction / Psychology", rating: 4.6, desc: "An exploration of the power of introverts in a world that values extroversion. Cain argues that our most creative thinkers and leaders are often people who prefer listening over talking." }
];


document.body.insertAdjacentHTML("beforeend", `
  <div class="modal-overlay" id="bookModal">
    <div class="modal-box">
      <div class="modal-body">
        <img class="modal-cover" id="modalCover" src="" alt="">
        <div class="modal-info">
          <div class="modal-top-row">
            <span class="modal-genre" id="modalGenre"></span>
            <button class="modal-close" id="modalClose">✕</button>
          </div>
          <div class="modal-title" id="modalTitle"></div>
          <div class="modal-author" id="modalAuthor"></div>
          <div class="modal-stars" id="modalStars"></div>
          <div class="modal-desc" id="modalDesc"></div>
        </div>
      </div>
      <div class="modal-footer">
        <button class="modal-buy-btn" id="modalBuyBtn">Buy Now on Amazon →</button>
        <button class="modal-cart-btn" id="modalCartBtn">Add to Cart</button>
      </div>
      <div class="modal-last-viewed" id="modalLastViewed"></div>
    </div>
  </div>
`);

const modal = document.getElementById("bookModal");
const modalClose = document.getElementById("modalClose");

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let html = "";
  for (let i = 0; i < full; i++) html += '<span class="star">★</span>';
  if (half) html += '<span class="star" style="opacity:0.5">★</span>';
  html += `<span class="rating-num">${rating.toFixed(1)}</span>`;
  return html;
}

function openModal(card, data) {
  const cover = card.querySelector(".book-cover").src;
  const link = card.querySelector("a").href;

  document.getElementById("modalCover").src = cover;
  document.getElementById("modalTitle").textContent = data.title;
  document.getElementById("modalAuthor").textContent = data.author;
  document.getElementById("modalGenre").textContent = data.genre;
  document.getElementById("modalDesc").textContent = data.desc;
  document.getElementById("modalStars").innerHTML = renderStars(data.rating);
  document.getElementById("modalBuyBtn").onclick = () => window.open(link, "_blank");
  document.getElementById("modalCartBtn").onclick = () => {
    const total = window.addToCart();
    document.getElementById("modalCartBtn").textContent = "✓ Added to Cart";
    setTimeout(() => {
      document.getElementById("modalCartBtn").textContent = "Add to Cart";
    }, 1500);
  };

  const last = localStorage.getItem("lastViewedBook");
  const lv = document.getElementById("modalLastViewed");
  lv.textContent = last ? "Last viewed: " + last : "";
  localStorage.setItem("lastViewedBook", data.title);

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("active");
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

document.querySelectorAll(".book-card").forEach((card, i) => {
  card.addEventListener("click", function (e) {
    if (e.target.classList.contains("cart-btn")) return;
    e.preventDefault();
    const data = bookData[i];
    if (data) openModal(card, data);
  });
});