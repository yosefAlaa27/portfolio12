(() => {
  'use strict';

  const USER_EMAIL = 'yosefsa2027@gmail.com';
  const CERT_FULL_ID = '21cc2dca-3b84-4930-9adc-b02cd268aabd';

  const CPP_STORE_SOURCE = `#include <iostream>
using namespace std;

// ================= Constants =================
const int PRODUCT_COUNT = 5;
const double SILVER_LIMIT = 200.0;   // subtotal from 200 EGP -> Silver discount
const double GOLD_LIMIT = 500.0;     // subtotal from 500 EGP -> Gold discount
const double SILVER_RATE = 0.05;     // 5% discount
const double GOLD_RATE = 0.10;       // 10% discount

// ================= Arrays =================
string names[PRODUCT_COUNT] = {"Bread", "Milk", "Rice", "Eggs", "Juice"};
double prices[PRODUCT_COUNT] = {15, 25, 40, 60, 20};
int stock[PRODUCT_COUNT] = {20, 15, 30, 10, 18};
int cart[PRODUCT_COUNT] = {0, 0, 0, 0, 0};

// ================= Functions =================
int readNumber(string message, int minimum, int maximum) {
    int number;
    cout << message;
    cin >> number;
    while (number < minimum || number > maximum) {
        cout << "Invalid! Enter a number from " << minimum << " to " << maximum << ": ";
        cin >> number;
    }
    return number;
}

void showProducts() {
    cout << "\\n========== PRODUCT LIST ==========\\n";
    for (int i = 0; i < PRODUCT_COUNT; i++) {
        cout << i + 1 << ". " << names[i] << " - " << prices[i] << " EGP - ";
        if (stock[i] == 0) cout << "Out of stock\\n";
        else cout << "Stock: " << stock[i] << "\\n";
    }
    cout << "==================================\\n";
}

double calculateSubtotal() {
    double subtotal = 0;
    for (int i = 0; i < PRODUCT_COUNT; i++) subtotal += cart[i] * prices[i];
    return subtotal;
}

double getDiscountRate(double subtotal) {
    if (subtotal >= GOLD_LIMIT) return GOLD_RATE;
    else if (subtotal >= SILVER_LIMIT) return SILVER_RATE;
    return 0;
}

void showCart() {
    double subtotal = calculateSubtotal();
    cout << "\\n=============== YOUR CART ===============\\n";
    if (subtotal == 0) {
        cout << "Your cart is empty.\\n";
    } else {
        for (int i = 0; i < PRODUCT_COUNT; i++) {
            if (cart[i] > 0) {
                cout << names[i] << " - " << cart[i] << " x " << prices[i]
                     << " EGP = " << cart[i] * prices[i] << " EGP\\n";
            }
        }
        cout << "-----------------------------------------\\n";
        cout << "Subtotal: " << subtotal << " EGP\\n";
    }
}

void addToCart() {
    showProducts();
    int productId = readNumber("Enter product ID: ", 1, PRODUCT_COUNT);
    int index = productId - 1;
    if (stock[index] == 0) {
        cout << names[index] << " is out of stock!\\n";
    } else {
        int quantity = readNumber("Enter quantity: ", 1, stock[index]);
        cart[index] += quantity;
        stock[index] -= quantity;
        cout << quantity << " x " << names[index] << " added to your cart.\\n";
    }
}

void checkout() {
    double subtotal = calculateSubtotal();
    if (subtotal == 0) {
        cout << "\\nYour cart is empty! Add a product first.\\n";
    } else {
        showCart();
        double discountRate = getDiscountRate(subtotal);
        double discountAmount = subtotal * discountRate;
        double finalTotal = subtotal - discountAmount;
        cout << "Discount (" << discountRate * 100 << "%): " << discountAmount << " EGP\\n";
        cout << "Final total: " << finalTotal << " EGP\\n";
        if (discountRate > 0) cout << "Status: Order confirmed - discount applied!\\n";
        else cout << "Status: Order confirmed - no discount.\\n";
        cout << "Thank you for your purchase!\\n";
        for (int i = 0; i < PRODUCT_COUNT; i++) cart[i] = 0;
    }
}

int main() {
    int choice;
    cout << "=====================================\\n";
    cout << "     Welcome to the Mini Store!      \\n";
    cout << "=====================================\\n";
    do {
        cout << "\\n------------- MAIN MENU -------------\\n";
        cout << "1. Display products\\n2. Add a product to the cart\\n";
        cout << "3. View cart\\n4. Checkout\\n5. Exit\\nChoose an option: ";
        cin >> choice;
        switch (choice) {
            case 1: showProducts(); break;
            case 2: addToCart(); break;
            case 3: showCart(); break;
            case 4: checkout(); break;
            case 5: cout << "Goodbye!\\n"; break;
            default: cout << "Invalid choice! Please choose from 1 to 5.\\n";
        }
    } while (choice != 5);
    return 0;
}`;

  const PROJECTS = [
    {
      id: 'mizan-360',
      number: '01',
      category: 'app',
      categoryLabel: 'Application',
      status: 'Completed (APK)',
      statusDone: true,
      title: 'Mizan 360',
      summary:
        'A comprehensive digital wellbeing and productivity Android app featuring habit tracking, full-screen reminders, focus timers, app-usage limits, and cloud sync.',
      tools: ['Vibe Coding', 'Android APK', 'Firebase Auth', 'Wellbeing Tools'],
      problem:
        'Digital distractions and unorganized routines make it hard for students and daily users to stay consistent with their goals and manage screen time effectively.',
      solution:
        'Designed and built an end-to-end Android application using AI-assisted prototyping (Vibe Coding), integrating a Focus Timer with floating session controls, habit alarms, app-limit Zen Pause rules, bilingual support, custom themes, and account sync.',
      note: 'Built through Vibe Coding & product architecture — source code available on GitHub.',
      repoUrl: 'https://github.com/yosefAlaa27/calm_companion',
      visualType: 'mizan',
      iconSrc: './assets/mizan-icon.jpg',
      gallery: [
        { src: './assets/mizan-screen-today.jpg', alt: 'Mizan 360 Today habits and focus screen' },
        { src: './assets/mizan-screen-wellbeing.jpg', alt: 'Mizan 360 Digital Wellbeing screen time analytics' },
      ],
    },
    {
      id: 'smart-bin',
      number: '02',
      category: 'iot',
      categoryLabel: 'Smart Systems',
      status: 'Prototype',
      statusDone: false,
      reversed: true,
      title: 'Smart Trash Bin',
      summary:
        'An automated waste management prototype equipped with internal ultrasonic sensors for touchless lid opening and a buzzer alert system when capacity is reached.',
      tools: ['Proximity Sensors', 'Arduino Uno', 'Buzzer Alert', 'Automation'],
      problem:
        'Standard waste bins require physical contact and provide no warning before overflowing.',
      solution:
        'Integrated ultrasonic motion and fill-level sensors that open the lid automatically on approach and trigger an audible buzzer alert once capacity is reached.',
      note: 'Applied hardware-software integration prototype demonstrating sensor-driven automation.',
      repoUrl: '',
      visualType: 'smart-bin',
      imageSrc: './assets/smart-bin.jpg',
      imageAlt: 'Smart Trash Bin prototype showing ultrasonic sensors, Arduino Uno, breadboard, and buzzer wiring',
      caption: 'Hardware Prototype',
    },
    {
      id: 'cpp-project',
      number: '03',
      category: 'cpp',
      categoryLabel: 'C++',
      status: 'Completed (C++)',
      statusDone: true,
      title: 'Mini Store — C++ Supermarket POS',
      summary:
        'An interactive C++ console supermarket menu and billing system managing 5 products, live stock tracking, validated cart operations, and automatic Silver (5%) & Gold (10%) tiered discounts.',
      tools: ['C++', 'Parallel Arrays', 'Input Validation', 'Tiered Discounts'],
      problem:
        'Building a dependable command-line supermarket checkout flow that prevents invalid input, tracks inventory accurately, and applies tiered discount rules automatically.',
      solution:
        'Architected modular C++ functions (readNumber, showProducts, addToCart, showCart, checkout) backed by synchronized product, price, stock, and cart arrays with Silver (>=200 EGP) and Gold (>=500 EGP) discount tiers.',
      note: 'Try the live interactive C++ console simulator directly on the card or switch to C++ Code to inspect the full implementation.',
      repoUrl: '',
      visualType: 'cpp-store',
      imageSrc: './assets/cpp-sculpture.jpg',
      imageAlt: 'Mini Store C++ Supermarket POS console application',
      caption: 'C++ Console POS',
    },
  ];

  // ==========================================================================
  // THEME TOGGLE & STUDIO PALETTE SWITCHER
  // ==========================================================================
  const themeToggle = document.getElementById('themeToggle');
  const root = document.documentElement;
  const pageStorageKey = document.body.dataset.themeKey || 'ya-portfolio-theme';
  const defaultTheme = document.body.dataset.defaultTheme || 'paper';
  let update3DTheme = null;

  function isDarkTheme(theme) {
    return theme === 'obsidian' || theme === 'navy-midnight' || theme === 'nordic-slate';
  }

  function applyTheme(theme) {
    if (theme && theme !== 'paper') {
      root.setAttribute('data-theme', theme);
    } else {
      root.removeAttribute('data-theme');
    }
    try {
      localStorage.setItem(pageStorageKey, theme || 'paper');
    } catch (_) {}

    const icon = document.getElementById('themeIcon');
    if (icon) {
      icon.setAttribute('data-lucide', isDarkTheme(theme) ? 'sun' : 'moon');
      if (window.lucide) window.lucide.createIcons();
    }

    document.querySelectorAll('.swatch-btn[data-set-theme]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.setTheme === (theme || 'paper'));
    });

    if (typeof update3DTheme === 'function') {
      update3DTheme(theme || 'paper');
    }
  }

  let savedTheme = defaultTheme;
  try {
    savedTheme = localStorage.getItem(pageStorageKey) || defaultTheme;
  } catch (_) {}
  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') || 'paper';
      if (document.body.classList.contains('v2-edition')) {
        const next = isDarkTheme(current) ? 'navy-porcelain' : 'navy-midnight';
        applyTheme(next);
      } else {
        const next = current === 'obsidian' ? 'paper' : 'obsidian';
        applyTheme(next);
      }
    });
  }

  document.querySelectorAll('.swatch-btn[data-set-theme]').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyTheme(btn.dataset.setTheme);
      showToast(`Theme switched — ${btn.getAttribute('title') || btn.dataset.setTheme}`);
    });
  });

  // ==========================================================================
  // LIVE CAIRO CLOCK
  // ==========================================================================
  const cairoClockEl = document.getElementById('cairoClock');
  const footerTimeEl = document.getElementById('footerTime');

  function updateClock() {
    try {
      const fmt = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Africa/Cairo',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      });
      const label = `CAIRO, EG · ${fmt.format(new Date())}`;
      if (cairoClockEl) cairoClockEl.textContent = label;
      if (footerTimeEl) footerTimeEl.textContent = label;
    } catch (_) {}
  }
  updateClock();
  setInterval(updateClock, 30000);

  // ==========================================================================
  // TOAST & CLIPBOARD
  // ==========================================================================
  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toastText');
  let toastTimer = null;

  function showToast(msg) {
    if (!toast || !toastText) return;
    toastText.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
  }

  function copyEmail(triggerLabelEl) {
    const onSuccess = () => {
      showToast(`Email copied — ${USER_EMAIL}`);
      if (triggerLabelEl) {
        const orig = triggerLabelEl.textContent;
        triggerLabelEl.textContent = 'Copied';
        setTimeout(() => {
          triggerLabelEl.textContent = orig;
        }, 2000);
      }
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(USER_EMAIL).then(onSuccess).catch(() => fallbackCopy(onSuccess));
    } else {
      fallbackCopy(onSuccess);
    }
  }

  function fallbackCopy(onSuccess) {
    const ta = document.createElement('textarea');
    ta.value = USER_EMAIL;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      onSuccess();
    } catch (_) {
      showToast(`Copy manually: ${USER_EMAIL}`);
    }
    document.body.removeChild(ta);
  }

  document.getElementById('copyEmailHeroBtn')?.addEventListener('click', () => copyEmail());
  document.getElementById('emailCopyRowBtn')?.addEventListener('click', () => copyEmail());
  document.getElementById('emailCopyMainBtn')?.addEventListener('click', () =>
    copyEmail(document.getElementById('emailCopyLabel'))
  );
  document.getElementById('cvRowBtn')?.addEventListener('click', () =>
    showToast('Resume PDF coming soon — attach link when ready')
  );

  // ==========================================================================
  // MOBILE MENU
  // ==========================================================================
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const open = mobileMenu.classList.toggle('open');
      mobileMenuBtn.setAttribute('aria-expanded', String(open));
    });
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ==========================================================================
  // RENDER PROJECT PLATES (Asymmetric Magazine Style)
  // ==========================================================================
  const container = document.getElementById('projectsContainer');
  const filterTabs = document.querySelectorAll('.filter-tab');

  function buildVisualMarkup(p) {
    if (p.visualType === 'mizan') {
      return `
        <div class="mizan-stage" data-open-id="${p.id}" role="button" tabindex="0" aria-label="Open ${p.title} gallery">
          <div class="mizan-phone left">
            <div class="mizan-iphone-screen">
              <img src="${p.gallery[0].src}" alt="${p.gallery[0].alt}" />
            </div>
          </div>
          <div class="mizan-phone right">
            <div class="mizan-iphone-screen">
              <img src="${p.gallery[1].src}" alt="${p.gallery[1].alt}" />
            </div>
          </div>
          <div class="mizan-floating-badge">
            <img src="${p.iconSrc}" alt="${p.title} app icon" />
            <span>Mobile App</span>
          </div>
        </div>
      `;
    }
    if (p.visualType === 'smart-bin') {
      return `
        <div class="bin-console" id="smartBinConsole" data-level="ok">
          <div class="bin-telemetry-bar">
            <div class="bin-telemetry-readout">
              <span>smart_bin &middot; front_view</span>
              <span>led &middot; <span class="bin-led-word" id="binLedWord">green</span></span>
              <span>fill &middot; <strong id="binFillReadout">35%</strong></span>
              <span>lid &middot; <strong id="binLidWord">closed</strong></span>
              <span class="bin-buzzer-badge" id="binBuzzerBadge">
                <i data-lucide="volume-2" style="width:12px;height:12px;"></i>
                <span>BUZZING</span>
              </span>
            </div>
            <div class="bin-mode-switch" role="group" aria-label="Switch Smart Bin view">
              <button type="button" class="bin-mode-btn active" data-bin-view="sim">Interactive</button>
              <button type="button" class="bin-mode-btn" data-bin-view="photo">Photo</button>
            </div>
          </div>

          <div class="bin-sim-view" id="binSimView">
            <div class="bin-stage" id="binTapStage" role="button" tabindex="0" aria-label="Tap Smart Trash Bin to toggle lid">
              <svg class="bin-svg" viewBox="0 0 220 224" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <defs>
                  <linearGradient id="binBodyGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="#1a2430"/>
                    <stop offset="22%" stop-color="#273444"/>
                    <stop offset="78%" stop-color="#1e2937"/>
                    <stop offset="100%" stop-color="#131b24"/>
                  </linearGradient>
                  <linearGradient id="binLidGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stop-color="#364659"/>
                    <stop offset="100%" stop-color="#1f2a36"/>
                  </linearGradient>
                  <clipPath id="binWindowClip">
                    <rect x="66" y="106" width="88" height="72" rx="10"/>
                  </clipPath>
                </defs>

                <!-- Ambient floor shadow -->
                <ellipse cx="110" cy="212" rx="68" ry="8" fill="#000000" opacity="0.45"/>

                <!-- Sonar wave arcs (triggered on Motion Wave) -->
                <circle class="bin-sonar bin-sonar-1" cx="110" cy="80" r="24"/>
                <circle class="bin-sonar bin-sonar-2" cx="110" cy="80" r="24"/>

                <!-- Acoustic Buzzer Waves (active when fill > 80%) -->
                <circle class="bin-buzz-wave bin-buzz-wave-1" cx="110" cy="92" r="34"/>
                <circle class="bin-buzz-wave bin-buzz-wave-2" cx="110" cy="92" r="34"/>
                <circle class="bin-buzz-wave bin-buzz-wave-3" cx="110" cy="92" r="34"/>

                <!-- Bin chassis -->
                <path d="M48 64 H172 L156 196 C155 204 148 210 140 210 H80 C72 210 65 204 64 196 Z" fill="url(#binBodyGrad)" stroke="#3e5166" stroke-width="1.6"/>
                <path d="M54 68 H166 L152 194 C151 200 146 204 140 204 H80 C74 204 69 200 68 194 Z" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>

                <!-- Horizontal LED status strip -->
                <rect class="bin-led-glow" x="62" y="69" width="96" height="12" rx="6"/>
                <rect class="bin-led-strip" x="66" y="72.5" width="88" height="5" rx="2.5"/>

                <!-- Ultrasonic & IR sensor module bezel -->
                <rect x="60" y="83" width="100" height="18" rx="9" fill="#0d141b" stroke="#304154" stroke-width="1.2"/>
                <circle cx="80" cy="92" r="5.6" fill="#182330" stroke="#53d6c4" stroke-width="1.4"/>
                <circle cx="80" cy="92" r="2.2" fill="#081016"/>
                <circle cx="102" cy="92" r="5.6" fill="#182330" stroke="#53d6c4" stroke-width="1.4"/>
                <circle cx="102" cy="92" r="2.2" fill="#081016"/>
                <circle cx="138" cy="92" r="4.8" fill="#17202b" stroke="#42556b" stroke-width="1.2"/>
                <circle cx="138" cy="92" r="1.8" fill="#46729c"/>

                <!-- Fill-level cutaway display window -->
                <rect x="66" y="106" width="88" height="72" rx="10" fill="#090e14" stroke="#2c3c4e" stroke-width="1.4"/>
                <g clip-path="url(#binWindowClip)">
                  <rect id="binFillBar" class="bin-fill-rect" x="66" y="152.8" width="88" height="25.2" opacity="0.88"/>
                  <rect id="binFillHighlight" class="bin-fill-rect" x="66" y="152.8" width="88" height="3" opacity="1"/>
                </g>
                <text id="binFillSvgText" class="bin-fill-text" x="110" y="139">35%</text>
                <text class="bin-fill-sub" x="110" y="150">FRONT SENSOR VIEW</text>

                <!-- Bottom OK / FULL indicator LEDs -->
                <circle class="bin-indicator-ok" cx="84" cy="193" r="4"/>
                <text x="93" y="196" font-family="IBM Plex Mono, monospace" font-size="7" fill="#90a4b7">OK</text>
                <circle class="bin-indicator-full" cx="122" cy="193" r="4"/>
                <text x="131" y="196" font-family="IBM Plex Mono, monospace" font-size="7" fill="#90a4b7">FULL</text>

                <!-- Articulated animated lid -->
                <g class="bin-lid-group">
                  <rect x="42" y="47" width="136" height="17" rx="8.5" fill="url(#binLidGrad)" stroke="#52677d" stroke-width="1.5"/>
                  <rect x="86" y="38" width="48" height="9" rx="4.5" fill="#18222d" stroke="#53d6c4" stroke-width="1.3"/>
                  <circle cx="110" cy="42.5" r="1.5" fill="#53d6c4"/>
                  <line x1="56" y1="54" x2="164" y2="54" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>
                </g>
              </svg>
            </div>

            <p class="bin-status-text" id="binStatusText">Ready (Green LED) — tap bin or trigger motion</p>

            <div class="bin-controls-row">
              <button type="button" class="bin-ctrl-btn" id="binTouchBtn">
                <i data-lucide="hand" style="width:14px;height:14px;"></i>
                <span id="binTouchLabel">Touch Open</span>
              </button>
              <button type="button" class="bin-ctrl-btn" id="binWaveBtn">
                <i data-lucide="radar" style="width:14px;height:14px;"></i>
                <span>Motion Wave</span>
              </button>
            </div>

            <div class="bin-slider-card">
              <div class="bin-slider-head">
                <label for="binFillSlider">Fill Level (Green &harr; Red LED)</label>
                <span class="bin-slider-pct" id="binSliderPct">35%</span>
              </div>
              <input type="range" id="binFillSlider" class="bin-slider" min="0" max="100" value="35" aria-label="Smart bin fill level percentage" />
            </div>
          </div>

          <div class="bin-photo-view" id="binPhotoView" data-open-id="${p.id}" role="button" tabindex="0" aria-label="Inspect real Smart Trash Bin hardware prototype photo" hidden>
            <img src="${p.imageSrc}" alt="${p.imageAlt}" />
            <span class="media-caption-badge">${p.caption}</span>
          </div>
        </div>
      `;
    }
    if (p.visualType === 'cpp-store') {
      return `
        <div class="cpp-console" id="cppStoreConsole">
          <div class="cpp-topbar">
            <div class="cpp-dots">
              <span class="cpp-dot r"></span>
              <span class="cpp-dot y"></span>
              <span class="cpp-dot g"></span>
              <span style="margin-left:0.35rem;">mini_store.cpp &middot; Console</span>
            </div>
            <div class="bin-mode-switch" role="group" aria-label="Switch C++ project view">
              <button type="button" class="bin-mode-btn active" data-cpp-view="sim">Terminal</button>
              <button type="button" class="bin-mode-btn" data-cpp-view="code">C++ Code</button>
            </div>
          </div>

          <div id="cppSimView">
            <pre class="cpp-screen" id="cppScreen"></pre>

            <div class="cpp-add-row">
              <select id="cppProductSelect" class="cpp-select" aria-label="Select product">
                <option value="0">1. Bread (15 EGP)</option>
                <option value="1">2. Milk (25 EGP)</option>
                <option value="2">3. Rice (40 EGP)</option>
                <option value="3">4. Eggs (60 EGP)</option>
                <option value="4">5. Juice (20 EGP)</option>
              </select>
              <input type="number" id="cppQtyInput" class="cpp-qty-input" min="1" max="30" value="2" aria-label="Quantity" />
              <button type="button" class="cpp-btn primary" id="cppAddBtn">2. Add to cart</button>
            </div>

            <div class="cpp-menu-grid">
              <button type="button" class="cpp-btn" id="cppShowProductsBtn">1. Display products</button>
              <button type="button" class="cpp-btn" id="cppViewCartBtn">3. View cart</button>
              <button type="button" class="cpp-btn primary" id="cppCheckoutBtn">4. Checkout</button>
              <button type="button" class="cpp-btn" id="cppResetBtn">5. Exit / Reset</button>
            </div>
          </div>

          <div id="cppCodeView" hidden>
            <div style="display:flex;justify-content:flex-end;margin-bottom:0.45rem;">
              <button type="button" class="cpp-btn" id="cppCopyCodeBtn">Copy C++ Source</button>
            </div>
            <pre class="cpp-code-view" id="cppCodePre"></pre>
          </div>
        </div>
      `;
    }
    return `
      <div class="plate-visual" data-open-id="${p.id}" role="button" tabindex="0" aria-label="Inspect ${p.title} details">
        <img src="${p.imageSrc}" alt="${p.imageAlt}" class="full-media" />
        <span class="media-caption-badge">${p.caption}</span>
      </div>
    `;
  }

  let binAutoCloseTimer = null;
  let binCountdownInterval = null;
  let binWaveTimer = null;

  function bindSmartBinSimulator() {
    const consoleEl = document.getElementById('smartBinConsole');
    if (!consoleEl) return;

    const slider = document.getElementById('binFillSlider');
    const sliderPct = document.getElementById('binSliderPct');
    const readout = document.getElementById('binFillReadout');
    const ledWord = document.getElementById('binLedWord');
    const lidWord = document.getElementById('binLidWord');
    const svgText = document.getElementById('binFillSvgText');
    const fillBar = document.getElementById('binFillBar');
    const fillHighlight = document.getElementById('binFillHighlight');
    const statusText = document.getElementById('binStatusText');
    const touchBtn = document.getElementById('binTouchBtn');
    const touchLabel = document.getElementById('binTouchLabel');
    const waveBtn = document.getElementById('binWaveBtn');
    const tapStage = document.getElementById('binTapStage');
    const simView = document.getElementById('binSimView');
    const photoView = document.getElementById('binPhotoView');

    let isOpen = false;

    function clearLidTimers() {
      clearTimeout(binAutoCloseTimer);
      clearInterval(binCountdownInterval);
    }

    function getLevelMeta(pct) {
      if (pct > 80) {
        return { level: 'full', led: 'red', msg: 'CAPACITY > 80% — Buzzer sounding (acoustic alert active!)' };
      }
      if (pct >= 60) {
        return { level: 'warn', led: 'amber', msg: 'Almost full (Amber LED) — empty soon' };
      }
      return { level: 'ok', led: 'green', msg: 'Ready (Green LED) — tap bin or trigger motion' };
    }

    function updateFill(val) {
      const pct = Math.max(0, Math.min(100, Number(val)));
      const meta = getLevelMeta(pct);
      consoleEl.setAttribute('data-level', meta.level);
      if (sliderPct) sliderPct.textContent = `${pct}%`;
      if (readout) readout.textContent = `${pct}%`;
      if (svgText) svgText.textContent = `${pct}%`;
      if (ledWord) ledWord.textContent = meta.led;

      // Window geometry: y=106 to y=178 (height=72)
      const h = (pct / 100) * 72;
      const y = 178 - h;
      if (fillBar) {
        fillBar.setAttribute('y', y.toFixed(1));
        fillBar.setAttribute('height', h.toFixed(1));
      }
      if (fillHighlight) {
        fillHighlight.setAttribute('y', Math.max(106, y).toFixed(1));
        fillHighlight.setAttribute('height', pct > 0 ? '3' : '0');
      }
      if (statusText && !isOpen) {
        statusText.textContent = meta.msg;
      }
    }

    function setLid(open, customPrefix) {
      clearLidTimers();
      isOpen = open;
      consoleEl.classList.toggle('is-open', open);
      touchBtn?.classList.toggle('is-active', open);
      if (lidWord) lidWord.textContent = open ? 'open (3s)' : 'closed';
      if (touchLabel) touchLabel.textContent = open ? 'Close Now' : 'Touch Open';

      if (open) {
        let secsLeft = 3;
        const prefix = customPrefix || 'Lid open — auto-closing in';
        if (statusText) statusText.textContent = `${prefix} ${secsLeft}s...`;

        binCountdownInterval = setInterval(() => {
          secsLeft -= 1;
          if (secsLeft > 0) {
            if (lidWord) lidWord.textContent = `open (${secsLeft}s)`;
            if (statusText) statusText.textContent = `${prefix} ${secsLeft}s...`;
          }
        }, 1000);

        binAutoCloseTimer = setTimeout(() => {
          setLid(false);
        }, 3000);
      } else {
        if (statusText) {
          statusText.textContent = getLevelMeta(Number(slider?.value || 35)).msg;
        }
      }
    }

    touchBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      setLid(!isOpen);
    });

    tapStage?.addEventListener('click', () => {
      setLid(!isOpen);
    });
    tapStage?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setLid(!isOpen);
      }
    });

    waveBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      clearTimeout(binWaveTimer);
      consoleEl.classList.remove('is-waving');
      void consoleEl.offsetWidth;
      consoleEl.classList.add('is-waving');
      setLid(true, 'Motion detected — auto-closing in');
      binWaveTimer = setTimeout(() => consoleEl.classList.remove('is-waving'), 1400);
    });

    slider?.addEventListener('input', (e) => {
      e.stopPropagation();
      updateFill(e.target.value);
    });

    // Switch between Interactive Simulator and Real Prototype Photo
    consoleEl.querySelectorAll('[data-bin-view]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const mode = btn.dataset.binView;
        consoleEl.querySelectorAll('[data-bin-view]').forEach((b) => b.classList.toggle('active', b === btn));
        if (simView) simView.hidden = mode !== 'sim';
        if (photoView) photoView.hidden = mode !== 'photo';
      });
    });

    updateFill(35);
  }

  // ==========================================================================
  // C++ MINI STORE NATURAL CONSOLE SIMULATOR
  // ==========================================================================
  function bindCppStoreSimulator() {
    const consoleEl = document.getElementById('cppStoreConsole');
    if (!consoleEl) return;

    const screen = document.getElementById('cppScreen');
    const simView = document.getElementById('cppSimView');
    const codeView = document.getElementById('cppCodeView');
    const codePre = document.getElementById('cppCodePre');
    const productSelect = document.getElementById('cppProductSelect');
    const qtyInput = document.getElementById('cppQtyInput');

    if (codePre) codePre.textContent = CPP_STORE_SOURCE;

    const names = ['Bread', 'Milk', 'Rice', 'Eggs', 'Juice'];
    const prices = [15, 25, 40, 60, 20];
    let stock = [20, 15, 30, 10, 18];
    let cart = [0, 0, 0, 0, 0];

    const calcSubtotal = () => cart.reduce((sum, q, i) => sum + q * prices[i], 0);
    const getDiscountRate = (sub) => (sub >= 500 ? 0.1 : sub >= 200 ? 0.05 : 0);

    const MAIN_MENU_TEXT =
      '=====================================\n' +
      '     Welcome to the Mini Store!\n' +
      '=====================================\n' +
      '------------- MAIN MENU -------------\n' +
      '1. Display products\n' +
      '2. Add a product to the cart\n' +
      '3. View cart\n' +
      '4. Checkout\n' +
      '5. Exit\n' +
      'Choose an option: _';

    function print(text) {
      if (!screen) return;
      screen.textContent = text;
      screen.scrollTop = screen.scrollHeight;
    }

    function showProducts() {
      let out = '========== PRODUCT LIST ==========\n';
      names.forEach((n, i) => {
        out += `${i + 1}. ${n} - ${prices[i]} EGP - ${stock[i] === 0 ? 'Out of stock' : `Stock: ${stock[i]}`}\n`;
      });
      out += '==================================';
      print(out);
    }

    function viewCart() {
      const sub = calcSubtotal();
      let out = '=============== YOUR CART ===============\n';
      if (sub === 0) {
        out += 'Your cart is empty.';
      } else {
        names.forEach((n, i) => {
          if (cart[i] > 0) {
            out += `${n} - ${cart[i]} x ${prices[i]} EGP = ${cart[i] * prices[i]} EGP\n`;
          }
        });
        out += '-----------------------------------------\n';
        out += `Subtotal: ${sub} EGP`;
      }
      print(out);
    }

    document.getElementById('cppShowProductsBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      showProducts();
    });

    document.getElementById('cppAddBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = Number(productSelect?.value || 0);
      const qty = Math.max(1, parseInt(qtyInput?.value || '1', 10) || 1);
      if (stock[idx] === 0) {
        print(`${names[idx]} is out of stock!`);
        return;
      }
      if (qty > stock[idx]) {
        print(`Invalid! Enter a number from 1 to ${stock[idx]}.`);
        return;
      }
      cart[idx] += qty;
      stock[idx] -= qty;
      print(`${qty} x ${names[idx]} added to your cart.\nSubtotal: ${calcSubtotal()} EGP`);
    });

    document.getElementById('cppViewCartBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      viewCart();
    });

    document.getElementById('cppCheckoutBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      const sub = calcSubtotal();
      if (sub === 0) {
        print('Your cart is empty! Add a product first.');
        return;
      }
      const rate = getDiscountRate(sub);
      const discAmt = sub * rate;
      const total = sub - discAmt;
      let out = '=============== YOUR CART ===============\n';
      names.forEach((n, i) => {
        if (cart[i] > 0) out += `${n} - ${cart[i]} x ${prices[i]} EGP = ${cart[i] * prices[i]} EGP\n`;
      });
      out += '-----------------------------------------\n';
      out += `Subtotal: ${sub} EGP\n`;
      out += `Discount (${rate * 100}%): ${discAmt.toFixed(2)} EGP\n`;
      out += `Final total: ${total.toFixed(2)} EGP\n`;
      out += rate > 0 ? 'Status: Order confirmed - discount applied!\n' : 'Status: Order confirmed - no discount.\n';
      out += 'Thank you for your purchase!';
      cart = [0, 0, 0, 0, 0];
      print(out);
    });

    document.getElementById('cppResetBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      stock = [20, 15, 30, 10, 18];
      cart = [0, 0, 0, 0, 0];
      print('Goodbye!\n\n' + MAIN_MENU_TEXT);
    });

    document.getElementById('cppCopyCodeBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(CPP_STORE_SOURCE).then(() => showToast('C++ Mini Store code copied!'));
      }
    });

    consoleEl.querySelectorAll('[data-cpp-view]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const mode = btn.dataset.cppView;
        consoleEl.querySelectorAll('[data-cpp-view]').forEach((b) => b.classList.toggle('active', b === btn));
        if (simView) simView.hidden = mode !== 'sim';
        if (codeView) codeView.hidden = mode !== 'code';
      });
    });

    print(MAIN_MENU_TEXT);
  }

  function renderProjects(filter = 'all') {
    if (!container) return;
    const list = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

    container.innerHTML = list
      .map(
        (p) => `
      <article class="project-plate ${p.reversed ? 'reversed' : ''} reveal visible" data-project="${p.id}">
        <div class="plate-copy-col">
          <div class="project-meta-top">
            <span class="plate-index">PROJECT / ${p.number} &mdash; ${p.categoryLabel.toUpperCase()}</span>
            <span class="plate-status ${p.statusDone ? 'done' : ''}">${p.status}</span>
          </div>

          <h3 class="plate-title">${p.title}</h3>
          <p class="plate-summary">${p.summary}</p>

          <div class="plate-tags">
            ${p.tools.map((t) => `<span class="plate-tag">${t}</span>`).join('')}
          </div>

          <div class="plate-drawer" id="drawer-${p.id}">
            <div class="plate-drawer-inner">
              <div class="dossier-box">
                <div>
                  <span class="dossier-label">Problem</span>
                  ${p.problem}
                </div>
                <div>
                  <span class="dossier-label">Solution</span>
                  ${p.solution}
                </div>
              </div>
            </div>
          </div>

          <div class="plate-actions">
            <button type="button" class="plate-btn plate-btn-solid open-modal-btn" data-open-id="${p.id}">
              <span>Case Study</span>
              <i data-lucide="arrow-up-right" style="width:15px;height:15px;"></i>
            </button>
            <button type="button" class="plate-btn plate-btn-outline toggle-drawer-btn" data-drawer-id="${p.id}" aria-expanded="false">
              Quick Notes
            </button>
            ${
              p.repoUrl
                ? `<a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="plate-btn plate-btn-outline" aria-label="View ${p.title} source on GitHub">
                     <i data-lucide="github" style="width:15px;height:15px;"></i>
                     <span>GitHub</span>
                   </a>`
                : ''
            }
          </div>
        </div>

        <div class="plate-visual-col" ${p.visualType === 'smart-bin' || p.visualType === 'cpp-store' ? '' : 'data-tilt-subtle'}>
          ${buildVisualMarkup(p)}
        </div>
      </article>
    `
      )
      .join('');

    container.querySelectorAll('.toggle-drawer-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const panel = document.getElementById(`drawer-${btn.dataset.drawerId}`);
        if (!panel) return;
        const isOpen = panel.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(isOpen));
        btn.textContent = isOpen ? 'Hide Notes' : 'Quick Notes';
      });
    });

    container.querySelectorAll('[data-open-id]').forEach((el) => {
      const openFn = () => {
        const proj = PROJECTS.find((item) => item.id === el.dataset.openId);
        if (proj) openProjectModal(proj);
      };
      el.addEventListener('click', openFn);
      if (el.getAttribute('role') === 'button') {
        el.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openFn();
          }
        });
      }
    });

    if (window.lucide) window.lucide.createIcons();
    bindSmartBinSimulator();
    bindCppStoreSimulator();
    bindTiltEffects();
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      filterTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      renderProjects(tab.dataset.filter);
    });
  });

  // ==========================================================================
  // MODAL LIGHTBOX (Projects + Cisco Certificate)
  // ==========================================================================
  const modal = document.getElementById('lightboxModal');
  const modalBody = document.getElementById('modalBody');
  const closeModalBtn = document.getElementById('closeModalBtn');

  function openModal(html) {
    if (!modal || !modalBody) return;
    modalBody.innerHTML = html;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (window.lucide) window.lucide.createIcons();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  function openProjectModal(p) {
    const mediaHtml =
      p.visualType === 'cpp-store'
        ? `<pre class="cpp-code-view" style="margin:0.8rem 0 1.2rem;max-height:280px;">${CPP_STORE_SOURCE.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</pre>`
        : p.gallery && p.gallery.length
          ? `<div class="modal-gallery">${p.gallery
              .map((g) => `<img src="${g.src}" alt="${g.alt}" />`)
              .join('')}</div>`
          : `<img src="${p.imageSrc}" alt="${p.imageAlt}" class="modal-single-img" />`;

    openModal(`
      <p class="section-kicker" style="margin-bottom:0.5rem;">
        <span class="idx">PROJECT / ${p.number}</span> &mdash; ${p.status}
      </p>
      <h3 id="modalTitle" style="font-size:clamp(1.6rem,3vw,2.25rem);font-weight:800;letter-spacing:-0.03em;margin-bottom:0.5rem;">${p.title}</h3>
      ${mediaHtml}
      <div class="dossier-box" style="margin-top:0.5rem;">
        <div>
          <span class="dossier-label">Problem</span>
          <p>${p.problem}</p>
        </div>
        <div>
          <span class="dossier-label">Solution</span>
          <p>${p.solution}</p>
        </div>
        <div>
          <span class="dossier-label">Note</span>
          <p style="font-style:italic;color:var(--muted);">${p.note}</p>
        </div>
      </div>
      ${
        p.repoUrl
          ? `<div style="margin-top:1.3rem;">
               <a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="plate-btn plate-btn-solid">
                 <i data-lucide="github" style="width:15px;height:15px;"></i>
                 <span>View Source on GitHub</span>
               </a>
             </div>`
          : ''
      }
    `);
  }

  function openCertModal() {
    openModal(`
      <p class="section-kicker" style="margin-bottom:0.45rem;">
        <span class="idx">CREDENTIAL</span> &mdash; 05 DEC 2026
      </p>
      <h3 id="modalTitle" style="font-size:clamp(1.45rem,2.6vw,2rem);font-weight:800;letter-spacing:-0.03em;margin-bottom:0.2rem;">
        Computer Hardware Basics
      </h3>
      <p style="font-size:0.9rem;color:var(--graphite);">Cisco Networking Academy &middot; Innovation University</p>
      <img src="./assets/cisco-cert.png" alt="Full Cisco Computer Hardware Basics Certificate" class="modal-single-img" />
      <div class="cert-meta-list" style="margin-bottom:0;">
        <div class="cert-meta-row">
          <span>Instructor</span>
          <span>Ahmed Salama</span>
        </div>
        <div class="cert-meta-row">
          <span>Certificate ID</span>
          <span style="word-break:break-all;">${CERT_FULL_ID}</span>
        </div>
      </div>
    `);
  }

  document.getElementById('openCertBtn')?.addEventListener('click', openCertModal);
  const certFrame = document.getElementById('certFrameTrigger');
  if (certFrame) {
    certFrame.addEventListener('click', openCertModal);
    certFrame.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openCertModal();
      }
    });
  }

  closeModalBtn?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal?.classList.contains('open')) closeModal();
  });

  // ==========================================================================
  // TACTILE 3D POINTER TILT (Portrait & Project Media)
  // ==========================================================================
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function bindTiltEffects() {
    if (reduceMotion) return;
    document.querySelectorAll('[data-tilt], [data-tilt-subtle]').forEach((el) => {
      if (el.dataset.tiltBound) return;
      el.dataset.tiltBound = '1';
      const maxDeg = el.hasAttribute('data-tilt') ? 7 : 3.5;

      el.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        const rect = el.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        el.style.transform = `perspective(900px) rotateX(${(-py * maxDeg).toFixed(2)}deg) rotateY(${(px * maxDeg).toFixed(2)}deg)`;
      });

      el.addEventListener('pointerleave', () => {
        el.style.transform = '';
      });
    });
  }

  // ==========================================================================
  // SCROLL REVEAL OBSERVER
  // ==========================================================================
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealItems.forEach((item) => io.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('visible'));
  }

  // ==========================================================================
  // INTERACTIVE REAL-TIME 3D ARCHITECTURAL SCULPTURE (Three.js + Fallback)
  // ==========================================================================
  function initHero3D() {
    const canvas = document.getElementById('hero3dCanvas');
    const fallback = document.getElementById('hero3dFallback');
    const hint = document.getElementById('sculptureHint');
    if (!canvas) return;

    const showFallback = () => {
      canvas.style.display = 'none';
      if (fallback) fallback.hidden = false;
      if (hint) hint.style.display = 'none';
    };

    if (!window.THREE) {
      showFallback();
      return;
    }

    let renderer;
    try {
      renderer = new window.THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch (_) {
      showFallback();
      return;
    }

    const THREE = window.THREE;
    const width = canvas.clientWidth || 325;
    const height = canvas.clientHeight || 325;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    if ('ACESFilmicToneMapping' in THREE) {
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;
    }
    if (hint) hint.classList.add('is-live');

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0.08, 6.2);

    // Warm Museum Studio Lighting
    const hemi = new THREE.HemisphereLight(0xfffaf0, 0x827b6e, 1.45);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff6e8, 2.3);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd94426, 0.6);
    rimLight.position.set(-4, -2, 3);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0xf3f0e9, 0.95);
    fillLight.position.set(-3, 2, -4);
    scene.add(fillLight);

    // Smooth matte museum materials matching our architectural palette
    const ceramicMat = new THREE.MeshPhysicalMaterial({
      color: 0xe6dfd3,
      roughness: 0.44,
      metalness: 0.04,
      clearcoat: 0.16,
      clearcoatRoughness: 0.48,
    });
    const obsidianMat = new THREE.MeshPhysicalMaterial({
      color: 0x24221f,
      roughness: 0.32,
      metalness: 0.65,
      clearcoat: 0.25,
      clearcoatRoughness: 0.35,
    });
    const vermilionMat = new THREE.MeshPhysicalMaterial({
      color: 0xd94426,
      roughness: 0.28,
      metalness: 0.08,
      clearcoat: 0.35,
      clearcoatRoughness: 0.28,
    });
    const bronzeMat = new THREE.MeshStandardMaterial({
      color: 0x6f5b44,
      roughness: 0.24,
      metalness: 0.88,
    });

    const isTechSculpture = canvas.dataset.sculpture === 'tech';
    const group = new THREE.Group();
    scene.add(group);

    let orbit, sphere, techCore, techCage, techRingA, techRingB, techNodesGroup;

    if (isTechSculpture) {
      // ======================================================================
      // TECH-INSPIRED 3D QUANTUM PROCESSOR CORE (Version 2)
      // ======================================================================
      const coreMat = new THREE.MeshPhysicalMaterial({
        color: 0x0f2554,
        roughness: 0.22,
        metalness: 0.82,
        clearcoat: 0.65,
        clearcoatRoughness: 0.18,
      });
      const cageMat = new THREE.MeshBasicMaterial({
        color: 0x3b82f6,
        wireframe: true,
        transparent: true,
        opacity: 0.55,
      });
      const ringMatA = new THREE.MeshStandardMaterial({
        color: 0x60a5fa,
        roughness: 0.2,
        metalness: 0.9,
      });
      const ringMatB = new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        roughness: 0.25,
        metalness: 0.85,
      });
      const nodeMat = new THREE.MeshPhysicalMaterial({
        color: 0x38bdf8,
        emissive: 0x1d4ed8,
        emissiveIntensity: 0.65,
        roughness: 0.15,
        metalness: 0.2,
      });

      // Faceted Silicon / Quantum Icosahedron Core
      techCore = new THREE.Mesh(new THREE.IcosahedronGeometry(0.92, 1), coreMat);
      group.add(techCore);

      // Outer Geodesic Wireframe Lattice
      techCage = new THREE.Mesh(new THREE.IcosahedronGeometry(1.26, 1), cageMat);
      group.add(techCage);

      // Dual Gyroscopic Data Rings
      techRingA = new THREE.Mesh(new THREE.TorusGeometry(1.56, 0.032, 24, 140), ringMatA);
      techRingA.rotation.set(1.15, 0.35, 0.2);
      group.add(techRingA);

      techRingB = new THREE.Mesh(new THREE.TorusGeometry(1.78, 0.02, 24, 160), ringMatB);
      techRingB.rotation.set(-0.85, 0.72, 0.4);
      group.add(techRingB);

      // Orbiting Micro-Nodes
      techNodesGroup = new THREE.Group();
      for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2;
        const n = new THREE.Mesh(new THREE.SphereGeometry(0.085, 24, 24), nodeMat);
        n.position.set(Math.cos(angle) * 1.56, Math.sin(angle) * 0.52, Math.sin(angle) * 1.56);
        techNodesGroup.add(n);
      }
      group.add(techNodesGroup);

      update3DTheme = (theme) => {
        if (theme === 'navy-porcelain') {
          coreMat.color.setHex(0x102a63);
          cageMat.color.setHex(0x1d4ed8);
          ringMatA.color.setHex(0x1d4ed8);
          ringMatB.color.setHex(0x0f766e);
          nodeMat.color.setHex(0x2563eb);
          nodeMat.emissive.setHex(0x1e40af);
          rimLight.color.setHex(0x1d4ed8);
        } else if (theme === 'nordic-slate') {
          coreMat.color.setHex(0x0f2933);
          cageMat.color.setHex(0x14b8a6);
          ringMatA.color.setHex(0x2dd4bf);
          ringMatB.color.setHex(0x38bdf8);
          nodeMat.color.setHex(0x2dd4bf);
          nodeMat.emissive.setHex(0x0f766e);
          rimLight.color.setHex(0x14b8a6);
        } else if (theme === 'obsidian' || theme === 'paper') {
          coreMat.color.setHex(0x262320);
          cageMat.color.setHex(0xd94426);
          ringMatA.color.setHex(0xec5d3f);
          ringMatB.color.setHex(0x8c7355);
          nodeMat.color.setHex(0xec5d3f);
          nodeMat.emissive.setHex(0x9a2a14);
          rimLight.color.setHex(0xd94426);
        } else {
          // Default: navy-midnight
          coreMat.color.setHex(0x0f2554);
          cageMat.color.setHex(0x3b82f6);
          ringMatA.color.setHex(0x60a5fa);
          ringMatB.color.setHex(0x38bdf8);
          nodeMat.color.setHex(0x38bdf8);
          nodeMat.emissive.setHex(0x1d4ed8);
          rimLight.color.setHex(0x3b82f6);
        }
      };
      update3DTheme(root.getAttribute('data-theme') || 'navy-midnight');
    } else {
      // High-segment silky ceramic torus ring
      const torusGeo = new THREE.TorusGeometry(1.22, 0.25, 64, 128);
      const torus = new THREE.Mesh(torusGeo, ceramicMat);
      torus.rotation.x = 0.28;
      group.add(torus);

      // Chamfered beveled architectural block
      const sq = new THREE.Shape();
      const s = 0.38;
      const r = 0.07;
      sq.moveTo(-s + r, -s);
      sq.lineTo(s - r, -s);
      sq.quadraticCurveTo(s, -s, s, -s + r);
      sq.lineTo(s, s - r);
      sq.quadraticCurveTo(s, s, s - r, s);
      sq.lineTo(-s + r, s);
      sq.quadraticCurveTo(-s, s, -s, s - r);
      sq.lineTo(-s, -s + r);
      sq.quadraticCurveTo(-s, -s, -s + r, -s);

      const blockGeo = new THREE.ExtrudeGeometry(sq, {
        depth: 0.68,
        bevelEnabled: true,
        bevelSegments: 8,
        steps: 1,
        bevelSize: 0.08,
        bevelThickness: 0.08,
      });
      blockGeo.center();
      const block = new THREE.Mesh(blockGeo, obsidianMat);
      block.position.set(0.86, -0.56, 0.22);
      block.rotation.set(0.45, 0.62, 0.18);
      group.add(block);

      // Brushed bronze spindle rod passing through the torus
      const rodGeo = new THREE.CylinderGeometry(0.055, 0.055, 3.25, 48);
      const rod = new THREE.Mesh(rodGeo, bronzeMat);
      rod.rotation.z = Math.PI * 0.26;
      rod.rotation.x = 0.25;
      group.add(rod);

      const capGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.14, 48);
      const capTop = new THREE.Mesh(capGeo, bronzeMat);
      capTop.position.set(0, 1.6, 0);
      rod.add(capTop);
      const capBot = new THREE.Mesh(capGeo, bronzeMat);
      capBot.position.set(0, -1.6, 0);
      rod.add(capBot);

      sphere = new THREE.Mesh(new THREE.SphereGeometry(0.24, 64, 64), vermilionMat);
      sphere.position.set(0, 0.48, 0);
      rod.add(sphere);

      orbit = new THREE.Mesh(new THREE.TorusGeometry(1.74, 0.015, 32, 160), bronzeMat);
      orbit.rotation.set(1.12, 0.4, 0.2);
      group.add(orbit);

      update3DTheme = (theme) => {
        if (theme === 'obsidian') {
          ceramicMat.color.setHex(0xd8d2c6);
          obsidianMat.color.setHex(0x3a3731);
          vermilionMat.color.setHex(0xec5d3f);
          hemi.intensity = 1.6;
        } else {
          ceramicMat.color.setHex(0xe6dfd3);
          obsidianMat.color.setHex(0x24221f);
          vermilionMat.color.setHex(0xd94426);
          hemi.intensity = 1.35;
        }
      };
      update3DTheme(root.getAttribute('data-theme') === 'obsidian' ? 'obsidian' : 'paper');
    }

    // Interactive pointer drag & subtle inertia
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let targetRotX = 0.18;
    let targetRotY = -0.35;
    let pointerOffsetX = 0;
    let pointerOffsetY = 0;

    canvas.addEventListener('pointerdown', (e) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      canvas.setPointerCapture?.(e.pointerId);
    });

    canvas.addEventListener('pointermove', (e) => {
      if (isDragging) {
        targetRotY += (e.clientX - prevX) * 0.012;
        targetRotX += (e.clientY - prevY) * 0.012;
        prevX = e.clientX;
        prevY = e.clientY;
      }
    });

    const endDrag = () => {
      isDragging = false;
    };
    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);

    window.addEventListener(
      'pointermove',
      (e) => {
        if (isDragging) return;
        pointerOffsetX = (e.clientX / window.innerWidth - 0.5) * 0.45;
        pointerOffsetY = (e.clientY / window.innerHeight - 0.5) * 0.3;
      },
      { passive: true }
    );

    // Resize observer
    const handleResize = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    window.addEventListener('resize', handleResize);

    // Render loop
    let rafId = null;
    const clock = new THREE.Clock();

    function animate() {
      const t = clock.getElapsedTime();
      if (!isDragging && !reduceMotion) {
        targetRotY += 0.0022;
      }
      group.rotation.y += (targetRotY + pointerOffsetX - group.rotation.y) * 0.07;
      group.rotation.x += (targetRotX + pointerOffsetY - group.rotation.x) * 0.07;
      group.position.y = Math.sin(t * 1.15) * 0.1;
      if (isTechSculpture) {
        if (techCore) techCore.rotation.y = -t * 0.38;
        if (techCage) {
          techCage.rotation.x = t * 0.22;
          techCage.rotation.y = t * 0.28;
        }
        if (techRingA) techRingA.rotation.z = t * 0.42;
        if (techRingB) techRingB.rotation.z = -t * 0.3;
        if (techNodesGroup) techNodesGroup.rotation.y = t * 0.55;
      } else {
        if (orbit) orbit.rotation.z = t * 0.25;
        if (sphere) sphere.position.y = 0.48 + Math.sin(t * 1.6) * 0.08;
      }

      renderer.render(scene, camera);
      if (!reduceMotion) {
        rafId = requestAnimationFrame(animate);
      }
    }

    animate();

    // Pause animation when scrolled far out of view for efficiency
    if ('IntersectionObserver' in window) {
      const vis = new IntersectionObserver((entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (!entry.isIntersecting && rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        } else if (entry.isIntersecting && !rafId && !reduceMotion) {
          animate();
        }
      });
      vis.observe(canvas);
    }
  }

  // ==========================================================================
  // LIVE WAVY LOGO & 2D VISUAL PICKER + ARABIC / ENGLISH (RTL/LTR) SWITCHER
  // ==========================================================================
  const logoPickBtns = document.querySelectorAll('[data-pick-logo]');
  const visPickBtns = document.querySelectorAll('[data-pick-visual]');
  const hero2dVisual = document.getElementById('hero2dVisual');
  const siteFavicon = document.getElementById('siteFavicon');

  logoPickBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const src = btn.dataset.pickLogo;
      logoPickBtns.forEach((b) => b.classList.toggle('active', b === btn));
      document.querySelectorAll('.js-brand-logo').forEach((img) => {
        img.src = src;
      });
      if (siteFavicon) siteFavicon.href = src;
      showToast(btn.title || 'Logo updated');
    });
  });

  visPickBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const src = btn.dataset.pickVisual;
      visPickBtns.forEach((b) => b.classList.toggle('active', b === btn));
      if (hero2dVisual) hero2dVisual.src = src;
      showToast(`2D Visual: ${btn.textContent}`);
    });
  });

  const I18N = {
    en: {
      brandName: 'Yousef Alaa',
      navWork: 'Work',
      navProfile: 'Profile',
      navCredentials: 'Credentials',
      navContact: 'Contact',
      navCta: "Let's Talk",
      navWorkMobile: 'Selected Work',
      navProfileMobile: 'Profile & Stack',
      eyebrowUni: 'INNOVATION UNIVERSITY · EGYPT',
      heroRole: 'Computer & Information Technology',
      heroFirstName: 'Yousef',
      heroLastName: 'Alaa Ayesh',
      heroSummary:
        'Undergraduate student at <strong>Innovation University</strong> combining structured programming in <strong>C++</strong>, sensor-driven <strong>smart systems</strong>, and AI-assisted prototyping (<strong>Vibe Coding</strong>) to turn practical ideas into real, usable products.',
      heroBtnWork: 'Explore Selected Work',
      heroBtnContact: 'Get in Touch',
      factUniLabel: 'Institution',
      factUniVal: 'Innovation University',
      factFocusLabel: 'Focus',
      factFocusVal: 'Software & Vibe Coding',
      factCredLabel: 'Credential',
      factCredVal: 'Cisco Certified (2026)',
      pickerLogo: 'Logo Style:',
      pickerVisual: '2D Visual:',
      workKicker: 'Selected Work',
      workTitle: 'Built to be <span class="serif-italic">used.</span>',
      filterAll: 'All',
      filterApp: 'Applications',
      filterIot: 'Smart Systems',
      filterCpp: 'C++',
      profileKicker: 'Profile & Stack',
      profileTitle: 'Thinking in <span class="serif-italic">systems.</span>',
      profileLead:
        'Learning by building &mdash; bridging core computer science logic with rapid, <span class="serif-italic">AI-assisted</span> product craft.',
      profileBody1:
        'I am an undergraduate student in <strong>Computer and Information Technology</strong> at <strong>Innovation University</strong>, building a strong academic and hands-on foundation across computing fundamentals, software design, and structured problem solving.',
      profileBody2:
        'Whether writing modular billing systems in <code>C++</code>, prototyping sensor-driven hardware automation, or directing modern AI workflows (<strong>Vibe Coding</strong>) to design and ship full applications, my focus stays the same: turning everyday challenges into clean, dependable tools.',
      profileNoteTitle: 'Form & Function Philosophy',
      profileNoteBody: 'Software architecture, physical hardware, and visual interface treated as one cohesive craft.',
      skill1Title: 'Programming Foundations',
      skill1Desc: 'Structured logic, modular functions, arrays, input validation, and algorithmic thinking.',
      skill2Title: 'Vibe Coding & Prototyping',
      skill2Desc: 'AI-assisted product architecture, rapid UI iteration, and end-to-end app shipping.',
      skill3Title: 'Smart Systems (IoT)',
      skill3Desc: 'Ultrasonic proximity sensors, 3s auto-close automation, and >80% buzzer alerts.',
      skill4Title: 'Hardware & Workflow',
      skill4Desc: 'Computer hardware fundamentals, diagnostics, and Git/GitHub version control.',
      credKicker: 'Credentials',
      credTitle: 'Verified <span class="serif-italic">foundations.</span>',
      certIssuer: 'Cisco Networking Academy · Offered by Innovation University',
      certInstructorLabel: 'Instructor',
      certIdLabel: 'Cert ID',
      certRecipientLabel: 'Recipient',
      certInspectBtn: 'Inspect Full Certificate',
      upcomingTitle: 'Upcoming Credentials',
      upcomingDesc:
        'Reserved space for future university coursework, technical workshops, networking tracks, and software engineering certifications.',
      contactKicker: 'Connect',
      contactHeadline: "Let&rsquo;s build something <span class=\"serif-italic\">useful.</span>",
      copyLabel: 'Copy',
      emailRowLabel: 'Email',
      cvRowLabel: 'Resume / CV',
      cvRowVal: 'PDF edition — coming soon',
      footerName: 'Yousef Alaa Ayesh',
    },
    ar: {
      brandName: 'يوسف علاء',
      navWork: 'الأعمال',
      navProfile: 'نبذة عني',
      navCredentials: 'الشهادات',
      navContact: 'تواصل',
      navCta: 'تواصل معي',
      navWorkMobile: 'أعمالي المختارة',
      navProfileMobile: 'نبذة ومهارات',
      eyebrowUni: 'جامعة الابتكار · مصر',
      heroRole: 'تكنولوجيا المعلومات والحاسبات',
      heroFirstName: 'يوسف',
      heroLastName: 'علاء عايش',
      heroSummary:
        'طالب جامعي في <strong>جامعة الابتكار</strong> أجمع بين البرمجة المنظمة بلغة <strong>C++</strong>، والأنظمة الذكية المعتمدة على الحساسات (<strong>IoT</strong>)، وبناء التطبيقات بالذكاء الاصطناعي (<strong>Vibe Coding</strong>) لتحويل الأفكار العملية إلى منتجات حقيقية قابلة للاستخدام.',
      heroBtnWork: 'استعرض المشاريع',
      heroBtnContact: 'تواصل معي',
      factUniLabel: 'الجامعة',
      factUniVal: 'جامعة الابتكار',
      factFocusLabel: 'التخصص',
      factFocusVal: 'البرمجيات و Vibe Coding',
      factCredLabel: 'الشهادة',
      factCredVal: 'معتمد من سيسكو (2026)',
      pickerLogo: 'اختر اللوجو:',
      pickerVisual: 'الشكل البرمجي:',
      workKicker: 'أعمال مختارة',
      workTitle: 'مبنية <span class="serif-italic">للاستخدام الحقيقي.</span>',
      filterAll: 'الكل',
      filterApp: 'التطبيقات',
      filterIot: 'الأنظمة الذكية',
      filterCpp: 'C++',
      profileKicker: 'نبذة ومهارات',
      profileTitle: 'التفكير <span class="serif-italic">بمنهجية الأنظمة.</span>',
      profileLead:
        'أتعلم بالتطبيق العملي — أربط بين أساسيات علوم الحاسب وبناء المنتجات السريعة <span class="serif-italic">بمساعدة الذكاء الاصطناعي</span>.',
      profileBody1:
        'أنا طالب في كلية <strong>تكنولوجيا المعلومات والحاسبات</strong> بـ <strong>جامعة الابتكار</strong>، أبني أساساً أكاديمياً وعملياً قوياً في أساسيات الحوسبة وتصميم البرمجيات وحل المشكلات بشكل منظم.',
      profileBody2:
        'سواء كنت أكتب أنظمة فواتير منظمة بلغة <code>C++</code>، أو أصمم نماذج هاردوير ذكية بالحساسات، أو أستخدم تقنيات <strong>Vibe Coding</strong> لبناء تطبيقات كاملة، يظل هدفي واحداً: تحويل تحديات اليوم إلى أدوات عملية ونظيفة.',
      profileNoteTitle: 'فلسفة الشكل والوظيفة',
      profileNoteBody: 'هندسة البرمجيات والهاردوير وتجربة المستخدم كحرفة واحدة متكاملة.',
      skill1Title: 'أساسيات البرمجة',
      skill1Desc: 'المنطق المنظم، الدوال، المصفوفات، التحقق من المدخلات، والتفكير الخوارزمي.',
      skill2Title: 'Vibe Coding وبناء النماذج',
      skill2Desc: 'تصميم التطبيقات بمساعدة الذكاء الاصطناعي وتطوير الواجهات بسرعة حتى الإطلاق.',
      skill3Title: 'الأنظمة الذكية (IoT)',
      skill3Desc: 'حساسات الموجات فوق الصوتية، إغلاق تلقائي بعد 3 ثواني، وإنذار صوتي فوق 80%.',
      skill4Title: 'الهاردوير وإدارة الكود',
      skill4Desc: 'أساسيات هاردوير الحاسب، التشخيص، وإدارة الإصدارات عبر Git و GitHub.',
      credKicker: 'الشهادات المعتمدة',
      credTitle: 'أساسات <span class="serif-italic">موثّقة.</span>',
      certIssuer: 'أكاديمية سيسكو للشبكات · مقدمة من جامعة الابتكار',
      certInstructorLabel: 'المحاضر',
      certIdLabel: 'رقم الشهادة',
      certRecipientLabel: 'الاسم',
      certInspectBtn: 'عرض الشهادة بالكامل',
      upcomingTitle: 'شهادات قادمة',
      upcomingDesc:
        'مساحة مخصصة للمقررات الجامعية القادمة، وورش العمل التقنية، ومسارات الشبكات وهندسة البرمجيات.',
      contactKicker: 'تواصل',
      contactHeadline: 'لنبنِ معاً شيئاً <span class="serif-italic">مفيداً.</span>',
      copyLabel: 'نسخ',
      emailRowLabel: 'البريد الإلكتروني',
      cvRowLabel: 'السيرة الذاتية / CV',
      cvRowVal: 'نسخة PDF — قريباً',
      footerName: 'يوسف علاء عايش',
    },
  };

  const langToggleBtn = document.getElementById('langToggle');
  let currentLang = 'en';
  try {
    currentLang = localStorage.getItem('ya-portfolio-lang') || 'en';
  } catch (_) {}

  function applyLanguage(lang) {
    currentLang = lang === 'ar' ? 'ar' : 'en';
    const dict = I18N[currentLang];
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    if (langToggleBtn) langToggleBtn.textContent = currentLang === 'ar' ? 'EN' : 'AN';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key]) el.innerHTML = dict[key];
    });

    try {
      localStorage.setItem('ya-portfolio-lang', currentLang);
    } catch (_) {}
  }

  langToggleBtn?.addEventListener('click', () => {
    const next = currentLang === 'ar' ? 'en' : 'ar';
    applyLanguage(next);
    showToast(next === 'ar' ? 'تم التبديل إلى اللغة العربية' : 'Switched to English');
  });

  // Boot
  applyLanguage(currentLang);
  renderProjects('all');
  bindTiltEffects();
  if (window.lucide) window.lucide.createIcons();
  initHero3D();
})();
