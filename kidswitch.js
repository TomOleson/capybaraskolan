(function () {
  const CHILD_KEY = 'capy_active_child';
  const KIDS_KEY = 'capy_linked_kids';
  const NAMES_KEY = 'capy_kid_names';
  const OWNER_KEY = 'capy_kids_owner';

  const C = () => window.CSYNC || {};
  const clean = raw => C().cleanCode
    ? C().cleanCode(raw)
    : String(raw || '').trim().toLowerCase().replace(/[^a-z0-9åäö_-]/g, '');
  const esc = s => C().safeEsc
    ? C().safeEsc(s)
    : String(s || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

  let unsubParent = null, activeParent = '', retryT = null;
  let kids = [], kidNames = {}, fetchedCodes = new Set();
  let showPanel = false, draftCode = '', msg = '', msgErr = false, busy = false, confirmDel = '';

  function isParentHome() {
    if (!C().getRole || C().getRole() !== 'parent' || !C().getCode || !C().getCode()) return false;
    return typeof view === 'undefined' || view === 'home';
  }

  function loadCache(parentCode) {
    try {
      if (localStorage.getItem(OWNER_KEY) !== parentCode) {
        kids = []; kidNames = {}; return;
      }
      const rk = JSON.parse(localStorage.getItem(KIDS_KEY) || '[]');
      const rn = JSON.parse(localStorage.getItem(NAMES_KEY) || '{}');
      if (Array.isArray(rk)) kids = rk.map(clean).filter(Boolean);
      if (rn && typeof rn === 'object') kidNames = rn;
    } catch (e) {}
  }

  function saveCache(parentCode) {
    try {
      localStorage.setItem(OWNER_KEY, parentCode);
      localStorage.setItem(KIDS_KEY, JSON.stringify(kids));
      localStorage.setItem(NAMES_KEY, JSON.stringify(kidNames));
    } catch (e) {}
  }

  function getActiveKid() {
    return clean(C().getActiveChildCode ? C().getActiveChildCode() : localStorage.getItem(CHILD_KEY)) || kids[0] || '';
  }

  function fetchKidNames(codes) {
    const store = C().initDb && C().initDb();
    if (!store) return;
    codes.forEach(k => {
      if (fetchedCodes.has(k)) return;
      fetchedCodes.add(k);
      store.collection('profiles').doc(k).get().then(snap => {
        if (!snap.exists) return;
        const nm = String((snap.data() || {}).name || k).trim() || k;
        if (kidNames[k] !== nm) {
          kidNames[k] = nm;
          saveCache(activeParent);
          paintBar();
        }
      }).catch(() => { fetchedCodes.delete(k); });
    });
  }

  function ensureListener() {
    const parentCode = C().getCode ? C().getCode() : '';
    if (!parentCode) return;

    if (parentCode !== activeParent) {
      if (unsubParent) { unsubParent(); unsubParent = null; }
      activeParent = parentCode;
      fetchedCodes.clear();
      loadCache(parentCode);
    }
    if (unsubParent) return;

    const store = C().initDb && C().initDb();
    if (!store) {
      if (!retryT) retryT = setTimeout(() => { retryT = null; syncBar(); }, 600);
      return;
    }

    unsubParent = store.collection('profiles').doc(parentCode).onSnapshot(doc => {
      const d = doc.exists ? (doc.data() || {}) : {};
      const remote = Array.isArray(d.linkedChildren) ? d.linkedChildren.map(clean).filter(Boolean) : [];
      const act = clean(C().getActiveChildCode ? C().getActiveChildCode() : localStorage.getItem(CHILD_KEY));
      kids = [...new Set([...remote, ...(act ? [act] : [])])];
      saveCache(parentCode);
      fetchKidNames(kids);
      paintBar();
    }, () => {});
  }

  function buildBarHtml() {
    const act = getActiveKid();
    const actDoc = C().getChildDocData ? C().getChildDocData() : null;
    if (act && actDoc && actDoc.name) {
      const nm = String(actDoc.name).trim();
      if (nm && kidNames[act] !== nm) {
        kidNames[act] = nm;
        saveCache(activeParent);
      }
    }

    const list = [...new Set([...kids, ...(act ? [act] : [])])];
    const pills = list.map(k => {
      const isAct = k === act;
      const lbl = kidNames[k] || k;
      return `<button type="button" onclick="ksSwitch('${k}')" style="flex:1 1 auto;min-width:0;max-width:100%;min-height:38px;padding:6px 12px;border-radius:999px;font-size:15px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;background:${isAct ? 'var(--acc)' : 'var(--soft)'};color:${isAct ? '#fff' : 'var(--ink)'};box-shadow:${isAct ? '0 3px 0 var(--acc2)' : 'none'}">${isAct ? '● ' : ''}${esc(lbl)}</button>`;
    }).join('');

    const panel = showPanel ? `
      <div style="margin-top:8px;padding-top:8px;border-top:1px dashed rgba(47,143,131,.35);text-align:left">
        <div style="font-size:14px;font-weight:600;margin-bottom:4px">➕ Koppla ett till barn</div>
        <div style="display:flex;gap:6px;align-items:center">
          <input id="ks-inp" value="${esc(draftCode)}" oninput="ksDraft(this.value)" onkeydown="if(event.key==='Enter')ksAddChild()" placeholder="Barnets profilkod" autocapitalize="none" autocorrect="off" style="margin:0;flex:1;min-width:0;padding:8px 10px;font-size:16px">
          <button type="button" onclick="ksAddChild()" ${busy ? 'disabled' : ''} style="flex:0 0 auto;min-height:42px;padding:8px 14px;background:var(--acc);color:#fff;font-size:15px;font-weight:600;box-shadow:0 3px 0 var(--acc2)">${busy ? '⏳' : 'Lägg till'}</button>
        </div>
        ${msg ? `<div class="small" style="margin-top:6px;font-weight:600;color:${msgErr ? 'var(--bad)' : 'var(--ok)'}">${esc(msg)}</div>` : ''}
        ${list.length > 1 ? `
          <div style="margin-top:8px;padding-top:6px;border-top:1px solid rgba(128,128,128,.15)">
            <div class="small" style="margin-bottom:4px;font-weight:600">Kopplade barn (${list.length}):</div>
            ${list.map(k => {
              const lbl = kidNames[k] || k;
              const asking = confirmDel === k;
              return `<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;padding:3px 0;font-size:14px">
                <span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"><b>${esc(lbl)}</b> <span class="small">(${esc(k)})</span></span>
                ${asking
                  ? `<div style="display:flex;gap:4px;flex:0 0 auto"><button type="button" onclick="ksRemoveChild('${k}')" style="min-height:30px;padding:3px 8px;font-size:12px;font-weight:600;background:var(--bad);color:#fff;border-radius:10px;box-shadow:none">Ta bort</button><button type="button" onclick="ksCancelDel()" style="min-height:30px;padding:3px 8px;font-size:12px;background:var(--soft);border-radius:10px;box-shadow:none">Avbryt</button></div>`
                  : `<button type="button" onclick="ksAskDel('${k}')" style="flex:0 0 auto;min-height:30px;padding:3px 8px;font-size:12px;background:var(--soft);border-radius:10px;box-shadow:none">Ta bort</button>`}
              </div>`;
            }).join('')}
            <div class="small" style="margin-top:4px;opacity:.75">Tar bara bort kopplingen i din lista – barnets profil raderas inte.</div>
          </div>` : ''}
      </div>` : '';

    return `<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
      <span class="small" style="font-weight:600;opacity:.78;margin-right:2px">Barn:</span>
      ${pills}
      <button type="button" aria-label="Lägg till eller hantera barn" onclick="ksTogglePanel()" style="flex:0 0 auto;min-height:38px;min-width:42px;padding:6px 11px;border-radius:999px;font-size:16px;font-weight:600;background:${showPanel ? 'var(--pink)' : 'var(--soft)'};color:${showPanel ? '#fff' : 'var(--ink)'};box-shadow:none">${showPanel ? '✕' : '＋'}</button>
    </div>${panel}`;
  }

  function paintBar() {
    const app = document.getElementById('app');
    if (!app) return;
    if (!isParentHome()) {
      const old = document.getElementById('kid-switch-bar');
      if (old) old.remove();
      return;
    }

    let bar = document.getElementById('kid-switch-bar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'kid-switch-bar';
      bar.className = 'card';
      bar.style.cssText = 'padding:9px 10px;margin:6px 0 8px';
      const pBox = document.getElementById('parent-home-root');
      const navEl = app.querySelector('.nav');
      if (pBox && pBox.parentElement === app) app.insertBefore(bar, pBox);
      else if (navEl && navEl.nextSibling) app.insertBefore(bar, navEl.nextSibling);
      else app.appendChild(bar);
    }
    bar.innerHTML = buildBarHtml();
  }

  function syncBar() {
    if (!isParentHome()) {
      const old = document.getElementById('kid-switch-bar');
      if (old) old.remove();
      return;
    }
    ensureListener();
    paintBar();
  }

  window.ksDraft = v => { draftCode = String(v || ''); };

  window.ksTogglePanel = () => {
    showPanel = !showPanel;
    msg = ''; msgErr = false; confirmDel = '';
    if (!showPanel) draftCode = '';
    paintBar();
  };

  window.ksSwitch = rawCode => {
    const target = clean(rawCode);
    if (!target || target === getActiveKid()) return;
    localStorage.setItem(CHILD_KEY, target);
    location.reload();
  };

  window.ksAddChild = async () => {
    const inp = document.getElementById('ks-inp');
    const fc = clean(inp ? inp.value : draftCode);
    const parentCode = C().getCode ? C().getCode() : '';
    const store = C().initDb && C().initDb();
    if (!store || !parentCode) return;

    if (fc.length < 4) {
      msg = 'Skriv barnets profilkod (minst 4 tecken).'; msgErr = true; paintBar(); return;
    }
    if (fc === parentCode) {
      msg = 'Det där är din egen föräldrakod.'; msgErr = true; paintBar(); return;
    }

    busy = true; msg = 'Kollar profilkod...'; msgErr = false; paintBar();
    try {
      const snap = await store.collection('profiles').doc(fc).get();
      if (!snap.exists || (snap.data() || {}).role === 'parent') {
        busy = false;
        msg = `Hittade ingen barnprofil med koden ”${fc}”.`;
        msgErr = true; paintBar(); return;
      }

      const cName = String((snap.data() || {}).name || fc).trim() || fc;
      const pRef = store.collection('profiles').doc(parentCode);
      const pSnap = await pRef.get();
      const curRemote = (pSnap.exists && Array.isArray(pSnap.data().linkedChildren))
        ? pSnap.data().linkedChildren.map(clean).filter(Boolean)
        : [];
      const curAct = clean(C().getActiveChildCode ? C().getActiveChildCode() : localStorage.getItem(CHILD_KEY));
      const nextKids = [...new Set([...curRemote, ...(curAct ? [curAct] : []), fc])];

      await pRef.set({ linkedChildren: nextKids, updatedAt: Date.now() }, { merge: true });
      kids = nextKids;
      kidNames[fc] = cName;
      saveCache(parentCode);
      localStorage.setItem(CHILD_KEY, fc);
      draftCode = ''; busy = false;
      location.reload();
    } catch (e) {
      busy = false;
      msg = 'Kunde inte koppla just nu. Kontrollera anslutningen.';
      msgErr = true; paintBar();
    }
  };

  window.ksAskDel = rawCode => { confirmDel = clean(rawCode); msg = ''; paintBar(); };
  window.ksCancelDel = () => { confirmDel = ''; paintBar(); };

  window.ksRemoveChild = async rawCode => {
    const fc = clean(rawCode);
    const parentCode = C().getCode ? C().getCode() : '';
    const store = C().initDb && C().initDb();
    if (!fc || !parentCode || !store) return;

    try {
      const pRef = store.collection('profiles').doc(parentCode);
      const pSnap = await pRef.get();
      const curRemote = (pSnap.exists && Array.isArray(pSnap.data().linkedChildren))
        ? pSnap.data().linkedChildren.map(clean).filter(Boolean)
        : kids.slice();
      const nextKids = curRemote.filter(k => k !== fc);
      if (!nextKids.length) {
        confirmDel = ''; msg = 'Du behöver ha minst ett barn kvar i listan.'; msgErr = true; paintBar(); return;
      }

      await pRef.set({ linkedChildren: nextKids, updatedAt: Date.now() }, { merge: true });
      kids = nextKids;
      delete kidNames[fc];
      fetchedCodes.delete(fc);
      saveCache(parentCode);
      confirmDel = '';

      if (fc === getActiveKid()) {
        localStorage.setItem(CHILD_KEY, nextKids[0]);
        location.reload();
        return;
      }
      msg = `Tog bort ”${fc}” från din lista.`;
      msgErr = false;
      paintBar();
    } catch (e) {
      confirmDel = '';
      msg = 'Kunde inte ta bort just nu.';
      msgErr = true;
      paintBar();
    }
  };

  const _origRender = window.render;
  if (typeof _origRender === 'function') {
    window.render = function () {
      _origRender();
      syncBar();
    };
  }

  window.CSYNC_HOOKS = window.CSYNC_HOOKS || {};
  const _oldDisc = window.CSYNC_HOOKS.onDisconnect;
  window.CSYNC_HOOKS.onDisconnect = function () {
    if (unsubParent) { unsubParent(); unsubParent = null; }
    activeParent = ''; kids = []; kidNames = {}; fetchedCodes.clear();
    showPanel = false; draftCode = ''; msg = ''; msgErr = false; confirmDel = '';
    [KIDS_KEY, NAMES_KEY, OWNER_KEY].forEach(k => localStorage.removeItem(k));
    if (_oldDisc) _oldDisc();
  };
})();