/**
 * ==========================================================================
 * MASTER TEMPLATE INTERACTIVITY & ANIMATION ENGINE
 * ==========================================================================
 */

(function () {
  const cfg = window.TEMPLATE_CONFIG;
  if (!cfg) return;

  const rupiah = (num) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(num);

  /* --- State --- */
  const state = {
    serviceTab: 'travel', // 'travel' | 'rental' | 'airport'
    fleetFilter: 'all',
    priceMode: 'driver', // 'driver' | 'self'
    pendingBooking: {
      summary: 'Pemesanan Travel / Rental Mobil Pekanbaru',
      estimate: '',
    },
  };

  /* --- 1. Hydrate Brand & PT Legal Data --- */
  function hydrateBrand() {
    document.querySelectorAll('[data-brand-name]').forEach((el) => {
      el.textContent = cfg.brand.name;
    });
    document.querySelectorAll('[data-brand-legal]').forEach((el) => {
      el.textContent = cfg.brand.companyLegal || cfg.brand.name;
    });
    document.querySelectorAll('[data-brand-city]').forEach((el) => {
      el.textContent = cfg.brand.city || 'Pekanbaru · Riau';
    });
    document.querySelectorAll('[data-brand-email]').forEach((el) => {
      el.textContent = cfg.brand.email || '';
    });
    document.querySelectorAll('[data-brand-address]').forEach((el) => {
      el.textContent = cfg.brand.address;
    });
    document.querySelectorAll('[data-brand-phone]').forEach((el) => {
      el.textContent = cfg.brand.phoneDisplay;
      if (el.tagName === 'A') el.href = `tel:${cfg.brand.whatsapp}`;
    });
    const yearEl = document.getElementById('currentYear');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }

  /* --- 2. Floating Pill Navbar Scroll Effect & Active Scroll-Spy --- */
  function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('[data-nav-link]');
    const sectionIds = ['beranda', 'armada', 'jadwal', 'keunggulan', 'faq'];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const setActiveNav = (activeId) => {
      navLinks.forEach((link) => {
        link.classList.toggle('is-active', link.dataset.navLink === activeId);
      });
    };

    const onScroll = () => {
      if (navbar) {
        navbar.classList.toggle('is-scrolled', window.scrollY > 16);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if ('IntersectionObserver' in window && sections.length) {
      const spyObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveNav(entry.target.id);
            }
          });
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: 0.05 }
      );
      sections.forEach((sec) => spyObserver.observe(sec));
    }

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (link.dataset.navLink) setActiveNav(link.dataset.navLink);
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal();
      }
    });
  }

  /* --- 3. Route Corridor Strip --- */
  function renderTicker() {
    const track = document.getElementById('tickerTrack');
    if (!track) return;
    track.innerHTML = cfg.tickerRoutes
      .map(
        (text) =>
          `<span class="route-strip__item"><span class="route-strip__dot" aria-hidden="true"></span>${text}</span>`
      )
      .join('');
  }

  /* --- 4. Hero Quick Estimator Widget --- */
  function initEstimator() {
    const tabs = document.querySelectorAll('[data-service-tab]');
    const indicator = document.getElementById('bookingTabIndicator');
    const fieldsContainer = document.getElementById('estimatorFields');
    const priceEl = document.getElementById('estimatePrice');
    const noteEl = document.getElementById('estimateNote');
    const form = document.getElementById('quickEstimatorForm');

    if (!fieldsContainer || !priceEl || !noteEl || !form) return;

    const todayStr = new Date().toISOString().split('T')[0];

    function renderFields(tab) {
      if (tab === 'travel') {
        fieldsContainer.innerHTML = `
          <div class="field">
            <label for="estRoute">Rute Keberangkatan</label>
            <select id="estRoute">
              ${cfg.travelRoutes
                .map((r) => `<option value="${r.id}">${r.routeLabel}</option>`)
                .join('')}
            </select>
          </div>
          <div class="field">
            <label for="estSeats">Jumlah Penumpang</label>
            <select id="estSeats">
              <option value="1">1 Kursi</option>
              <option value="2">2 Kursi</option>
              <option value="3">3 Kursi</option>
              <option value="4">4 Kursi</option>
              <option value="5">5 Kursi (Carter)</option>
            </select>
          </div>
        `;
      } else if (tab === 'rental') {
        fieldsContainer.innerHTML = `
          <div class="field">
            <label for="estCar">Pilih Armada</label>
            <select id="estCar">
              ${cfg.fleet
                .map((c) => `<option value="${c.id}">${c.name}</option>`)
                .join('')}
            </select>
          </div>
          <div class="field">
            <label for="estDays">Durasi & Layanan</label>
            <select id="estDays">
              <option value="1-driver">1 Hari • Dengan Sopir</option>
              <option value="2-driver">2 Hari • Dengan Sopir</option>
              <option value="3-driver">3 Hari • Dengan Sopir</option>
              <option value="1-self">1 Hari • Lepas Kunci</option>
              <option value="3-self">3 Hari • Lepas Kunci</option>
            </select>
          </div>
        `;
      } else {
        fieldsContainer.innerHTML = `
          <div class="field">
            <label for="estAirportZone">Tujuan / Jemput Area</label>
            <select id="estAirportZone">
              ${cfg.airportZones
                .map((z) => `<option value="${z.id}">${z.label}</option>`)
                .join('')}
            </select>
          </div>
          <div class="field">
            <label for="estAirportDir">Jenis Layanan</label>
            <select id="estAirportDir">
              <option value="Jemput di Bandara SSK II">Jemput di Bandara SSK II</option>
              <option value="Antar ke Bandara SSK II">Antar ke Bandara SSK II</option>
            </select>
          </div>
        `;
      }

      fieldsContainer.querySelectorAll('select, input').forEach((el) => {
        el.addEventListener('change', updateEstimate);
      });
      updateEstimate();
    }

    function updateEstimate() {
      let total = 0;
      let note = '';
      let summary = '';

      if (state.serviceTab === 'travel') {
        const routeId = document.getElementById('estRoute')?.value;
        const seats = Number(document.getElementById('estSeats')?.value || 1);
        const route = cfg.travelRoutes.find((r) => r.id === routeId) || cfg.travelRoutes[0];
        total = route.price * seats;
        note = `${seats} kursi • ${route.via}`;
        summary = `Travel ${route.routeLabel} (${seats} kursi)`;
      } else if (state.serviceTab === 'rental') {
        const carId = document.getElementById('estCar')?.value;
        const modeVal = document.getElementById('estDays')?.value || '1-driver';
        const [daysStr, mode] = modeVal.split('-');
        const days = Number(daysStr);
        const car = cfg.fleet.find((c) => c.id === carId) || cfg.fleet[0];

        if (mode === 'self' && !car.priceSelfDrive) {
          total = car.priceWithDriver * days;
          note = `${car.name} khusus layanan dengan sopir (${days} hari)`;
          summary = `Rental ${car.name} (${days} hari, Dengan Sopir)`;
        } else {
          const unitPrice = mode === 'self' ? car.priceSelfDrive : car.priceWithDriver;
          total = unitPrice * days;
          note = `${days} hari • ${mode === 'self' ? 'Lepas Kunci (24 Jam)' : 'Mobil + Sopir (12 Jam)'}`;
          summary = `Rental ${car.name} (${days} hari, ${mode === 'self' ? 'Lepas Kunci' : 'Dengan Sopir'})`;
        }
      } else {
        const zoneId = document.getElementById('estAirportZone')?.value;
        const dir = document.getElementById('estAirportDir')?.value || 'Jemput di Bandara SSK II';
        const zone = cfg.airportZones.find((z) => z.id === zoneId) || cfg.airportZones[0];
        total = zone.price;
        note = `Private Car • ${dir}`;
        summary = `${dir} (${zone.label})`;
      }

      priceEl.textContent = rupiah(total);
      noteEl.textContent = note;
      state.pendingBooking = {
        summary,
        estimate: rupiah(total),
      };
    }

    tabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.tabIndex || 0);
        state.serviceTab = btn.dataset.serviceTab;

        tabs.forEach((t) => {
          const active = t === btn;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });

        if (indicator) {
          indicator.style.transform = `translateX(${idx * 100}%)`;
        }
        renderFields(state.serviceTab);
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      openModal(state.pendingBooking.summary, state.pendingBooking.estimate);
    });

    // Set default date in modal
    const dateInput = document.getElementById('custDate');
    if (dateInput) dateInput.value = todayStr;

    renderFields('travel');
  }

  /* --- 5. Fleet Showcase (Filter + Driver/Self Toggle) --- */
  function initFleet() {
    const grid = document.getElementById('fleetGrid');
    const filterBtns = document.querySelectorAll('[data-filter]');
    const modeBtns = document.querySelectorAll('[data-price-mode]');
    if (!grid) return;

    function renderFleet() {
      const list =
        state.fleetFilter === 'all'
          ? cfg.fleet
          : cfg.fleet.filter((item) => item.category === state.fleetFilter);

      grid.innerHTML = list
        .map((car, index) => {
          const isSelf = state.priceMode === 'self';
          const unavailableSelf = isSelf && !car.priceSelfDrive;
          const displayPrice = unavailableSelf
            ? car.priceWithDriver
            : isSelf
              ? car.priceSelfDrive
              : car.priceWithDriver;

          const priceLabel = unavailableSelf
            ? 'Khusus Dengan Sopir / 12 Jam'
            : isSelf
              ? 'Lepas Kunci / 24 Jam'
              : 'Mobil + Sopir / 12 Jam';

          return `
            <article class="fleet-card">
              <div class="fleet-card__media">
                <img src="${car.image}" alt="${car.name} rental mobil Pekanbaru" loading="lazy" />
              </div>
              <div class="fleet-card__body">
                <div class="fleet-card__top">
                  <h3 class="fleet-card__name">${car.name}</h3>
                  <span class="fleet-card__year">${car.year}</span>
                </div>

                <div class="fleet-card__specs">${car.seats} · ${car.transmission} · ${car.fuel}</div>

                <div class="fleet-card__footer">
                  <div>
                    <span class="fleet-price__label">${priceLabel}</span>
                    <div class="fleet-price__val">
                      ${rupiah(displayPrice)} <span class="fleet-price__unit">/hari</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    class="btn btn--outline btn--sm"
                    data-book-car="${car.name}"
                    data-book-price="${rupiah(displayPrice)} (${priceLabel})"
                  >
                    Sewa unit
                  </button>
                </div>
              </div>
            </article>
          `;
        })
        .join('');

      grid.querySelectorAll('[data-book-car]').forEach((btn) => {
        btn.addEventListener('click', () => {
          openModal(`Sewa Mobil: ${btn.dataset.bookCar}`, btn.dataset.bookPrice);
        });
      });
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.fleetFilter = btn.dataset.filter;
        filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        renderFleet();
      });
    });

    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.priceMode = btn.dataset.priceMode;
        modeBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        renderFleet();
      });
    });

    renderFleet();
  }

  /* --- 6. Departure Schedule Board --- */
  function renderSchedules() {
    const container = document.getElementById('scheduleRows');
    if (!container) return;

    const now = new Date();
    const nowMins = now.getHours() * 60 + now.getMinutes();

    container.innerHTML = cfg.travelRoutes
      .map((r) => {
        let nextTime = null;
        let nextDiff = null;
        for (const t of r.times) {
          const [h, m] = t.split(':').map(Number);
          const diff = h * 60 + m - nowMins;
          if (diff > 0) {
            nextTime = t;
            nextDiff = diff;
            break;
          }
        }
        const nextHint =
          nextDiff !== null
            ? nextDiff < 60
              ? `Berangkat ${nextDiff} mnt lagi`
              : `Berikutnya ${Math.floor(nextDiff / 60)} j ${nextDiff % 60} mnt lagi`
            : '';

        return `
      <div class="schedule-row">
        <div class="schedule-route">
          <span class="schedule-route__codes">${r.fromCode} → ${r.toCode}</span>
          <span class="schedule-route__cities">${r.routeLabel}</span>
          <span class="schedule-route__via">${r.via}</span>
        </div>

        <div class="schedule-times">
          ${r.times
            .map(
              (t) =>
                `<span class="time-tag${t === nextTime ? ' is-next' : ''}">${t} WIB</span>`
            )
            .join('')}
          ${nextHint ? `<span class="next-label">${nextHint}</span>` : ''}
        </div>

        <div class="schedule-meta">
          <strong>${r.vehicle}</strong>
          <span>Door-to-door Pekanbaru</span>
        </div>

        <div class="schedule-price">
          ${rupiah(r.price)}
          <span>per kursi</span>
        </div>

        <div>
          <button
            type="button"
            class="btn btn--outline btn--sm"
            data-book-route="${r.routeLabel}"
            data-book-price="${rupiah(r.price)} / kursi"
          >
            Pesan kursi
          </button>
        </div>
      </div>
    `;
      })
      .join('');

    container.querySelectorAll('[data-book-route]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openModal(`Travel Rute ${btn.dataset.bookRoute}`, btn.dataset.bookPrice);
      });
    });
  }

  /* --- 7. Testimonials & FAQ --- */
  function renderTestimonials() {
    const grid = document.getElementById('testimonialGrid');
    if (!grid) return;

    grid.innerHTML = cfg.testimonials
      .map(
        (t, idx) => `
      <article class="testimonial-card" data-reveal data-delay="${idx + 1}">
        <p class="testimonial-card__quote">“${t.quote}”</p>
        <div class="testimonial-card__author">
          <div>
            <div class="testimonial-card__name">${t.name}</div>
            <div class="testimonial-card__role">${t.role}</div>
          </div>
          <span class="testimonial-card__route">${t.route}</span>
        </div>
      </article>
    `
      )
      .join('');
  }

  function renderFaqs() {
    const list = document.getElementById('faqList');
    if (!list) return;

    list.innerHTML = cfg.faqs
      .map(
        (item, idx) => `
      <div class="faq-item ${idx === 0 ? 'is-open' : ''}">
        <button type="button" class="faq-trigger" aria-expanded="${idx === 0}">
          <span>${item.q}</span>
          <span class="faq-icon" aria-hidden="true">+</span>
        </button>
        <div class="faq-body">
          <div class="faq-body__inner">
            <p>${item.a}</p>
          </div>
        </div>
      </div>
    `
      )
      .join('');

    list.querySelectorAll('.faq-trigger').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const item = trigger.closest('.faq-item');
        const isOpen = item.classList.contains('is-open');
        list.querySelectorAll('.faq-item').forEach((el) => {
          el.classList.remove('is-open');
          el.querySelector('.faq-trigger')?.setAttribute('aria-expanded', 'false');
        });
        if (!isOpen) {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* --- 8. Booking Modal & WhatsApp Link Generator --- */
  const modal = document.getElementById('bookingModal');
  const modalSummary = document.getElementById('modalSummary');
  const modalForm = document.getElementById('modalBookingForm');

  function openModal(summary, estimate = '') {
    if (!modal || !modalSummary) return;
    state.pendingBooking = { summary, estimate };
    modalSummary.innerHTML = `
      <div>Layanan: <strong>${summary}</strong></div>
      ${estimate ? `<div class="modal__summary-price">Estimasi: ${estimate}</div>` : ''}
    `;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function initModal() {
    document.querySelectorAll('[data-open-booking]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openModal('Reservasi Travel / Sewa Mobil Pekanbaru', 'Sesuai rute & unit pilihan');
      });
    });

    document.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', closeModal);
    });

    modalForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('custName')?.value.trim() || '-';
      const date = document.getElementById('custDate')?.value || '-';
      const pickup = document.getElementById('custPickup')?.value.trim() || '-';
      const note = document.getElementById('custNote')?.value.trim() || '-';

      const msg = [
        `Halo *${cfg.brand.name} Pekanbaru*, saya ingin konfirmasi pemesanan:`,
        '',
        `• *Layanan*: ${state.pendingBooking.summary}`,
        state.pendingBooking.estimate ? `• *Estimasi*: ${state.pendingBooking.estimate}` : '',
        `• *Nama*: ${name}`,
        `• *Tanggal*: ${date}`,
        `• *Area Jemput*: ${pickup}`,
        `• *Catatan*: ${note}`,
        '',
        'Mohon info ketersediaan unitnya. Terima kasih.',
      ]
        .filter(Boolean)
        .join('\n');

      const waUrl = `https://wa.me/${cfg.brand.whatsapp}?text=${encodeURIComponent(msg)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      closeModal();
    });
  }

  /* --- 9. Scroll Reveal & Subtle Number Counters --- */
  function initScrollAnimations() {
    const revealEls = document.querySelectorAll('[data-reveal]');
    const counterEls = document.querySelectorAll('[data-count-to]');

    if (!('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px 0px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));

    const counterObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = Number(el.dataset.countTo || 0);
          const suffix = el.dataset.suffix || '';
          const duration = 900;
          const start = performance.now();

          function tick(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = `${Math.round(target * eased)}${suffix}`;
            if (progress < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
          obs.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );

    counterEls.forEach((el) => counterObserver.observe(el));
  }

  /* --- Bootstrap --- */
  document.addEventListener('DOMContentLoaded', () => {
    hydrateBrand();
    initNavigation();
    renderTicker();
    initEstimator();
    initFleet();
    renderSchedules();
    renderTestimonials();
    renderFaqs();
    initModal();
    initScrollAnimations();
  });
})();
