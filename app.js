/* ==========================================================================
   CRYSTAL WOK — Interactive Experience, Menu Engine & High-Craft Animations
   ========================================================================== */

const MENU_ITEMS = [
  // Current Promotions (also filterable in Menu)
  {
    id: "promo-lunch-combo",
    name: "Express Lunch Wok Combo (20% OFF)",
    category: "promos",
    price: "LKR 1,650",
    desc: "PROMO: Chicken Basmati Fried Rice or Nasi Goreng + Cream of Chicken or Sweet Corn Soup. Available daily 11:00 AM – 3:00 PM (Use code LUNCH20).",
    tags: [{ label: "🔥 Save 20%", cls: "hot" }, { label: "11 AM – 3 PM", cls: "star" }],
    img: "./assets/dish-nasi-goreng.jpg"
  },
  {
    id: "promo-night-duo",
    name: "Late-Night Kottu & Tom Yum Duo",
    category: "promos",
    price: "LKR 2,350",
    desc: "PROMO: Sizzling Cheese Chicken Kottu + signature red-bowl Thai Tom Yum Prawn Soup. Available evenings 6:00 PM – 11:00 PM (Use code NIGHTWOK).",
    tags: [{ label: "🌙 Duo Deal", cls: "hot" }, { label: "Best Seller", cls: "star" }],
    img: "./assets/dish-cheese-kottu.jpg"
  },
  {
    id: "promo-ayce",
    name: "All-You-Can-Eat Chinese Wok Feast",
    category: "promos",
    price: "Dine-In Promo",
    desc: "PROMO: Unlimited live wok-fired Chinese Fried Rice, Noodles, Chopsuey & Devilled selections at 941 Maradana Rd. Vegan options included (Code WOKFEAST).",
    tags: [{ label: "🏮 Unlimited", cls: "hot" }, { label: "🌿 Vegan Options", cls: "veg" }],
    img: "./assets/open-kitchen.jpg"
  },
  // Wok Rice
  {
    id: "crystal-basmati",
    name: "Crystal Basmati Special Fried Rice",
    category: "rice",
    price: "LKR 2,002",
    desc: "Our signature house feast: fragrant long-grain basmati tossed over high wok flame with prawns, chicken, cuttlefish, egg, and aromatic soy-sesame seasoning.",
    tags: [{ label: "★ House Special", cls: "star" }, { label: "Generous Portion", cls: "" }],
    img: "./assets/hero-wok.jpg"
  },
  {
    id: "nasi-goreng",
    name: "Signature Nasi Goreng",
    category: "rice",
    price: "LKR 1,235",
    desc: "Wok-seared Indonesian-style spiced rice with tender chicken, caramelized shallots, chili sambal, crowned with a crispy sunny-side egg and prawn crackers.",
    tags: [{ label: "★ Fan Favorite", cls: "star" }, { label: "🌶️ Medium", cls: "hot" }],
    img: "./assets/dish-nasi-goreng.jpg"
  },
  {
    id: "chicken-basmati",
    name: "Chicken Basmati Fried Rice",
    category: "rice",
    price: "LKR 1,430",
    desc: "Fluffy basmati rice stir-fried with marinated roast chicken, spring onions, golden egg ribbons, and crisp wok vegetables.",
    tags: [{ label: "Best Value", cls: "star" }],
    img: "./assets/hero-wok.jpg"
  },
  {
    id: "chopsuey-rice",
    name: "Mixed Chopsuey Rice",
    category: "rice",
    price: "LKR 2,431",
    desc: "Steaming fried rice smothered in a glossy, savory mixed meat, seafood, and crisp seasonal vegetable chopsuey glaze.",
    tags: [{ label: "Sharing Size", cls: "" }],
    img: "./assets/hero-wok.jpg"
  },
  {
    id: "mongolian-rice",
    name: "Mongolian Rice",
    category: "rice",
    price: "LKR 2,150",
    desc: "Bold, smoky Mongolian-spiced rice infused with roasted garlic, sweet-savory dark sauce, seared chicken, and toasted chilies.",
    tags: [{ label: "🌶️ Bold & Smoky", cls: "hot" }],
    img: "./assets/dish-nasi-goreng.jpg"
  },
  {
    id: "veg-basmati",
    name: "Wok-Fired Vegetable Basmati Rice",
    category: "rice",
    price: "LKR 1,100",
    desc: "Plant-based basmati fried rice with charred broccoli, baby corn, carrots, leeks, and roasted garlic-soy glaze.",
    tags: [{ label: "🌿 Vegan Option", cls: "veg" }],
    img: "./assets/hero-wok.jpg"
  },

  // Kottu & Noodles
  {
    id: "cheese-kottu",
    name: "Cheese Chicken Kottu",
    category: "kottu",
    price: "LKR 1,358",
    desc: "Flaky godamba roti chopped live on the iron griddle with spiced roast chicken, curry leaves, house gravy, and a rich molten cheese sauce.",
    tags: [{ label: "🔥 Best Seller", cls: "hot" }, { label: "🧀 Extra Cheesy", cls: "star" }],
    img: "./assets/dish-cheese-kottu.jpg"
  },
  {
    id: "cheese-egg-kottu",
    name: "Cheese Egg Kottu",
    category: "kottu",
    price: "LKR 1,287",
    desc: "Comforting, creamy cheese kottu tossed with scrambled farm eggs, caramelized onions, green chili, and aromatic spices.",
    tags: [{ label: "Vegetarian", cls: "veg" }],
    img: "./assets/dish-cheese-kottu.jpg"
  },
  {
    id: "mee-goreng",
    name: "Chicken Mee Goreng",
    category: "kottu",
    price: "LKR 1,235",
    desc: "Springy egg noodles wok-tossed in sweet-spicy soy glaze with seared chicken strips, bok choy, cabbage, and fresh lime.",
    tags: [{ label: "🌶️ Wok Classic", cls: "hot" }],
    img: "./assets/dish-nasi-goreng.jpg"
  },

  // Pasta
  {
    id: "cream-pasta",
    name: "Cream Chicken Pasta",
    category: "pasta",
    price: "LKR 1,450",
    desc: "Al dente pasta folded into velvety roasted-garlic parmesan cream with herb-seared chicken and cracked black pepper.",
    tags: [{ label: "★ Popular", cls: "star" }],
    img: "./assets/dish-pasta.jpg"
  },
  {
    id: "veg-cheese-pasta",
    name: "Vegetable Cheese Pasta",
    category: "pasta",
    price: "LKR 1,290",
    desc: "Rich, creamy three-cheese sauce tossed with sautéed bell peppers, mushrooms, olives, and sweet basil.",
    tags: [{ label: "🌿 Vegetarian", cls: "veg" }],
    img: "./assets/dish-pasta.jpg"
  },
  {
    id: "aglio-olio",
    name: "Spaghetti Aglio e Olio",
    category: "pasta",
    price: "LKR 1,250",
    desc: "Classic olive oil emulsion infused with golden toasted garlic slices, crushed red chili flakes, and fresh parsley.",
    tags: [{ label: "🌿 Vegan Friendly", cls: "veg" }, { label: "🌶️ Light Heat", cls: "hot" }],
    img: "./assets/dish-pasta.jpg"
  },
  {
    id: "chicken-carbonara",
    name: "Chicken Carbonara",
    category: "pasta",
    price: "LKR 1,550",
    desc: "Silky, indulgent carbonara finished with seared chicken, aged parmesan, and freshly cracked Sarawak black pepper.",
    tags: [{ label: "Creamy", cls: "" }],
    img: "./assets/dish-pasta.jpg"
  },

  // Soups & Starters
  {
    id: "tom-yum",
    name: "Thai Tom Yum Soup",
    category: "soups",
    price: "LKR 1,287",
    desc: "Fragrant hot-and-sour broth simmered with bruised lemongrass, kaffir lime leaves, galangal, chili oil, and succulent tiger prawns.",
    tags: [{ label: "★ Signature", cls: "star" }, { label: "🌶️ Zesty & Hot", cls: "hot" }],
    img: "./assets/dish-tom-yum.jpg"
  },
  {
    id: "cream-chicken-soup",
    name: "Cream of Chicken Soup",
    category: "soups",
    price: "LKR 930",
    desc: "Velvety, slow-simmered chicken velouté finished with tender shredded chicken, herbs, and warm toasted croutons.",
    tags: [{ label: "Comfort Classic", cls: "" }],
    img: "./assets/dish-tom-yum.jpg"
  },
  {
    id: "sweet-corn-soup",
    name: "Sweet Corn with Egg Soup",
    category: "soups",
    price: "LKR 1,072",
    desc: "Golden Chinese-style sweet corn broth swirled with delicate egg drop ribbons and white pepper.",
    tags: [{ label: "Light Starter", cls: "" }],
    img: "./assets/dish-tom-yum.jpg"
  },
  {
    id: "devilled-chicken",
    name: "Sri Lankan Devilled Chicken",
    category: "soups",
    price: "LKR 1,650",
    desc: "Crispy wok-fried chicken glazed in sweet, fiery chili-tomato sauce with bell peppers, big onion petals, and banana peppers.",
    tags: [{ label: "🔥 Spicy Favorite", cls: "hot" }],
    img: "./assets/dish-nasi-goreng.jpg"
  },

  // Chef's Mains
  {
    id: "thai-red-prawns",
    name: "Thai Red Curry Prawns with Steam Rice",
    category: "mains",
    price: "LKR 3,289",
    desc: "Plump lagoon prawns simmered in rich coconut Thai red curry with sweet basil, served alongside fluffy steamed rice.",
    tags: [{ label: "★ Chef's Pick", cls: "star" }, { label: "🦐 Seafood", cls: "" }],
    img: "./assets/dish-tom-yum.jpg"
  },
  {
    id: "grilled-chicken-plate",
    name: "Grilled Chicken with Boiled Veg & Steam Rice",
    category: "mains",
    price: "LKR 3,003",
    desc: "Char-grilled herb chicken breast served with buttered seasonal vegetables, pepper jus, and steamed fragrant rice.",
    tags: [{ label: "High Protein", cls: "" }],
    img: "./assets/dish-pasta.jpg"
  },
  {
    id: "chicken-maryland",
    name: "Chicken Maryland with Fries & Salad",
    category: "mains",
    price: "LKR 3,146",
    desc: "Golden crumbed chicken fillet served with crispy French fries, garden salad, and tangy house tartar dip.",
    tags: [{ label: "Hearty Plate", cls: "" }],
    img: "./assets/dish-pasta.jpg"
  },
  {
    id: "beef-steak",
    name: "Seared Beef Steak with Boiled Veg & Rice",
    category: "mains",
    price: "LKR 3,432",
    desc: "Tender pan-seared beef steak finished with cracked black pepper sauce, steamed rice, and crisp garden greens.",
    tags: [{ label: "Chef's Grill", cls: "star" }],
    img: "./assets/open-kitchen.jpg"
  }
];

/* ==========================================================================
   1. Studio-Grade Fluid Noodle Ribbon Vortex + Real Logo Preloader (5.4s)
   ========================================================================== */
window.addEventListener("DOMContentLoaded", () => {
  const preloader = document.getElementById("preloader");
  const canvas = document.getElementById("noodleCanvas");
  const fillEl = document.getElementById("preloaderFill");
  const pctEl = document.getElementById("preloaderPct");
  const skipBtn = document.getElementById("skipIntroBtn");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const DURATION = 5400; // 5.4 seconds
  let finished = false;
  let rafId = null;

  const finishPreloader = () => {
    if (finished) return;
    finished = true;
    if (rafId) cancelAnimationFrame(rafId);
    document.body.classList.add("is-ready");
    if (preloader) preloader.classList.add("is-done");
  };

  if (reducedMotion || !preloader || !canvas) {
    finishPreloader();
  } else {
    skipBtn?.addEventListener("click", finishPreloader);

    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = window.innerWidth;
    let h = window.innerHeight;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    // 5 silky lacquer-red & porcelain-ivory noodle ribbons spiraling into the logo medallion
    const strands = [
      { angleOffset: 0, width: 5.5, color: "#c81d25", speed: 1.05, waveAmp: 18, phase: 0 },
      { angleOffset: 1.25, width: 4.2, color: "#e62e38", speed: 1.18, waveAmp: 14, phase: 1.4 },
      { angleOffset: 2.5, width: 3.4, color: "#a5151c", speed: 0.96, waveAmp: 20, phase: 2.8 },
      { angleOffset: 3.8, width: 2.6, color: "rgba(250, 246, 240, 0.72)", speed: 1.25, waveAmp: 12, phase: 4.1 },
      { angleOffset: 5.05, width: 4.8, color: "#d9232d", speed: 1.08, waveAmp: 16, phase: 5.2 }
    ];

    const startTime = performance.now();

    function drawFrame(now) {
      if (finished) return;
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / DURATION, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 2.2);

      // Update smooth percentage & hairline progress bar
      if (fillEl) fillEl.style.transform = `scaleX(${easedProgress})`;
      if (pctEl) pctEl.textContent = `${String(Math.round(easedProgress * 100)).padStart(2, "0")}%`;

      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2 - 46; // Aligns cleanly with the logo medallion center
      const maxR = Math.hypot(w, h) * 0.56;
      const targetR = 98; // Exact radius around the 186px real logo medallion

      // Phase: 0 -> 0.55 ribbons spiral tightly inward; 0.55 -> 1.0 graceful orbital glide & soft fade
      const spiralT = Math.min(progress / 0.55, 1);
      const easeSpiral = 1 - Math.pow(1 - spiralT, 3);
      const ribbonFade = progress > 0.72 ? Math.max(0.18, 1 - (progress - 0.72) / 0.28) : 1;

      strands.forEach((s) => {
        const points = 54;
        ctx.beginPath();
        for (let i = 0; i <= points; i++) {
          const seg = i / points; // 0 = tail, 1 = leading tip
          const localProgress = Math.max(0, Math.min(1, easeSpiral * 1.15 - (1 - seg) * 0.32));
          const r = maxR * (1 - localProgress) + targetR * localProgress;
          const wave = Math.sin(seg * 8 + elapsed * 0.0055 + s.phase) * s.waveAmp * (1 - localProgress * 0.78);
          const theta = s.angleOffset + elapsed * 0.0022 * s.speed + seg * 2.9 + localProgress * 3.2;

          const x = cx + Math.cos(theta) * (r + wave);
          const y = cy + Math.sin(theta) * (r + wave);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.strokeStyle = s.color;
        ctx.lineWidth = s.width * (1 - easeSpiral * 0.25);
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.globalAlpha = ribbonFade * 0.92;
        ctx.shadowBlur = 18;
        ctx.shadowColor = "rgba(200, 29, 37, 0.5)";
        ctx.stroke();
      });

      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;

      if (progress < 1) {
        rafId = requestAnimationFrame(drawFrame);
      } else {
        window.removeEventListener("resize", resize);
        finishPreloader();
      }
    }

    rafId = requestAnimationFrame(drawFrame);
  }

  initScrollEffects();
  initEmberCanvas();
  initMagneticButtons();
  initTiltCards();
  initPromotions();
  initOrderBag();
  initMenuSystem();
  initCounters();
  initLiveColomboHours();
  initDialogsAndNav();

  const yearEl = document.getElementById("yearNow");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});

/* ==========================================================================
   2. Scroll Progress, Header, Hero Parallax, Sticky CTA & Reveal Observer
   ========================================================================== */
function initScrollEffects() {
  const progressBar = document.getElementById("scrollProgress");
  const header = document.getElementById("siteHeader");
  const heroImg = document.getElementById("heroParallax");
  const stickyCta = document.getElementById("stickyCta");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(scrollY / docHeight, 1) : 0;

      if (progressBar) progressBar.style.transform = `scaleX(${progress})`;
      if (header) header.classList.toggle("scrolled", scrollY > 40);
      if (stickyCta) stickyCta.classList.toggle("is-visible", scrollY > 520);

      if (heroImg && !reducedMotion && scrollY < window.innerHeight * 1.2) {
        const offset = scrollY * 0.18;
        heroImg.style.transform = `translate3d(0, ${offset}px, 0) scale(1.06)`;
      }
      ticking = false;
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Scroll Reveal Observer
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reducedMotion) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
}

/* ==========================================================================
   3. Interactive Wok-Ember Particle Canvas
   ========================================================================== */
function initEmberCanvas() {
  const canvas = document.getElementById("emberCanvas");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const ctx = canvas.getContext("2d");
  let w = 0;
  let h = 0;
  const pointer = { x: -999, y: -999 };
  const embers = [];
  const COUNT = window.innerWidth < 768 ? 22 : 42;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawn(randomY = false) {
    return {
      x: Math.random() * w,
      y: randomY ? Math.random() * h : h + 10 + Math.random() * 40,
      r: 1 + Math.random() * 2.4,
      vy: 0.35 + Math.random() * 0.85,
      vx: (Math.random() - 0.5) * 0.45,
      alpha: 0.25 + Math.random() * 0.65,
      hue: Math.random() > 0.35 ? 36 : 12, // Gold & crimson sparks
      wobble: Math.random() * Math.PI * 2
    };
  }

  resize();
  for (let i = 0; i < COUNT; i++) embers.push(spawn(true));

  window.addEventListener("resize", resize);
  const hero = document.getElementById("hero");
  if (hero) {
    hero.addEventListener("pointermove", (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    });
    hero.addEventListener("pointerleave", () => {
      pointer.x = -999;
      pointer.y = -999;
    });
  }

  function tick() {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < embers.length; i++) {
      const p = embers[i];
      p.wobble += 0.025;
      p.y -= p.vy;
      p.x += p.vx + Math.sin(p.wobble) * 0.28;

      // Subtle cursor repulsion
      const dx = p.x - pointer.x;
      const dy = p.y - pointer.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 110 && dist > 0) {
        const force = (110 - dist) / 110;
        p.x += (dx / dist) * force * 2.2;
        p.y += (dy / dist) * force * 2.2;
      }

      const fadeTop = Math.min(1, p.y / (h * 0.35));
      const a = Math.max(0, p.alpha * fadeTop);

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${p.hue}, 95%, 64%, ${a})`;
      ctx.shadowBlur = 10;
      ctx.shadowColor = `hsla(${p.hue}, 95%, 55%, ${a})`;
      ctx.fill();

      if (p.y < -20 || p.x < -20 || p.x > w + 20) {
        embers[i] = spawn(false);
      }
    }
    requestAnimationFrame(tick);
  }
  tick();
}

/* ==========================================================================
   4. Magnetic Buttons & 3D Tilt Spotlight Cards
   ========================================================================== */
function initMagneticButtons() {
  if (window.matchMedia("(pointer: coarse)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  document.querySelectorAll(".magnetic").forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.18;
      const y = (e.clientY - r.top - r.height / 2) * 0.22;
      btn.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });
    btn.addEventListener("pointerleave", () => {
      btn.style.transform = "";
    });
  });
}

function initTiltCards() {
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("[data-add-bag]")) return;
      const id = card.dataset.dishId;
      const dish = MENU_ITEMS.find((m) => m.id === id);
      if (dish) openDishModal(dish);
    });

    if (coarse || reduced) return;

    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const px = e.clientX - r.left;
      const py = e.clientY - r.top;
      card.style.setProperty("--mx", `${px}px`);
      card.style.setProperty("--my", `${py}px`);

      const rotY = ((px / r.width) - 0.5) * 6;
      const rotX = ((py / r.height) - 0.5) * -6;
      card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

/* ==========================================================================
   4.5 Current Available Promotions (Filter, Copy Code, Claim to Reservation)
   ========================================================================== */
function initPromotions() {
  const promoTabs = document.querySelectorAll("#promoTabs .promo-tab");
  const promoCards = document.querySelectorAll("#promoGrid .promo-card");

  promoTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      promoTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      const cat = tab.dataset.promoCat;
      promoCards.forEach((card) => {
        const match = cat === "all" || card.dataset.promoCat === cat;
        card.classList.toggle("is-hidden", !match);
        if (match) {
          card.style.animation = "none";
          void card.offsetWidth;
          card.style.animation = "cardPop 0.45s cubic-bezier(0.16, 1, 0.3, 1) both";
        }
      });
    });
  });

  // One-click Copy Promo Code with feedback
  document.querySelectorAll(".copy-code-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const code = btn.dataset.copyCode;
      if (!code) return;
      try {
        await navigator.clipboard.writeText(code);
      } catch {
        // Fallback if clipboard blocked
      }
      const orig = btn.innerHTML;
      btn.innerHTML = `✓ Copied <strong>${escapeHtml(code)}</strong>`;
      btn.style.borderColor = "#22c55e";
      setTimeout(() => {
        btn.innerHTML = orig;
        btn.style.borderColor = "";
      }, 1800);
    });
  });

  // Claim Promo -> Opens Reservation Modal with Promo Pre-filled in Notes
  document.querySelectorAll("[data-claim-promo]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const promoName = btn.dataset.claimPromo;
      const reserveDialog = document.getElementById("reserveDialog");
      const notesInput = document.querySelector('#reserveForm input[name="notes"]');
      if (notesInput && promoName) {
        notesInput.value = `Promo: ${promoName}`;
      }
      reserveDialog?.showModal();
    });
  });
}

/* ==========================================================================
   4.7 Modern Slide-Over Order Bag + Promo Codes + WhatsApp Checkout
   ========================================================================== */
const bagState = {
  items: new Map(), // id -> qty
  mode: "Takeaway Pickup (15-20 min)",
  promoCode: null,
  discountPct: 0
};

const PROMO_RULES = {
  LUNCH20: { pct: 20, label: "20% Lunch Combo Discount Applied" },
  WOK15: { pct: 15, label: "15% Group Feast Discount Applied" },
  NIGHTWOK: { pct: 10, label: "10% Late-Night Wok Discount Applied" },
  WOKFEAST: { pct: 10, label: "10% Wok Feast Welcome Discount Applied" }
};

function parseLkr(priceStr) {
  const num = parseInt(String(priceStr).replace(/[^\d]/g, ""), 10);
  return Number.isFinite(num) ? num : 1500;
}

function formatLkr(num) {
  return `LKR ${Math.round(num).toLocaleString("en-LK")}`;
}

let toastTimer;
function showToast(msg) {
  const el = document.getElementById("cwToast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2300);
}

function addToBag(dishId) {
  const dish = MENU_ITEMS.find((m) => m.id === dishId);
  if (!dish) return;
  bagState.items.set(dishId, (bagState.items.get(dishId) || 0) + 1);
  renderBag();

  const countEl = document.getElementById("bagCount");
  if (countEl) {
    countEl.classList.remove("bump");
    void countEl.offsetWidth;
    countEl.classList.add("bump");
    setTimeout(() => countEl.classList.remove("bump"), 300);
  }
  showToast(`✓ Added ${dish.name} to your Wok Bag`);
}

function renderBag() {
  const listEl = document.getElementById("bagItems");
  const countEl = document.getElementById("bagCount");
  const subEl = document.getElementById("bagSubtotal");
  const discRow = document.getElementById("bagDiscountRow");
  const discEl = document.getElementById("bagDiscount");
  const totalEl = document.getElementById("bagTotal");
  const waBtn = document.getElementById("bagWhatsappBtn");
  if (!listEl) return;

  let totalQty = 0;
  let subtotal = 0;
  const lines = [];

  bagState.items.forEach((qty, id) => {
    const dish = MENU_ITEMS.find((m) => m.id === id);
    if (!dish) return;
    const unit = parseLkr(dish.price);
    totalQty += qty;
    subtotal += unit * qty;
    lines.push({ dish, qty, unit });
  });

  if (countEl) countEl.textContent = String(totalQty);

  if (!lines.length) {
    listEl.innerHTML = `
      <div class="bag-empty">
        <span style="font-size:2rem">🥢</span>
        <strong>Your wok bag is empty</strong>
        <p>Tap <em>+ Add</em> on any dish from the menu to build an instant WhatsApp pickup order.</p>
      </div>`;
    if (subEl) subEl.textContent = "LKR 0";
    if (discRow) discRow.hidden = true;
    if (totalEl) totalEl.textContent = "LKR 0";
    waBtn?.classList.add("is-disabled");
    return;
  }

  listEl.innerHTML = lines
    .map(
      ({ dish, qty, unit }) => `
      <div class="bag-row">
        <img src="${dish.img}" alt="${escapeHtml(dish.name)}" />
        <div class="bag-row-info">
          <strong>${escapeHtml(dish.name)}</strong>
          <span>${formatLkr(unit * qty)}</span>
        </div>
        <div class="qty-ctrl">
          <button type="button" data-bag-dec="${dish.id}" aria-label="Decrease quantity">−</button>
          <span>${qty}</span>
          <button type="button" data-bag-inc="${dish.id}" aria-label="Increase quantity">+</button>
        </div>
      </div>`
    )
    .join("");

  listEl.querySelectorAll("[data-bag-dec]").forEach((b) =>
    b.addEventListener("click", () => {
      const id = b.dataset.bagDec;
      const next = (bagState.items.get(id) || 1) - 1;
      if (next <= 0) bagState.items.delete(id);
      else bagState.items.set(id, next);
      renderBag();
    })
  );

  listEl.querySelectorAll("[data-bag-inc]").forEach((b) =>
    b.addEventListener("click", () => {
      const id = b.dataset.bagInc;
      bagState.items.set(id, (bagState.items.get(id) || 0) + 1);
      renderBag();
    })
  );

  const discount = bagState.discountPct ? (subtotal * bagState.discountPct) / 100 : 0;
  const grand = Math.max(0, subtotal - discount);

  if (subEl) subEl.textContent = formatLkr(subtotal);
  if (discRow) discRow.hidden = discount <= 0;
  if (discEl) discEl.textContent = `-${formatLkr(discount)}`;
  if (totalEl) totalEl.textContent = formatLkr(grand);

  const summaryLines = lines
    .map(({ dish, qty, unit }) => `• ${qty}x ${dish.name} (${formatLkr(unit * qty)})`)
    .join("\n");
  const promoText = bagState.promoCode ? `\nPromo Code: ${bagState.promoCode} (-${bagState.discountPct}%)` : "";
  const msg = encodeURIComponent(
    `Hello Crystal Wok Colombo 08! I'd like to place a ${bagState.mode} order:\n\n${summaryLines}${promoText}\n\nEstimated Total: ${formatLkr(grand)}`
  );

  if (waBtn) {
    waBtn.href = `https://wa.me/94774998185?text=${msg}`;
    waBtn.classList.remove("is-disabled");
  }
}

function initOrderBag() {
  const openBtn = document.getElementById("openBagBtn");
  const closeBtn = document.getElementById("closeBagBtn");
  const drawer = document.getElementById("bagDrawer");
  const backdrop = document.getElementById("bagBackdrop");
  const promoInput = document.getElementById("bagPromoInput");
  const applyBtn = document.getElementById("applyPromoBtn");
  const promoMsg = document.getElementById("bagPromoMsg");

  const setOpen = (open) => {
    drawer?.classList.toggle("is-open", open);
    backdrop?.classList.toggle("is-open", open);
    drawer?.setAttribute("aria-hidden", String(!open));
    backdrop?.setAttribute("aria-hidden", String(!open));
  };

  openBtn?.addEventListener("click", () => setOpen(true));
  closeBtn?.addEventListener("click", () => setOpen(false));
  backdrop?.addEventListener("click", () => setOpen(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer?.classList.contains("is-open")) setOpen(false);
  });

  // Signature Bento + Add buttons
  document.querySelectorAll("[data-add-bag]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      addToBag(btn.dataset.addBag);
    });
  });

  // Order Mode toggle
  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".mode-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      bagState.mode = btn.dataset.orderMode;
      renderBag();
    });
  });

  // Promo Code Application
  applyBtn?.addEventListener("click", () => {
    const code = (promoInput?.value || "").trim().toUpperCase();
    const rule = PROMO_RULES[code];
    if (rule) {
      bagState.promoCode = code;
      bagState.discountPct = rule.pct;
      if (promoMsg) {
        promoMsg.style.color = "#16a34a";
        promoMsg.textContent = `✓ ${rule.label}`;
      }
      renderBag();
    } else {
      bagState.promoCode = null;
      bagState.discountPct = 0;
      if (promoMsg) {
        promoMsg.style.color = "#c81d25";
        promoMsg.textContent = "Try LUNCH20, WOK15, NIGHTWOK, or WOKFEAST";
      }
      renderBag();
    }
  });

  renderBag();
}

/* ==========================================================================
   5. Interactive Menu Filter, Sliding Tab Pill & Instant Search
   ========================================================================== */
function initMenuSystem() {
  const grid = document.getElementById("menuGrid");
  const tabsWrap = document.getElementById("menuTabs");
  const indicator = document.getElementById("tabIndicator");
  const searchInput = document.getElementById("menuSearch");
  if (!grid || !tabsWrap) return;

  let activeCat = "all";
  let query = "";

  function moveIndicator(btn) {
    if (!indicator || !btn) return;
    indicator.style.width = `${btn.offsetWidth}px`;
    indicator.style.transform = `translateX(${btn.offsetLeft}px)`;
  }

  function render() {
    const q = query.trim().toLowerCase();
    const filtered = MENU_ITEMS.filter((item) => {
      const matchCat = activeCat === "all" || item.category === activeCat;
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.tags.some((t) => t.label.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });

    if (!filtered.length) {
      grid.innerHTML = `<div class="menu-empty">No dishes matched "<strong>${escapeHtml(query)}</strong>". Try searching for <em>Nasi Goreng</em>, <em>Kottu</em>, <em>Tom Yum</em>, or <em>Vegan</em>.</div>`;
      return;
    }

    grid.innerHTML = filtered
      .map(
        (item, idx) => `
      <article class="menu-item" data-dish-id="${item.id}" style="animation-delay: ${Math.min(idx * 35, 280)}ms" tabindex="0" role="button" aria-label="View details for ${escapeHtml(item.name)}">
        <div class="menu-item-head">
          <img src="${item.img}" alt="${escapeHtml(item.name)}" class="menu-thumb" loading="lazy" />
          <div style="flex:1;min-width:0">
            <div class="menu-item-top">
              <h4>${escapeHtml(item.name)}</h4>
              <span class="menu-item-price">${escapeHtml(item.price)}</span>
            </div>
            <p>${escapeHtml(item.desc)}</p>
          </div>
        </div>
        <div class="menu-item-footer">
          <div class="menu-item-tags">
            ${item.tags.map((t) => `<span class="mini-badge ${t.cls}">${escapeHtml(t.label)}</span>`).join("")}
          </div>
          <button type="button" class="menu-add-btn" data-add-bag="${item.id}">+ Add</button>
        </div>
      </article>
    `
      )
      .join("");

    grid.querySelectorAll(".menu-item").forEach((el) => {
      const open = () => {
        const dish = MENU_ITEMS.find((m) => m.id === el.dataset.dishId);
        if (dish) openDishModal(dish);
      };
      el.addEventListener("click", (e) => {
        const addBtn = e.target.closest("[data-add-bag]");
        if (addBtn) {
          e.stopPropagation();
          addToBag(addBtn.dataset.addBag);
          return;
        }
        open();
      });
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  const tabs = tabsWrap.querySelectorAll(".tab-btn");
  tabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabs.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      activeCat = btn.dataset.cat;
      moveIndicator(btn);
      render();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      query = e.target.value;
      render();
    });
  }

  // Initial render + position indicator after fonts load
  render();
  const activeBtn = tabsWrap.querySelector(".tab-btn.active");
  requestAnimationFrame(() => moveIndicator(activeBtn));
  window.addEventListener("resize", () => moveIndicator(tabsWrap.querySelector(".tab-btn.active")));
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* ==========================================================================
   6. Animated Counters
   ========================================================================== */
function initCounters() {
  const counters = document.querySelectorAll(".counter");
  if (!counters.length) return;

  const animate = (el) => {
    const target = parseFloat(el.dataset.target || "0");
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const duration = 1200;
    const start = performance.now();

    function step(now) {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = (target * eased).toFixed(decimals);
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  };

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach((c) => io.observe(c));
  } else {
    counters.forEach((c) => {
      c.textContent = parseFloat(c.dataset.target).toFixed(parseInt(c.dataset.decimals || "0", 10));
    });
  }
}

/* ==========================================================================
   7. Live Colombo (Asia/Colombo) Open/Closed Status
   ========================================================================== */
function initLiveColomboHours() {
  const heroStatus = document.getElementById("heroOpenStatus");
  const hoursHint = document.getElementById("liveHoursHint");

  try {
    const nowColombo = new Date(
      new Date().toLocaleString("en-US", { timeZone: "Asia/Colombo" })
    );
    const hour = nowColombo.getHours();
    const isOpen = hour >= 11 && hour < 23;

    if (heroStatus) {
      heroStatus.textContent = isOpen
        ? "Open Now in Colombo · Until 11:00 PM"
        : "Opens Daily at 11:00 AM · Colombo 08";
    }
    if (hoursHint) {
      hoursHint.textContent = isOpen
        ? "● Currently open — walk-ins & Uber Eats orders welcome"
        : "○ Currently closed — pre-book a table for tomorrow";
      hoursHint.style.color = isOpen ? "#15803d" : "#c81d25";
    }
  } catch {
    if (hoursHint) hoursHint.textContent = "Open every day from 11:00 AM to 11:00 PM";
  }
}

/* ==========================================================================
   8. Native <dialog> Modals (Reservation + Dish Detail) & Mobile Nav
   ========================================================================== */
function openDishModal(dish) {
  const dialog = document.getElementById("dishDialog");
  if (!dialog) return;

  document.getElementById("dishModalMedia").innerHTML = `<img src="${dish.img}" alt="${escapeHtml(dish.name)}" />`;
  document.getElementById("dishModalBadges").innerHTML = dish.tags
    .map((t) => `<span class="mini-badge ${t.cls}">${escapeHtml(t.label)}</span>`)
    .join("");
  document.getElementById("dishModalTitle").textContent = dish.name;
  document.getElementById("dishModalPrice").textContent = dish.price;
  document.getElementById("dishModalDesc").textContent = dish.desc;

  dialog.showModal();
}

function initDialogsAndNav() {
  const reserveDialog = document.getElementById("reserveDialog");
  const dishDialog = document.getElementById("dishDialog");
  const reserveForm = document.getElementById("reserveForm");
  const reserveFormView = document.getElementById("reserveFormView");
  const reserveSuccessView = document.getElementById("reserveSuccessView");
  const reserveSummaryText = document.getElementById("reserveSummaryText");
  const whatsappLink = document.getElementById("whatsappConfirmLink");
  const reserveResetBtn = document.getElementById("reserveResetBtn");
  const reserveDate = document.getElementById("reserveDate");

  // Default date = today
  if (reserveDate) {
    const today = new Date().toISOString().split("T")[0];
    reserveDate.value = today;
    reserveDate.min = today;
  }

  // Open reservation dialog from any trigger
  document.querySelectorAll("[data-open-reserve]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (dishDialog?.open) dishDialog.close();
      closeMobileMenu();
      reserveDialog?.showModal();
    });
  });

  // Close buttons + backdrop light-dismiss
  [reserveDialog, dishDialog].forEach((dlg) => {
    if (!dlg) return;
    dlg.querySelectorAll("[data-close-dialog]").forEach((btn) =>
      btn.addEventListener("click", () => dlg.close())
    );
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg) dlg.close();
    });
  });

  // Reservation submission -> Instant WhatsApp + summary
  if (reserveForm) {
    reserveForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(reserveForm);
      const name = fd.get("name");
      const phone = fd.get("phone");
      const date = fd.get("date");
      const time = fd.get("time");
      const guests = fd.get("guests");
      const notes = fd.get("notes") || "None";

      reserveSummaryText.textContent = `Thank you, ${name}! Your table for ${guests} on ${date} at ${time} is ready to confirm with our Colombo 08 host desk.`;

      const waMsg = encodeURIComponent(
        `Hello Crystal Wok! I'd like to reserve a table:\n• Name: ${name}\n• Phone: ${phone}\n• Date: ${date}\n• Time: ${time}\n• Party: ${guests}\n• Notes: ${notes}`
      );
      whatsappLink.href = `https://wa.me/94774998185?text=${waMsg}`;

      reserveFormView.hidden = true;
      reserveSuccessView.hidden = false;
    });
  }

  if (reserveResetBtn) {
    reserveResetBtn.addEventListener("click", () => {
      reserveForm?.reset();
      if (reserveDate) reserveDate.value = new Date().toISOString().split("T")[0];
      reserveSuccessView.hidden = true;
      reserveFormView.hidden = false;
    });
  }

  // Mobile Menu Drawer
  const menuBtn = document.getElementById("mobileMenuBtn");
  const drawer = document.getElementById("mobileDrawer");

  function closeMobileMenu() {
    menuBtn?.classList.remove("is-open");
    drawer?.classList.remove("is-open");
    menuBtn?.setAttribute("aria-expanded", "false");
    drawer?.setAttribute("aria-hidden", "true");
  }

  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      const open = !drawer.classList.contains("is-open");
      menuBtn.classList.toggle("is-open", open);
      drawer.classList.toggle("is-open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
      drawer.setAttribute("aria-hidden", String(!open));
    });

    drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMobileMenu));
  }
}
