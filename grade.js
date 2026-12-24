(function () {
  const GRADE_STORAGE_KEY = 'capy_grade_chosen';
  const C = () => window.CSYNC || {};
  const isValidGrade = g => g === 'f' || g === '2' || g === '3';
  let onboardingDismissed = false;

  /* =========================================================
     1. KONTROLLERA OM KONTON HAR BEFINTLIG HISTORIK
     ========================================================= */
  function hasExistingProgress() {
    if (typeof S === 'undefined' || !S) return false;
    if (Number(S.stars || 0) > 0) return true;
    if (S.stats && S.stats.days && Object.keys(S.stats.days).length > 0) return true;
    if (S.day && S.day.d && Array.isArray(S.day.done) && S.day.done.length > 0) return true;
    if (S.worn && Object.values(S.worn).some(Boolean)) return true;
    if (Array.isArray(S.custom) && S.custom.length > 0) return true;
    if (Array.isArray(S.friends) && S.friends.length > 0) return true;
    if (typeof C().getCode === 'function' && C().getCode()) return true;
    return false;
  }

  function ensureGradeSafety() {
    if (typeof S === 'undefined' || !S) return;

    if (!isValidGrade(S.grade) && hasExistingProgress()) {
      S.grade = '2';
      try { localStorage.setItem(GRADE_STORAGE_KEY, '2'); } catch (e) {}
      if (typeof save === 'function') save();
      return;
    }

    if (!isValidGrade(S.grade)) {
      try {
        const saved = localStorage.getItem(GRADE_STORAGE_KEY);
        if (isValidGrade(saved)) {
          S.grade = saved;
          if (typeof save === 'function') save();
        }
      } catch (e) {}
    }
  }

  /* =========================================================
     2. PUBLIKA HJÄLPFUNKTIONER FÖR ÅRSKURS (F, 2 & 3)
     ========================================================= */
  window.getStudentGrade = function () {
    ensureGradeSafety();
    if (typeof S !== 'undefined' && S && isValidGrade(S.grade)) {
      return S.grade;
    }
    return '2';
  };

  window.isPreschoolClass = function () {
    return window.getStudentGrade() === 'f';
  };

  window.isGrade3 = function () {
    return window.getStudentGrade() === '3';
  };

  window.setStudentGrade = function (grade, fromOnboarding) {
    const clean = isValidGrade(grade) ? grade : '2';
    if (typeof S !== 'undefined' && S) {
      S.grade = clean;
      if (typeof save === 'function') save();
    }
    try { localStorage.setItem(GRADE_STORAGE_KEY, clean); } catch (e) {}

    if (typeof C().getCode === 'function' && C().getCode() && typeof C().pushNow === 'function') {
      C().pushNow(C().getCode()).catch(() => {});
    }

    if (fromOnboarding) {
      onboardingDismissed = true;
      const ov = document.getElementById('grade-onboarding-overlay');
      if (ov) ov.remove();
      if (typeof burst === 'function') burst();
    }

    if (typeof render === 'function') render();
  };

  window.openExistingAccountFromOnboarding = function () {
    onboardingDismissed = true;
    const ov = document.getElementById('grade-onboarding-overlay');
    if (ov) ov.remove();
    if (typeof go === 'function') go('sync');
  };

  /* =========================================================
     3. STARTSKÄRM VID NYTT KONTO (FÖRSKOLEKLASS, KLASS 2, ÅK 3)
     ========================================================= */
  function shouldShowOnboarding() {
    if (onboardingDismissed) return false;
    if (typeof S === 'undefined' || !S) return false;
    if (typeof C().getRole === 'function' && C().getRole() === 'parent') return false;
    ensureGradeSafety();
    if (isValidGrade(S.grade)) return false;
    return !hasExistingProgress();
  }

  function syncOnboardingOverlay() {
    const existing = document.getElementById('grade-onboarding-overlay');
    if (!shouldShowOnboarding()) {
      if (existing) existing.remove();
      return;
    }
    if (existing) return;

    const ov = document.createElement('div');
    ov.id = 'grade-onboarding-overlay';
    ov.style.cssText = [
      'position:fixed',
      'inset:0',
      'z-index:9999',
      'background:rgba(15,35,32,.86)',
      'backdrop-filter:blur(6px)',
      'display:flex',
      'align-items:center',
      'justify-content:center',
      'padding:16px',
      'overflow-y:auto'
    ].join(';');

    ov.innerHTML = `
      <div class="card" style="max-width:440px;width:100%;margin:auto;text-align:center;border:3px solid var(--acc);box-shadow:0 18px 40px rgba(0,0,0,.35)">
        <div style="font-size:42px;line-height:1.1;margin-bottom:4px">🦫🎒</div>
        <h2 style="margin:4px 0 6px;font-size:23px">Välkommen till Capybaraskolan!</h2>
        <p class="small" style="margin:0 0 14px;font-size:15px">
          Välj vilken klass du ska börja i så anpassas övningarna efter dig:
        </p>

        <button type="button" onclick="setStudentGrade('f', true)"
          style="width:100%;text-align:left;padding:14px 16px;margin-bottom:10px;border-radius:18px;border:2px solid #2f8f83;background:linear-gradient(135deg,#ecfdf5 0%,#d1fae5 100%);color:#134e4a;cursor:pointer;display:block;box-shadow:0 4px 0 #1e5e56">
          <div style="font-size:19px;font-weight:700;margin-bottom:3px">🌱 Förskoleklass</div>
          <div style="font-size:13.5px;line-height:1.35;opacity:.9">
            Förberedande skolstart med bokstäver, språkljud, rim, antal, former, teknik &amp; fysik.
          </div>
        </button>

        <button type="button" onclick="setStudentGrade('2', true)"
          style="width:100%;text-align:left;padding:14px 16px;margin-bottom:10px;border-radius:18px;border:2px solid #6366f1;background:linear-gradient(135deg,#eef2ff 0%,#e0e7ff 100%);color:#1e1b4b;cursor:pointer;display:block;box-shadow:0 4px 0 #4338ca">
          <div style="font-size:19px;font-weight:700;margin-bottom:3px">🚀 Klass 2</div>
          <div style="font-size:13.5px;line-height:1.35;opacity:.9">
            Hela skolan med matte, läsning, engelska, franska, NO, SO, teknik, fysik &amp; teckenspråk.
          </div>
        </button>

        <button type="button" onclick="setStudentGrade('3', true)"
          style="width:100%;text-align:left;padding:14px 16px;margin-bottom:12px;border-radius:18px;border:2px solid #d97706;background:linear-gradient(135deg,#fffbeb 0%,#fef3c7 100%);color:#451a03;cursor:pointer;display:block;box-shadow:0 4px 0 #b45309">
          <div style="font-size:19px;font-weight:700;margin-bottom:3px">⭐ Årskurs 3</div>
          <div style="font-size:13.5px;line-height:1.35;opacity:.9">
            Tal upp till 1000, division, exakta minuter, area &amp; bråk, ordklasser, NO/SO, fysik &amp; språk.
          </div>
        </button>

        <div class="small" style="margin-top:4px">
          Du kan när som helst byta klass under <b>☁️ Profil &amp; Kod</b>.
        </div>
        <button type="button" onclick="openExistingAccountFromOnboarding()"
          style="margin-top:10px;background:var(--soft);font-size:13.5px;font-weight:600;padding:8px 14px;min-height:36px;border-radius:12px">
          🔑 Jag har redan en profilkod
        </button>
      </div>
    `;

    document.body.appendChild(ov);
  }

  /* =========================================================
     4. ÅRSKURSVÄLJARE ÄVEN INNE UNDER "☁️ PROFIL & KOD"
     ========================================================= */
  function syncProfileGradeCard() {
    if (typeof view === 'undefined' || view !== 'sync') return;
    if (typeof C().getRole === 'function' && C().getRole() === 'parent') return;
    const app = document.getElementById('app');
    if (!app) return;

    const g = window.getStudentGrade();
    let box = document.getElementById('student-grade-card');
    if (!box) {
      box = document.createElement('div');
      box.id = 'student-grade-card';
      box.className = 'card';
      const firstCard = app.querySelector('.card');
      if (firstCard && firstCard.nextSibling) {
        app.insertBefore(box, firstCard.nextSibling);
      } else {
        app.appendChild(box);
      }
    }

    const btnStyle = active =>
      `flex:1;min-width:90px;padding:10px 6px;font-size:15px;font-weight:600;${active ? 'background:var(--acc);color:#fff;box-shadow:0 3px 0 var(--acc2)' : 'background:var(--soft)'}`;

    box.innerHTML = `
      <h2>🎓 Årskurs &amp; Nivå</h2>
      <p class="small" style="margin:4px 0 10px">
        Styr svårighetsgraden på övningarna (stjärnor, kläder och vänner behålls om du byter):
      </p>
      <div class="row" style="gap:6px">
        <button type="button" onclick="setStudentGrade('f', false)" style="${btnStyle(g === 'f')}">
          🌱 F-klass ${g === 'f' ? '✓' : ''}
        </button>
        <button type="button" onclick="setStudentGrade('2', false)" style="${btnStyle(g === '2')}">
          🚀 Klass 2 ${g === '2' ? '✓' : ''}
        </button>
        <button type="button" onclick="setStudentGrade('3', false)" style="${btnStyle(g === '3')}">
          ⭐ Åk 3 ${g === '3' ? '✓' : ''}
        </button>
      </div>
    `;
  }

  /* =========================================================
     5. KOPPLA IN I APPENS RENDER-CYKEL
     ========================================================= */
  ensureGradeSafety();

  const _gOrigRender = window.render;
  if (typeof _gOrigRender === 'function') {
    window.render = function () {
      ensureGradeSafety();
      _gOrigRender();
      syncOnboardingOverlay();
      syncProfileGradeCard();
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      ensureGradeSafety();
      syncOnboardingOverlay();
      syncProfileGradeCard();
    });
  } else {
    syncOnboardingOverlay();
    syncProfileGradeCard();
  }
})();