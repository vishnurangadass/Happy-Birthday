// Personalize the captions here; these image paths point to the uploaded files in img/.
const birthdayQuotes = [
  "You make every day feel like my favorite day. Today, the whole world gets to celebrate you.",
  "My favorite place will always be wherever I get to hold your hand.",
  "I fell in love with you, and then I fell in love with all the little things that makes you.",
  "Here's to another year of your laugh, our adventures, and a lifetime of choosing each other.",
  "You are my sweetest hello, my safest home, and my happiest ever after."
];
console.log("test")
const galleryPhotos = [
  { src: "./img/galleryPhotos/one.png", caption: "A shoreline, a favorite person" },
  { src: "./img/galleryPhotos/two.jpg", caption: "Right where I belong" },
  { src: "./img/galleryPhotos/three.jpg", caption: "The beginning of a beautiful year" },
  { src: "./img/galleryPhotos/four.jpg", caption: "A little closer to my favorite person" },
  { src: "./img/galleryPhotos/five.jpg", caption: "A moment I'd relive" },
  { src: "./img/galleryPhotos/six.jpg", caption: "My favorite kind of together" },
  { src: "./img/galleryPhotos/seven.jpg", caption: "A day made brighter by you" },
  { src: "./img/galleryPhotos/eight.jpg", caption: "A memory to keep close" },
  { src: "./img/galleryPhotos/nine.jpg", caption: "The sweetest view" },
  { src: "./img/galleryPhotos/ten.jpg", caption: "Every little moment matters" },
  { src: "./img/galleryPhotos/eleven.jpg", caption: "My always and forever" },
  { src: "./img/galleryPhotos/twelve.jpg", caption: "One of my happiest days" },
  { src: "./img/galleryPhotos/thirteen.jpg", caption: "A little piece of our story" },
  { src: "./img/galleryPhotos/fourteen.jpg", caption: "You make ordinary feel magic" },
  { src: "./img/galleryPhotos/fifteen.jpg", caption: "A favorite moment with you" },
  { src: "./img/galleryPhotos/sixteen.jpg", caption: "My heart feels at home" },
  { src: "./img/galleryPhotos/seventeen.jpg", caption: "The best days are our days" },
  { src: "./img/galleryPhotos/eighteen.jpg", caption: "A smile I never get tired of" },
  { src: "./img/galleryPhotos/nineteen.jpg", caption: "My favorite person, always" },
  { src: "./img/galleryPhotos/twenty.jpg", caption: "Another moment, just us" },
  { src: "./img/galleryPhotos/twenty-one.jpg", caption: "A little more in love" },
  { src: "./img/galleryPhotos/twenty-two.jpg", caption: "The world is better with you" },
  { src: "./img/galleryPhotos/twenty-three.jpg", caption: "A day worth remembering" },
  { src: "./img/galleryPhotos/twenty-four.jpg", caption: "My favorite adventure partner" },
  { src: "./img/galleryPhotos/twenty-five.jpg", caption: "A moment I keep in my heart" },
  { src: "./img/galleryPhotos/twenty-six.jpg", caption: "Still choosing you, every day" },
  { src: "./img/galleryPhotos/twenty-seven.jpg", caption: "You are my happy place" },
  { src: "./img/galleryPhotos/twenty-eight.jpg", caption: "A story I love living" },
  { src: "./img/galleryPhotos/twenty-nine.jpg", caption: "You're my moon in every lifetime" },
   { src: "./img/galleryPhotos/thirty.jpg", caption: "My favorite person in every frame" }
];

const featuredSlides = [
  { src: "./img/featuredImages/jan.jpg", caption: "என் வாழ்க்கையின் அழகான தொடக்கம் நீதான்! ❤️" },
  { src: "./img/featuredImages/feb.jpg", caption: "காதல் என்ற வார்த்தைக்கு அர்த்தம் தந்தவள் நீதான்! 💕" },
  { src: "./img/featuredImages/mar.jpg", caption: "உன் சிரிப்பில் தொலைந்த என் உலகம்! 🌸" },
  { src: "./img/featuredImages/apr.jpg", caption: "மழைத்துளியாய் வந்தாய், மனதில் என்றும் தங்கிவிட்டாய்! 🌧️" },
  { src: "./img/featuredImages/may.jpg", caption: "ஆயிரம் அழகுகள் இருந்தாலும், என் கண்களுக்கு அழகு நீதான்! 🌅" },
  { src: "./img/featuredImages/jun.jpg", caption: "நிலவுக்கு ஒளி தேவையென்றால், எனக்கு நீ வேண்டும்! 🌙" },
  { src: "./img/featuredImages/jul.jpg", caption: "எத்தனை மழைகள் வந்தாலும், உன் கைகளுக்குள் என் உலகம்! ☔" },
  { src: "./img/featuredImages/aug.jpg", caption: "என் ஒவ்வொரு நாளையும் அழகாக்கும் தேவதை நீ! 🌷" },
  { src: "./img/featuredImages/sep.jpg", caption: "கை கோர்த்து நடக்கும் தூரம் எவ்வளவாக இருந்தாலும், உன்னுடன் போதும்! 👫" },
  { src: "./img/featuredImages/oct.jpg", caption: "காலங்கள் மாறினாலும், உன் மீதான காதல் மாறாது! 🍂" },
  { src: "./img/featuredImages/nov.jpg", caption: "என் இருளிலும் ஒளியாக இருப்பவள் நீதான்! ✨" },
  { src: "./img/featuredImages/dec.jpg", caption: "இந்த வருடத்தின் கடைசி நாளிலும், என் வாழ்நாளின் எல்லா நாட்களிலும் உன்னையே காதலிப்பேன்! ❤️" }
];

const secretMemories = [
  { clue: "Hover to reveal our kind of perfect", message: "A quiet moment with you is still my favorite adventure.", photo: "./img/secretMemories/hand_heart.jpg" },
  { clue: "A secret for your smile", message: "Your laugh is the sound I want in every room I call home.", photo: "./img/secretMemories/smile.png" },
  { clue: "One more thing I adore", message: "No matter where life takes us, you are my favorite view.", photo: "./img/secretMemories/adore.jpg" },
    { clue: "Tap to uncover a little reminder", message: "You make even the smallest things feel special.", photo: "./img/secretMemories/vote_finger.jpg" }
];

const birthdayGifts = [
  { icon: "💌", title: "சிரிக்க வேண்டும் என்று தோன்றும்போது இதைத் திறந்து பார் 😜", note: "ஒரு சின்ன நினைவூட்டல்: இந்த உலகத்திலேயே நீதான் எனக்கு மிகவும் பிடித்தமானவள், அளவில்லாமல் நேசிக்கப்பட வேண்டியவள், என் ஒவ்வொரு நாளையும் அழகாக்கும் மிகச்சிறந்த பரிசு. அதை நினைவில் வைத்துக்கொள்... உன்னை இவ்வளவு அழகாக நேசிக்கும் ஒருவன் இருக்கிறான். அந்த ஒருவன் நான்தான்! ♡" },
  { icon: "🎁", title: "ஒரு சின்ன பிறந்தநாள் வாழ்த்து 💏", note: "உன் வாழ்க்கை முழுவதும் மனம் நிறைந்த சிரிப்புகளாலும், அன்பான அணைப்புகளாலும், அழகான புதிய அனுபவங்களாலும், இனிமையான நினைவுகளாலும் நிறைந்திருக்கட்டும். உன் ஆசைகள் அனைத்தும் நனவாகட்டும். எத்தனை மகிழ்ச்சியான தருணங்கள் வந்தாலும், எத்தனை சவால்கள் வந்தாலும், உன் கைகளைப் பிடித்துக்கொண்டு உன் அருகிலேயே என்றும் நான் இருப்பேன். 💏" },
  { icon: "💏", title: "என்றும் உனக்காக 🎔", note: "நான் எப்போதும் உன்னையே தேர்ந்தெடுப்பேன், உன் கனவுகளுக்கு துணையாக இருப்பேன், உன் ஒவ்வொரு வெற்றியிலும் உன்னைவிட அதிகமாக சந்தோஷப்படுவேன். கடைசியாக இருக்கும் உணவையும் உனக்காக விட்டுக் கொடுப்பேன்... (பெரும்பாலும்! 😜) இனிய பிறந்தநாள் வாழ்த்துகள் என் தங்கமே! 🎔 என்றும் உன் காதலுடன்...! 💍" }
];

const timeCapsules = [
  { hint: "That first hello", label: "The beginning", message: "I didn't know it yet, but meeting you was the start of my favorite story.", photo: "./img/beginning.jpg" },
  { hint: "Our best little adventure", label: "Out and about", message: "Anywhere is a little more magical when I'm there with you.", photo: "./img/out_all_about.jpg" },
  { hint: "The moment I knew", label: "My person", message: "Somehow, being with you just feels like coming home.", photo: "./img/with_mine.jpg" }
];

const modal = document.querySelector("#modal");
const modalContent = document.querySelector("#modal-content");
let lastFocusedElement = null;
let quoteIndex = 0;
let quoteTimer;
let slideshowIndex = 0;
let slideshowTimer;
let countdownTimer;
let countdownTransitionTimer;
let countdownCompleting = false;

const birthdayUnlockAt = new Date("2027-01-09T05:00:00+05:30").getTime();
const birthdayPageTitle = "Happy Birthday, Thangamey";
document.title = Date.now() >= birthdayUnlockAt
  ? birthdayPageTitle
  : "Advance Happy Birthday, Thangamey";
const countdownScreen = document.querySelector("#countdown-screen");
const birthdaySite = document.querySelector("#birthday-site");
const accessGate = document.querySelector("#access-gate");
const passwordForm = document.querySelector("#password-form");
const passwordInput = document.querySelector("#site-password");
const passwordError = document.querySelector("#password-error");
const landingReveal = document.querySelector("#landing-reveal");
const sitePassword = "thangamanapayan-nanu";
const accessSessionKey = "birthday-site-access-granted";

function runLandingReveal(callback) {
  landingReveal.classList.remove("is-active");
  void landingReveal.offsetWidth;
  landingReveal.classList.add("is-active");
  window.setTimeout(() => {
    if (typeof callback === "function") callback();
  }, 650);
  window.setTimeout(() => landingReveal.classList.remove("is-active"), 1550);
}

function showCountdownOrSite() {
  if (Date.now() >= birthdayUnlockAt) {
    showBirthdaySite();
    return;
  }

  countdownScreen.hidden = false;
  document.body.classList.add("countdown-active");
  updateCountdown();
  countdownTimer = window.setInterval(updateCountdown, 1000);
}

function showAccessGate() {
  countdownScreen.hidden = true;
  birthdaySite.hidden = true;
  accessGate.hidden = false;
  accessGate.classList.remove("is-unlocking");
  accessGate.classList.add("is-arriving");
  document.body.classList.add("access-locked");
  window.setTimeout(() => {
    accessGate.classList.remove("is-arriving");
    passwordInput.focus();
  }, 900);
}


function showBirthdaySite() {
  window.clearInterval(countdownTimer);
  countdownScreen.hidden = true;
  birthdaySite.hidden = false;
  void playBirthdayAudio();
  birthdaySite.classList.add("is-revealing");
  const hero = document.querySelector(".hero");
  hero.classList.remove("is-landed");
  void hero.offsetWidth;
  hero.classList.add("is-landed");
  window.setTimeout(() => {
    birthdaySite.classList.remove("is-revealing");
    hero.classList.remove("is-landed");
  }, 1800);
  document.title = birthdayPageTitle;
  document.body.classList.remove("countdown-active");
  window.scrollTo(0, 0);
}

function completeCountdown() {
  if (countdownCompleting) return;
  countdownCompleting = true;
  window.clearInterval(countdownTimer);
  countdownScreen.classList.add("is-completing");

  const card = countdownScreen.querySelector(".countdown-card");
  const finish = (event) => {
    if (event && (event.target !== card || event.animationName !== "countdown-finish")) return;
    card.removeEventListener("animationend", finish);
    window.clearTimeout(countdownTransitionTimer);
    countdownScreen.classList.remove("is-completing");
    showBirthdaySite();
    celebrate({ particleCount: 120, spread: 110, origin: { y: .65 }, scalar: 1.05 });
  };
  card.addEventListener("animationend", finish);
  countdownTransitionTimer = window.setTimeout(() => finish(), 1100);
}

function updateCountdown() {
  const remaining = birthdayUnlockAt - Date.now();
  if (remaining <= 0) {
    completeCountdown();
    return;
  }

  const secondsLeft = Math.floor(remaining / 1000);
  document.querySelector("#countdown-days").textContent = String(Math.floor(secondsLeft / 86400)).padStart(2, "0");
  document.querySelector("#countdown-hours").textContent = String(Math.floor((secondsLeft % 86400) / 3600)).padStart(2, "0");
  document.querySelector("#countdown-minutes").textContent = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, "0");
  document.querySelector("#countdown-seconds").textContent = String(secondsLeft % 60).padStart(2, "0");
}

function initializeAccessFlow() {
  if (window.sessionStorage.getItem(accessSessionKey) === "true") {
    showCountdownOrSite();
  } else {
    showAccessGate();
  }
}

passwordForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (passwordInput.value !== sitePassword) {
    passwordError.hidden = false;
    passwordInput.select();
    return;
  }

  passwordError.hidden = true;
  window.sessionStorage.setItem(accessSessionKey, "true");
  accessGate.classList.add("is-unlocking");
  window.setTimeout(() => {
    accessGate.hidden = true;
    accessGate.classList.remove("is-unlocking");
    document.body.classList.remove("access-locked");
    runLandingReveal(() => {
      showCountdownOrSite();
      if (Date.now() >= birthdayUnlockAt) {
        celebrate({ particleCount: 180, spread: 100, origin: { y: 0.72 }, scalar: 1.08 });
      }
    });
  }, 800);
});


function renderQuotes() {
  const quoteText = document.querySelector("#quote-text");
  const quoteCount = document.querySelector("#quote-count");
  const dots = document.querySelector("#quote-dots");
  quoteText.textContent = birthdayQuotes[quoteIndex];
  quoteCount.textContent = `${String(quoteIndex + 1).padStart(2, "0")} / ${String(birthdayQuotes.length).padStart(2, "0")}`;
  dots.replaceChildren(...birthdayQuotes.map((_, index) => {
    const dot = document.createElement("button");
    dot.className = "quote-dot";
    dot.type = "button";
    dot.setAttribute("aria-label", `Show love note ${index + 1}`);
    dot.setAttribute("aria-current", String(index === quoteIndex));
    dot.addEventListener("click", () => showQuote(index));
    return dot;
  }));
}

function showQuote(index) {
  const quoteText = document.querySelector("#quote-text");
  quoteText.classList.add("is-changing");
  window.setTimeout(() => {
    quoteIndex = (index + birthdayQuotes.length) % birthdayQuotes.length;
    renderQuotes();
    quoteText.classList.remove("is-changing");
  }, 180);
  window.clearInterval(quoteTimer);
  quoteTimer = window.setInterval(() => showQuote(quoteIndex + 1), 6000);
}

function makeImage(src, alt, className) {
  const image = document.createElement("img");
  image.loading = "lazy";
  image.decoding = "async";
  image.src = src;
  image.alt = alt;
  image.className = className || "";
  image.addEventListener("load", () => image.parentElement?.classList.add("has-image"));
  image.addEventListener("error", () => image.remove());
  return image;
}

function openModal(content, focusTarget) {
  lastFocusedElement = document.activeElement;
  modalContent.replaceChildren(content);
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  window.setTimeout(() => (focusTarget || modal.querySelector(".modal-close")).focus(), 50);
}

function closeModal() {
  if (!modal.classList.contains("is-open")) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
}

function buildMessage(title, message) {
  const wrapper = document.createElement("div");
  wrapper.className = "modal-message";
  const sparkle = document.createElement("span");
  sparkle.className = "modal-sparkle";
  sparkle.setAttribute("aria-hidden", "true");
  sparkle.textContent = "♡";
  const heading = document.createElement("h2");
  heading.id = "modal-title";
  heading.textContent = title;
  const text = document.createElement("p");
  text.textContent = message;
  wrapper.append(sparkle, heading, text);
  return wrapper;
}

function renderGallery() {
  const grid = document.querySelector("#photo-grid");
  galleryPhotos.forEach((photo) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "photo-card";
    card.setAttribute("aria-label", `Open photo: ${photo.caption}`);
    const frame = document.createElement("span");
    frame.className = "photo-frame";
    frame.append(makeImage(photo.src, photo.caption));
    const fallback = document.createElement("span");
    fallback.className = "photo-fallback";
    fallback.setAttribute("aria-hidden", "true");
    fallback.textContent = "♡";
    frame.append(fallback);
    const caption = document.createElement("span");
    caption.className = "photo-caption";
    caption.textContent = photo.caption;
    card.append(frame, caption);
    card.addEventListener("click", () => {
      const content = document.createElement("div");
      content.className = "modal-photo-content";
      const heading = document.createElement("h2");
      heading.id = "modal-title";
      heading.textContent = photo.caption;
      const image = document.createElement("img");
      image.className = "modal-photo";
      image.src = photo.src;
      image.alt = photo.caption;
      image.addEventListener("error", () => {
        const fallbackImage = document.createElement("div");
        fallbackImage.className = "modal-photo-fallback";
        fallbackImage.textContent = "Add your photo here ♡";
        image.replaceWith(fallbackImage);
      }, { once: true });
      content.append(heading, image);
      openModal(content);
    });
    grid.append(card);
  });
}

function renderSlideshow(index, direction = 1, initial = false) {
  slideshowIndex = (index + featuredSlides.length) % featuredSlides.length;
  const slide = featuredSlides[slideshowIndex];
  const image = document.querySelector("#slideshow-image");
  const imageWrap = document.querySelector("#slideshow-image-wrap");
  const count = document.querySelector("#slideshow-count");
  const note = document.querySelector("#slideshow-note");
  const dots = document.querySelectorAll(".slideshow-dot");

  count.textContent = `${String(slideshowIndex + 1).padStart(2, "0")} / ${String(featuredSlides.length).padStart(2, "0")}`;
  note.textContent = slide.caption;
  dots.forEach((dot, dotIndex) => dot.setAttribute("aria-current", String(dotIndex === slideshowIndex)));

  if (initial) {
    image.src = slide.src;
    image.alt = slide.caption;
    return;
  }

  window.clearTimeout(slideshowTimer);
  imageWrap.style.setProperty("--slide-direction", direction > 0 ? "1" : "-1");
  imageWrap.classList.add("is-changing");
  slideshowTimer = window.setTimeout(() => {
    image.src = slide.src;
    image.alt = slide.caption;
    imageWrap.classList.remove("is-changing");
  }, 180);
}

function renderSlideshowDots() {
  const dots = document.querySelector("#slideshow-dots");
  featuredSlides.forEach((slide, index) => {
    const dot = document.createElement("button");
    dot.className = "slideshow-dot";
    dot.type = "button";
    dot.setAttribute("aria-label", `Show photo ${index + 1}: ${slide.caption}`);
    dot.addEventListener("click", () => renderSlideshow(index, index >= slideshowIndex ? 1 : -1));
    dots.append(dot);
  });
  renderSlideshow(0, 1, true);
}

function bindSlideshowControls() {
  const slideshow = document.querySelector("#memory-slideshow");
  const imageWrap = document.querySelector("#slideshow-image-wrap");
  document.querySelector("#slideshow-prev").addEventListener("click", () => renderSlideshow(slideshowIndex - 1, -1));
  document.querySelector("#slideshow-next").addEventListener("click", () => renderSlideshow(slideshowIndex + 1, 1));
  slideshow.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      renderSlideshow(slideshowIndex - 1, -1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      renderSlideshow(slideshowIndex + 1, 1);
    }
  });

  let pointerStartX = null;
  imageWrap.addEventListener("pointerdown", (event) => {
    if (event.target.closest("button")) return;
    pointerStartX = event.clientX;
    imageWrap.setPointerCapture(event.pointerId);
  });
  imageWrap.addEventListener("pointerup", (event) => {
    if (pointerStartX === null) return;
    const distance = event.clientX - pointerStartX;
    pointerStartX = null;
    if (Math.abs(distance) > 48) renderSlideshow(slideshowIndex + (distance < 0 ? 1 : -1), distance < 0 ? 1 : -1);
  });
  imageWrap.addEventListener("pointercancel", () => {
    pointerStartX = null;
  });
}

function renderMemories() {
  const grid = document.querySelector("#reveal-grid");
  secretMemories.forEach((memory) => {
    const card = document.createElement("div");
    card.className = "memory-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", memory.clue);
    const inner = document.createElement("div");
    inner.className = "memory-inner";
    const front = document.createElement("div");
    front.className = "memory-face memory-front";
    const heart = document.createElement("span");
    heart.textContent = "♡";
    heart.setAttribute("aria-hidden", "true");
    const clue = document.createElement("p");
    clue.textContent = memory.clue;
    front.append(heart, clue);
    const back = document.createElement("div");
    back.className = "memory-face memory-back";
    const image = makeImage(memory.photo, "A little shared memory");
    const fallback = document.createElement("span");
    fallback.className = "memory-image-fallback";
    fallback.textContent = "♡";
    back.append(image, fallback);
    const message = document.createElement("p");
    message.textContent = memory.message;
    back.append(message);
    inner.append(front, back);
    card.append(inner);
    card.addEventListener("click", () => card.classList.toggle("is-revealed"));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        card.classList.toggle("is-revealed");
      }
    });
    grid.append(card);
  });
}

function renderGifts() {
  const row = document.querySelector("#gift-row");
  birthdayGifts.forEach((gift) => {
    const button = document.createElement("button");
    button.className = "gift-button";
    button.type = "button";
    const icon = document.createElement("span");
    icon.className = "gift-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = gift.icon;
    const labels = document.createElement("span");
    const title = document.createElement("strong");
    title.textContent = gift.title;
    const hint = document.createElement("small");
    hint.textContent = "Click to unwrap";
    labels.append(title, hint);
    button.append(icon, labels);
    button.addEventListener("click", () => openModal(buildMessage(gift.title, gift.note)));
    row.append(button);
  });
}

function renderTimeCapsules() {
  const grid = document.querySelector("#flip-grid");
  timeCapsules.forEach((capsule) => {
    const button = document.createElement("button");
    button.className = "flip-card";
    button.type = "button";
    button.setAttribute("aria-pressed", "false");
    button.setAttribute("aria-label", `Flip card: ${capsule.hint}`);
    const inner = document.createElement("span");
    inner.className = "flip-card-inner";
    const front = document.createElement("span");
    front.className = "flip-face flip-front";
    const heart = document.createElement("span");
    heart.textContent = "♡";
    const label = document.createElement("strong");
    label.textContent = capsule.label;
    const hint = document.createElement("small");
    hint.textContent = capsule.hint;
    front.append(heart, label, hint);
    const back = document.createElement("span");
    back.className = "flip-face flip-back";
    const image = makeImage(capsule.photo, "A favorite photo");
    const fallback = document.createElement("span");
    fallback.className = "flip-image-fallback";
    fallback.textContent = "♡";
    back.append(image, fallback);
    const message = document.createElement("p");
    message.textContent = capsule.message;
    back.append(message);
    inner.append(front, back);
    button.append(inner);
    button.addEventListener("click", () => button.setAttribute("aria-pressed", String(button.getAttribute("aria-pressed") !== "true")));
    grid.append(button);
  });
}

function celebrate(options) {
  if (typeof window.confetti === "function") {
    window.confetti({ particleCount: 140, spread: 90, origin: { y: .65 }, colors: ["#e86ca8", "#c850c0", "#faf3ff", "#431754"], ...options });
  } else {
    const hearts = document.createElement("div");
    hearts.className = "celebration-hearts";
    hearts.setAttribute("aria-hidden", "true");
    hearts.textContent = "♡  ✦  ♡  ✧  ♡  ✦  ♡";
    document.body.append(hearts);
    window.setTimeout(() => hearts.remove(), 2200);
  }
}

function handleEasterEgg() {
  const content = buildMessage("My forever favorite", "The best thing about every birthday is getting to celebrate another year of you. I love you more than all the stars, and then some. Happy birthday, my darling. ♡");
  openModal(content);
  celebrate({ particleCount: 85, spread: 130, startVelocity: 24, origin: { y: .8 }, scalar: 1.3 });
  const shower = document.createElement("div");
  shower.className = "floating-hearts";
  shower.setAttribute("aria-hidden", "true");
  for (let index = 0; index < 18; index += 1) {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = "♡";
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.setProperty("--heart-size", `${1 + Math.random() * 1.8}rem`);
    heart.style.setProperty("--heart-duration", `${3 + Math.random() * 2}s`);
    heart.style.setProperty("--heart-delay", `${Math.random() * .8}s`);
    shower.append(heart);
  }
  document.body.append(shower);
  window.setTimeout(() => shower.remove(), 6000);
}

document.querySelector("#quote-prev").addEventListener("click", () => showQuote(quoteIndex - 1));
document.querySelector("#quote-next").addEventListener("click", () => showQuote(quoteIndex + 1));
document.querySelector("#surprise-button").addEventListener("click", () => {
  celebrate({});
  document.querySelector("#birthday-note").scrollIntoView({ behavior: "smooth" });
});
document.querySelector("#easter-egg").addEventListener("click", handleEasterEgg);
document.querySelectorAll("[data-close-modal]").forEach((element) => element.addEventListener("click", closeModal));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
  if (event.key === "Tab" && modal.classList.contains("is-open")) {
    const focusable = [...modal.querySelectorAll("button, [href], [tabindex]:not([tabindex='-1'])")].filter((element) => !element.disabled);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});

const audio = document.querySelector("#birthday-audio");
const musicToggle = document.querySelector("#music-toggle");

async function playBirthdayAudio() {
  try {
    await audio.play();
    musicToggle.setAttribute("aria-pressed", "true");
    musicToggle.setAttribute("aria-label", "Pause birthday song");
  } catch (error) {
    musicToggle.setAttribute("aria-pressed", "false");
    musicToggle.setAttribute("aria-label", "Play birthday song");
    console.warn("Birthday music could not be played. Check the audio file or browser playback settings.", error);
  }
}

musicToggle.addEventListener("click", async () => {
  if (audio.paused) {
    await playBirthdayAudio();
  } else {
    audio.pause();
    musicToggle.setAttribute("aria-pressed", "false");
    musicToggle.setAttribute("aria-label", "Play birthday song");
  }
});
audio.addEventListener("error", () => {
  musicToggle.title = "Birthday song could not be loaded: ./audio/favt_song.mp3";
});

renderQuotes();
renderGallery();
renderSlideshowDots();
bindSlideshowControls();
renderMemories();
renderGifts();
renderTimeCapsules();
quoteTimer = window.setInterval(() => showQuote(quoteIndex + 1), 6000);
initializeAccessFlow();

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .12 });
  document.querySelectorAll(".reveal").forEach((section) => sectionObserver.observe(section));
} else {
  document.querySelectorAll(".reveal").forEach((section) => section.classList.add("is-visible"));
}
