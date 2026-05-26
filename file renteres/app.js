/* ============================================================
   RENTERS — MAIN APP JS (shared across all pages)
   ============================================================ */

// ── NAVBAR SCROLL ──
window.addEventListener('scroll', () => {
  const n = document.getElementById('navbar');
  if (n) n.classList.toggle('scrolled', window.scrollY > 20);
});

// ── NAVIGATION ──
function goTo(url) { window.location.href = url; }

// ── ROLE MODAL ──
function openRoleModal() {
  const m = document.getElementById('roleModal');
  if (m) { m.classList.remove('hidden'); document.body.style.overflow = 'hidden'; }
}

function closeModal(id) {
  const m = document.getElementById(id);
  if (m) { m.classList.add('hidden'); document.body.style.overflow = ''; }
}

function closeIfOverlay(event, id) {
  if (event.target === event.currentTarget) closeModal(id);
}

// ── SIGNUP MODALS ──
function showSignup() {
  const m = document.getElementById('signupModal');
  if (m) { m.classList.remove('hidden'); document.body.style.overflow = 'hidden'; }
}
function showOwnerSignup() {
  const m = document.getElementById('ownerSignupModal');
  if (m) { m.classList.remove('hidden'); document.body.style.overflow = 'hidden'; }
}

// ── TOAST ──
function showToast(msg, type = 'info', dur = 3400) {
  const t = document.getElementById('toast');
  if (!t) return;
  const ic = { success: '✅', error: '❌', info: 'ℹ️' };
  t.innerHTML = `<span>${ic[type] || ic.info}</span><span>${msg}</span>`;
  t.className = `toast ${type} show`;
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), dur);
}

// ── PASSWORD TOGGLE ──
function togglePass(inputId, btn) {
  const el = document.getElementById(inputId);
  if (!el) return;
  const isPass = el.type === 'password';
  el.type = isPass ? 'text' : 'password';
  const icon = btn.querySelector('i');
  if (icon) icon.className = isPass ? 'fas fa-eye-slash' : 'fas fa-eye';
}

// ── STUDENT LOGIN TABS ──
function switchTab(tab) {
  ['password', 'otp'].forEach(t => {
    document.getElementById('tab-' + t)?.classList.toggle('active', t === tab);
    document.getElementById('form-' + t)?.classList.toggle('hidden', t !== tab);
  });
}

// ── OWNER TABS ──
function ownerSwitchTab(tab) {
  ['password', 'otp'].forEach(t => {
    document.getElementById('owner-tab-' + t)?.classList.toggle('active', t === tab);
    document.getElementById('owner-form-' + t)?.classList.toggle('hidden', t !== tab);
  });
}

// ── OWNER LOGIN ──
function handleOwnerLogin(event) {
  event.preventDefault();
  const email = document.getElementById('owner-email')?.value?.trim();
  const pass = document.getElementById('owner-password')?.value;
  if (!email || !pass) { showToast('Please fill in all fields', 'error'); return; }
  const btn = event.target.querySelector('.btn-submit');
  if (btn) { btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Logging in...'; btn.disabled = true; }
  setTimeout(() => {
    showToast('Welcome back, Landlord! 🏢', 'success');
    if (btn) {
      btn.innerHTML = '<i class="fas fa-check"></i> Logged In!';
      btn.style.background = '#22c55e';
      setTimeout(() => {
        btn.innerHTML = '<span>Login as Landlord</span><i class="fas fa-arrow-right"></i>';
        btn.disabled = false; btn.style.background = '';
      }, 2500);
    }
  }, 1500);
}

// ── OWNER OTP ──
function ownerSendOTP() {
  const ph = document.getElementById('owner-otp-phone')?.value?.trim();
  if (!ph || ph.length !== 10) { showToast('Enter valid 10-digit mobile number', 'error'); return; }
  const btn = document.getElementById('owner-btn-send-otp');
  if (btn) { btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...'; btn.disabled = true; }
  setTimeout(() => {
    document.getElementById('owner-otp-field-group')?.classList.remove('hidden');
    document.getElementById('owner-btn-send-otp')?.classList.add('hidden');
    document.getElementById('owner-btn-verify-otp')?.classList.remove('hidden');
    showToast(`OTP sent to +91 ${ph} (Demo: any 6 digits)`, 'success');
    startOTPTimer('owner-otp-timer');
  }, 1200);
}

function handleOwnerOTPLogin(event) {
  event.preventDefault();
  const digits = [...document.querySelectorAll('#owner-form-otp .otp-digit')].map(i => i.value).join('');
  if (digits.length !== 6) { showToast('Enter complete 6-digit OTP', 'error'); return; }
  showToast('Verifying OTP...', 'info');
  setTimeout(() => showToast('Welcome back, Landlord! 🏢', 'success'), 1000);
}

// ── OWNER SIGNUP ──
function handleOwnerSignup(event) {
  event.preventDefault();
  const btn = event.target.querySelector('.btn-submit');
  if (btn) { btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...'; btn.disabled = true; }
  setTimeout(() => {
    showToast('Registration submitted! KYC verification in 24hrs 🏅', 'success', 5000);
    closeModal('ownerSignupModal');
    if (btn) { btn.innerHTML = '<span>Register & Get KYC Badge</span><i class="fas fa-shield-check"></i>'; btn.disabled = false; }
    event.target.reset();
  }, 2000);
}

// ── OTP NAVIGATION ──
function otpNext(input) {
  input.value = input.value.replace(/[^0-9]/g, '');
  if (input.value.length === 1) {
    input.classList.add('filled');
    input.nextElementSibling?.focus();
  } else {
    input.classList.remove('filled');
  }
}

function otpBack(event, input) {
  if (event.key === 'Backspace' && !input.value) {
    const prev = input.previousElementSibling;
    if (prev && prev.classList.contains('otp-digit')) {
      prev.value = ''; prev.classList.remove('filled'); prev.focus();
    }
  }
}

// ── OTP SEND (student) ──
function sendOTP() {
  const ph = document.getElementById('otp-phone')?.value?.trim();
  if (!ph || ph.length !== 10) { showToast('Enter valid 10-digit mobile number', 'error'); return; }
  const btn = document.getElementById('btn-send-otp');
  if (btn) { btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...'; btn.disabled = true; }
  setTimeout(() => {
    document.getElementById('otp-field-group')?.classList.remove('hidden');
    document.getElementById('btn-send-otp')?.classList.add('hidden');
    document.getElementById('btn-verify-otp')?.classList.remove('hidden');
    showToast(`OTP sent to +91 ${ph}`, 'success');
    document.querySelector('.otp-digit')?.focus();
    startOTPTimer('otp-timer');
  }, 1200);
}

// ── OTP TIMER ──
function startOTPTimer(timerId) {
  const el = document.getElementById(timerId);
  if (!el) return;
  let sec = 30;
  el.textContent = sec + 's';
  const iv = setInterval(() => {
    sec--;
    el.textContent = sec > 0 ? sec + 's' : 'now';
    if (sec <= 0) clearInterval(iv);
  }, 1000);
}

function resendOTP(event) {
  event.preventDefault();
  showToast('OTP resent successfully!', 'info');
  startOTPTimer('otp-timer');
  startOTPTimer('owner-otp-timer');
}

// ── GOOGLE LOGIN ──
function handleGoogleLogin() {
  showToast('Google login coming soon! 🔜', 'info');
}

// ── ESCAPE KEY ──
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay:not(.hidden)').forEach(m => {
      m.classList.add('hidden');
      document.body.style.overflow = '';
    });
  }
});

// ── SCROLL ANIMATIONS ──
document.addEventListener('DOMContentLoaded', () => {
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.opacity = '1';
          e.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.listing-card, .step-card, .room-card').forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      obs.observe(el);
    });
  }
});
