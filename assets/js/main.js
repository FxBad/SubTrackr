/* ═══════════════════════════════════════════════
   SUBTRACKR — MAIN JAVASCRIPT
   All interactive behaviour for the landing page
   ═══════════════════════════════════════════════ */

"use strict";

// ─────────────────────────────────────────────
// 1. UTILITIES
// ─────────────────────────────────────────────

/**
 * Format a number as Rupiah string
 * e.g. 2700000 → "Rp2.700.000"
 */
function formatRupiah(amount) {
	return "Rp" + Math.round(amount).toLocaleString("id-ID");
}

/**
 * Clamp a value between min and max
 */
function clamp(value, min, max) {
	return Math.min(Math.max(value, min), max);
}

/**
 * Linearly interpolate between a and b by t (0–1)
 */
function lerp(a, b, t) {
	return a + (b - a) * t;
}

/**
 * Run a function eased into a number from 0 to `target` over `duration` ms
 */
function animateCount(el, target, duration, formatter) {
	const start = performance.now();
	const startVal = 0;

	function step(now) {
		const elapsed = now - start;
		const progress = clamp(elapsed / duration, 0, 1);
		// Ease out cubic
		const eased = 1 - Math.pow(1 - progress, 3);
		const current = Math.round(lerp(startVal, target, eased));

		el.textContent = formatter
			? formatter(current)
			: current.toLocaleString("id-ID");

		if (progress < 1) {
			requestAnimationFrame(step);
		} else {
			el.textContent = formatter
				? formatter(target)
				: target.toLocaleString("id-ID");
		}
	}

	requestAnimationFrame(step);
}

// ─────────────────────────────────────────────
// 2. NAVBAR SCROLL EFFECT
// ─────────────────────────────────────────────

(function initNavbar() {
	const navbar = document.getElementById("navbar");
	if (!navbar) return;

	let ticking = false;

	function onScroll() {
		if (!ticking) {
			requestAnimationFrame(() => {
				if (window.scrollY > 40) {
					navbar.classList.add("scrolled");
				} else {
					navbar.classList.remove("scrolled");
				}
				ticking = false;
			});
			ticking = true;
		}
	}

	window.addEventListener("scroll", onScroll, { passive: true });
})();

// ─────────────────────────────────────────────
// 3. SCROLL REVEAL (IntersectionObserver)
// ─────────────────────────────────────────────

(function initScrollReveal() {
	const elements = document.querySelectorAll(".reveal");
	if (!elements.length) return;

	const observer = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					entry.target.classList.add("revealed");
					observer.unobserve(entry.target);
				}
			});
		},
		{ threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
	);

	elements.forEach((el) => observer.observe(el));
})();

// ─────────────────────────────────────────────
// 4. ANIMATED STAT COUNTERS
// ─────────────────────────────────────────────

(function initStatCounters() {
	const statNumbers = document.querySelectorAll(".stat-number[data-count]");
	if (!statNumbers.length) return;

	// Prefix map for formatting
	const prefixMap = {
		stat_0: "Rp", // 4.200.000
		stat_1: "", // 7
		stat_2: "", // 62
	};
	const suffixMap = {
		stat_0: "",
		stat_1: "",
		stat_2: "%",
	};

	const observer = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry, idx) => {
				if (entry.isIntersecting) {
					const el = entry.target;
					const target = parseInt(el.dataset.count, 10);

					// Pick the right formatter
					let formatter;
					if (target >= 1_000_000) {
						// Rupiah
						formatter = (n) => "Rp" + n.toLocaleString("id-ID");
					} else if (el.dataset.count === "62") {
						formatter = (n) => n + "%";
					} else {
						formatter = (n) => n.toString();
					}

					animateCount(el, target, 1800, formatter);
					observer.unobserve(el);
				}
			});
		},
		{ threshold: 0.5 },
	);

	statNumbers.forEach((el) => observer.observe(el));
})();

// ─────────────────────────────────────────────
// 5. SUBSCRIPTION CALCULATOR
// ─────────────────────────────────────────────

(function initCalculator() {
	const slider = document.getElementById("sub-slider");
	const sliderCount = document.getElementById("slider-count");
	const monthlyCost = document.getElementById("monthly-cost");
	const annualCost = document.getElementById("annual-cost");
	const savingsBar = document.getElementById("savings-bar");
	const potentialSavings = document.getElementById("potential-savings");

	if (!slider) return;

	// Average cost per subscription per month (IDR)
	// Mix of cheap (Rp49k) to expensive (Rp500k) subscriptions
	const avgCostPerSub = 155_000; // Rp155.000 average
	const savingsRate = 0.3; // SubTrackr helps save ~30%

	// Fun comparison text for annual cost
	const comparisons = [
		"Bisa beli tiket Bali PP 1x 😬",
		"Bisa beli tiket Bali PP 2x 😬",
		"Bisa beli PS5 hampir 1 unit 😬",
		"Bisa beli iPhone baru bekas 😬",
		"Gila. Beneran gila. 😱",
		"Ini lebih mahal dari UKT semester! 😱",
		"Bisa liburan ke Bangkok PP 2x 😱",
		"Hampir seharga motor matic second 😱",
	];

	function getComparison(subCount) {
		const idx = clamp(
			Math.floor((subCount - 1) / 2),
			0,
			comparisons.length - 1,
		);
		return comparisons[idx];
	}

	function updateSlider(value) {
		const count = parseInt(value, 10);
		const monthly = count * avgCostPerSub;
		const annual = monthly * 12;
		const savings = annual * savingsRate;
		const barPct = clamp(((count - 1) / 14) * 100, 5, 100);

		sliderCount.textContent =
			count + (count === 1 ? " langganan" : " langganan");
		monthlyCost.textContent = formatRupiah(monthly);
		annualCost.textContent = formatRupiah(annual);
		potentialSavings.textContent = formatRupiah(savings);
		savingsBar.style.width = barPct + "%";

		// Update note
		const noteEl = annualCost
			.closest(".calc-result-card")
			?.querySelector(".result-note");
		if (noteEl) noteEl.textContent = getComparison(count);

		// Update slider fill (background gradient trick)
		const pct = ((count - 1) / 14) * 100;
		slider.style.background = `linear-gradient(to right, var(--green) ${pct}%, var(--surface-3) ${pct}%)`;
	}

	// Init with default value
	updateSlider(slider.value);

	slider.addEventListener("input", (e) => updateSlider(e.target.value));
})();

// ─────────────────────────────────────────────
// 6. LIVE WAITLIST COUNTER
// ─────────────────────────────────────────────

(function initWaitlistCounter() {
	const liveCounter = document.getElementById("live-counter");
	const waitlistCounter = document.getElementById("waitlist-counter-display");

	if (!liveCounter && !waitlistCounter) return;

	let currentCount = 1247;

	function formatCount(n) {
		return n.toLocaleString("id-ID");
	}

	function updateAll() {
		if (liveCounter) liveCounter.textContent = formatCount(currentCount);
		if (waitlistCounter)
			waitlistCounter.textContent = formatCount(currentCount);
	}

	// Perform a smooth number tick
	function tick() {
		const increment = Math.floor(Math.random() * 3) + 1; // 1–3
		currentCount += increment;
		updateAll();
	}

	// Initial display
	updateAll();

	// Tick every 3–9 seconds (random interval for realism)
	function scheduleNext() {
		const delay = Math.floor(Math.random() * 6000) + 3000; // 3s–9s
		setTimeout(() => {
			tick();
			scheduleNext();
		}, delay);
	}

	scheduleNext();
})();

// ─────────────────────────────────────────────
// 7. DONUT CHART ANIMATION
// ─────────────────────────────────────────────

(function initDonutChart() {
	const segments = document.querySelectorAll("#donut-chart .donut-segment");
	if (!segments.length) return;

	// The target dasharray values (from HTML attributes)
	const targets = [
		{ da: "175.93 263.89", doi: "0" }, // Hiburan 40%
		{ da: "131.95 307.87", doi: "-175.93" }, // Kerja 30%
		{ da: "131.95 307.87", doi: "-307.88" }, // Sia-sia 30%
	];

	// Initially set to 0
	segments.forEach((seg) => {
		seg.style.strokeDasharray = "0 440";
	});

	let animated = false;

	const observer = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting && !animated) {
					animated = true;
					// Stagger animate each segment
					segments.forEach((seg, i) => {
						setTimeout(() => {
							const t = targets[i];
							seg.style.strokeDasharray = t.da;
							seg.style.strokeDashoffset = t.doi;
							seg.style.transition =
								"stroke-dasharray 1.2s cubic-bezier(0.16, 1, 0.3, 1)";
						}, i * 200);
					});
					observer.disconnect();
				}
			});
		},
		{ threshold: 0.3 },
	);

	const chartSection = document.getElementById("chart-section");
	if (chartSection) observer.observe(chartSection);
})();

// ─────────────────────────────────────────────
// 8. WAITLIST FORM SUBMISSION
// ─────────────────────────────────────────────

(function initWaitlistForm() {
	const form = document.getElementById("waitlist-form");
	const input = document.getElementById("email-input");
	const errorEl = document.getElementById("form-error");
	const success = document.getElementById("waitlist-success");
	const rankEl = document.getElementById("success-rank");

	if (!form) return;

	function validateEmail(email) {
		return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
	}

	function showError(msg) {
		errorEl.textContent = msg;
		input.classList.add("error");
		// Small shake
		input.style.animation = "moneyLeak 0.4s ease";
		setTimeout(() => {
			input.style.animation = "";
		}, 400);
	}

	function clearError() {
		errorEl.textContent = "";
		input.classList.remove("error");
	}

	input.addEventListener("input", clearError);

	form.addEventListener("submit", (e) => {
		e.preventDefault();
		const email = input.value.trim();

		if (!email) {
			showError("Masukkan alamat email kamu dulu ya 👆");
			return;
		}
		if (!validateEmail(email)) {
			showError("Format email tidak valid. Coba lagi?");
			return;
		}

		clearError();

		// Simulate submission
		const submitBtn = form.querySelector('[type="submit"]');
		submitBtn.textContent = "Mendaftarkan...";
		submitBtn.disabled = true;

		setTimeout(() => {
			// Generate a waitlist position (range: 450–650)
			const position = Math.floor(Math.random() * 200) + 450;

			// Update rank display
			if (rankEl) {
				const span = rankEl.querySelector("span");
				if (span) span.textContent = position;
				rankEl.innerHTML = "#<span>" + position + "</span>";
			}

			// Show success, hide form
			form.hidden = true;
			success.hidden = false;

			// Store email for referral (session only)
			try {
				sessionStorage.setItem("st_email", email);
			} catch (_) {}
		}, 1200);
	});
})();

// ─────────────────────────────────────────────
// 9. REFERRAL SHARE FUNCTIONS
// ─────────────────────────────────────────────

// Expose to global scope so inline onclick works
window.shareWhatsApp = function () {
	const text = encodeURIComponent(
		"Gue baru daftar SubTrackr – aplikasi yang bantu lacak dan stop langganan siluman! " +
			"Cobain daftar early access gratis di sini: https://subtrackr.app/?ref=share",
	);
	window.open("https://wa.me/?text=" + text, "_blank", "noopener,noreferrer");
};

window.copyReferral = function () {
	const url =
		"https://subtrackr.app/?ref=" +
		btoa((sessionStorage.getItem("st_email") || "user") + Date.now()).slice(
			0,
			8,
		);

	const btn = document.getElementById("copy-btn-text");

	if (navigator.clipboard) {
		navigator.clipboard
			.writeText(url)
			.then(() => {
				if (btn) {
					btn.textContent = "✓ Tersalin!";
					setTimeout(() => {
						btn.textContent = "Salin Link Referral";
					}, 2500);
				}
			})
			.catch(() => fallbackCopy(url, btn));
	} else {
		fallbackCopy(url, btn);
	}
};

function fallbackCopy(text, btn) {
	const ta = document.createElement("textarea");
	ta.value = text;
	ta.style.cssText = "position:fixed;opacity:0";
	document.body.appendChild(ta);
	ta.focus();
	ta.select();
	try {
		document.execCommand("copy");
		if (btn) {
			btn.textContent = "✓ Tersalin!";
			setTimeout(() => {
				btn.textContent = "Salin Link Referral";
			}, 2500);
		}
	} catch (_) {}
	document.body.removeChild(ta);
}

// ─────────────────────────────────────────────
// 10. SMOOTH SCROLL FOR ANCHOR LINKS
// ─────────────────────────────────────────────

(function initSmoothScroll() {
	document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
		anchor.addEventListener("click", (e) => {
			const targetId = anchor.getAttribute("href").slice(1);
			if (!targetId) return;
			const target = document.getElementById(targetId);
			if (!target) return;
			e.preventDefault();
			const navH = document.getElementById("navbar")?.offsetHeight || 72;
			const top =
				target.getBoundingClientRect().top + window.scrollY - navH - 16;
			window.scrollTo({ top, behavior: "smooth" });
		});
	});
})();

// ─────────────────────────────────────────────
// 11. PHONE MOCKUP NOTIFICATION INTERACTION
//     Clicking notif cards triggers a quick shake
// ─────────────────────────────────────────────

(function initPhoneInteraction() {
	document.querySelectorAll(".notif-card").forEach((card) => {
		card.addEventListener("click", () => {
			const amountEl = card.querySelector(".notif-amount");
			if (!amountEl) return;
			amountEl.style.animation = "none";
			// Force reflow
			void amountEl.offsetWidth;
			amountEl.style.animation = "moneyLeak 0.5s ease";
		});
	});

	// Phone total also shakes on click
	const totalAmount = document.querySelector(".phone-total-amount");
	if (totalAmount) {
		totalAmount.addEventListener("click", () => {
			totalAmount.style.animation = "none";
			void totalAmount.offsetWidth;
			totalAmount.style.animation = "moneyLeak 0.6s ease";
		});
	}
})();

// ─────────────────────────────────────────────
// 12. SLIDER TRACK FILL on load
// ─────────────────────────────────────────────

(function initSliderFill() {
	const slider = document.getElementById("sub-slider");
	if (!slider) return;

	function updateFill() {
		const min = parseInt(slider.min, 10);
		const max = parseInt(slider.max, 10);
		const val = parseInt(slider.value, 10);
		const pct = ((val - min) / (max - min)) * 100;
		slider.style.background = `linear-gradient(to right, var(--green) ${pct}%, var(--surface-3) ${pct}%)`;
	}

	slider.addEventListener("input", updateFill);
	// Call on init (after calculator also calls it, this is a safety net)
	updateFill();
})();

// ─────────────────────────────────────────────
// 13. PARALLAX GLOW ON HERO (subtle mouse follow)
// ─────────────────────────────────────────────

(function initParallaxGlow() {
	const glow = document.querySelector(".hero-glow");
	if (!glow || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
		return;

	let raf;
	let tx = 0,
		ty = 0;
	let cx = 0,
		cy = 0;

	document.addEventListener("mousemove", (e) => {
		tx = (e.clientX / window.innerWidth) * 30 - 15;
		ty = (e.clientY / window.innerHeight) * 30 - 15;
	});

	function animate() {
		cx += (tx - cx) * 0.05;
		cy += (ty - cy) * 0.05;
		glow.style.transform = `translate(${cx}px, ${cy}px)`;
		raf = requestAnimationFrame(animate);
	}

	animate();

	// Only run while hero is visible
	const hero = document.getElementById("hero");
	const obs = new IntersectionObserver((entries) => {
		if (!entries[0].isIntersecting) {
			cancelAnimationFrame(raf);
		} else {
			animate();
		}
	});
	if (hero) obs.observe(hero);
})();
