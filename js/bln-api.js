/**
 * Black Limitless Network → Vault backend API
 * Override with: window.BLN_API_URL = 'http://localhost:3000/api'
 */
(function (global) {
  const DEFAULT_API = 'https://vault-backend-rho.vercel.app/api';

  function apiBase() {
    return (global.BLN_API_URL || DEFAULT_API).replace(/\/$/, '');
  }

  async function submitNetworkApplication(payload) {
    const res = await fetch(`${apiBase()}/network/apply`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    });

    let data = null;
    try {
      data = await res.json();
    } catch (_) {
      data = null;
    }

    if (!res.ok) {
      const err = new Error((data && data.error) || 'Could not submit application');
      err.status = res.status;
      err.data = data;
      throw err;
    }
    return data;
  }

  let dialogReady = false;

  function ensureDialogStyles() {
    if (document.getElementById('bln-dialog-styles')) return;
    const style = document.createElement('style');
    style.id = 'bln-dialog-styles';
    style.textContent = `
      .bln-dialog-root {
        position: fixed; inset: 0; z-index: 100000;
        display: flex; align-items: center; justify-content: center;
        padding: 1.25rem;
        opacity: 0; pointer-events: none;
        transition: opacity 0.22s ease;
      }
      .bln-dialog-root.is-open {
        opacity: 1; pointer-events: auto;
      }
      .bln-dialog-backdrop {
        position: absolute; inset: 0;
        background: rgba(0, 0, 0, 0.72);
        backdrop-filter: blur(6px);
        -webkit-backdrop-filter: blur(6px);
      }
      .bln-dialog-panel {
        position: relative; z-index: 1;
        width: min(100%, 420px);
        background: linear-gradient(165deg, #1a1a1a 0%, #0d0d0d 100%);
        border: 1px solid rgba(212, 175, 55, 0.45);
        border-radius: 18px;
        box-shadow:
          0 0 0 1px rgba(212, 175, 55, 0.08),
          0 24px 64px rgba(0, 0, 0, 0.65),
          0 0 40px rgba(212, 175, 55, 0.12);
        padding: 1.75rem 1.5rem 1.5rem;
        transform: translateY(12px) scale(0.97);
        transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
        color: #f5f5f5;
        font-family: inherit;
      }
      .bln-dialog-root.is-open .bln-dialog-panel {
        transform: translateY(0) scale(1);
      }
      .bln-dialog-icon {
        width: 56px; height: 56px; border-radius: 50%;
        display: flex; align-items: center; justify-content: center;
        margin: 0 auto 1rem;
        font-size: 1.6rem; font-weight: 700;
      }
      .bln-dialog-root[data-tone="success"] .bln-dialog-icon {
        background: rgba(212, 175, 55, 0.15);
        color: #d4af37;
        border: 1px solid rgba(212, 175, 55, 0.4);
        box-shadow: 0 0 24px rgba(212, 175, 55, 0.2);
      }
      .bln-dialog-root[data-tone="error"] .bln-dialog-icon {
        background: rgba(220, 80, 80, 0.12);
        color: #ef8a8a;
        border: 1px solid rgba(220, 80, 80, 0.35);
      }
      .bln-dialog-root[data-tone="info"] .bln-dialog-icon {
        background: rgba(212, 175, 55, 0.1);
        color: #e0c56a;
        border: 1px solid rgba(212, 175, 55, 0.3);
      }
      .bln-dialog-title {
        margin: 0 0 0.65rem;
        text-align: center;
        font-size: 1.35rem;
        font-weight: 700;
        letter-spacing: 0.02em;
        color: #d4af37;
      }
      .bln-dialog-body {
        margin: 0 0 1.35rem;
        text-align: center;
        font-size: 0.95rem;
        line-height: 1.55;
        color: rgba(255, 255, 255, 0.78);
      }
      .bln-dialog-steps {
        text-align: left;
        margin: 0 0 1.35rem;
        padding: 0.85rem 1rem;
        border-radius: 12px;
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid rgba(255, 255, 255, 0.08);
        list-style: none;
      }
      .bln-dialog-steps li {
        position: relative;
        padding: 0.35rem 0 0.35rem 1.5rem;
        font-size: 0.88rem;
        line-height: 1.45;
        color: rgba(255, 255, 255, 0.72);
      }
      .bln-dialog-steps li::before {
        content: '';
        position: absolute; left: 0; top: 0.7rem;
        width: 8px; height: 8px; border-radius: 50%;
        background: #d4af37;
        box-shadow: 0 0 8px rgba(212, 175, 55, 0.5);
      }
      .bln-dialog-actions {
        display: flex; flex-direction: column; gap: 0.6rem;
      }
      .bln-dialog-btn {
        appearance: none; border: none; cursor: pointer;
        border-radius: 999px;
        padding: 0.85rem 1.25rem;
        font-size: 0.95rem; font-weight: 700;
        letter-spacing: 0.04em; text-transform: uppercase;
        transition: transform 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;
      }
      .bln-dialog-btn:active { transform: scale(0.98); }
      .bln-dialog-btn-primary {
        background: linear-gradient(135deg, #e8c547, #d4af37 45%, #b8922a);
        color: #111;
        box-shadow: 0 8px 24px rgba(212, 175, 55, 0.35);
      }
      .bln-dialog-btn-primary:hover {
        box-shadow: 0 10px 28px rgba(212, 175, 55, 0.5);
      }
      .bln-dialog-btn-ghost {
        background: transparent;
        color: rgba(255, 255, 255, 0.65);
        border: 1px solid rgba(255, 255, 255, 0.14);
      }
      .bln-dialog-btn-ghost:hover {
        color: #fff;
        border-color: rgba(212, 175, 55, 0.4);
      }
      body.bln-dialog-open { overflow: hidden; }
    `;
    document.head.appendChild(style);
  }

  function ensureDialog() {
    ensureDialogStyles();
    let root = document.getElementById('bln-dialog');
    if (root) return root;

    root = document.createElement('div');
    root.id = 'bln-dialog';
    root.className = 'bln-dialog-root';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-hidden', 'true');
    root.innerHTML = `
      <div class="bln-dialog-backdrop" data-bln-close></div>
      <div class="bln-dialog-panel" role="document">
        <div class="bln-dialog-icon" data-bln-icon>✓</div>
        <h2 class="bln-dialog-title" data-bln-title></h2>
        <p class="bln-dialog-body" data-bln-body></p>
        <ul class="bln-dialog-steps" data-bln-steps hidden></ul>
        <div class="bln-dialog-actions">
          <button type="button" class="bln-dialog-btn bln-dialog-btn-primary" data-bln-primary>Continue</button>
          <button type="button" class="bln-dialog-btn bln-dialog-btn-ghost" data-bln-secondary hidden>Close</button>
        </div>
      </div>
    `;
    document.body.appendChild(root);

    function close() {
      root.classList.remove('is-open');
      root.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('bln-dialog-open');
    }

    root.addEventListener('click', function (e) {
      if (e.target && e.target.hasAttribute('data-bln-close')) close();
    });
    root.querySelector('[data-bln-primary]').addEventListener('click', close);
    root.querySelector('[data-bln-secondary]').addEventListener('click', close);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && root.classList.contains('is-open')) close();
    });

    dialogReady = true;
    return root;
  }

  /**
   * @param {{ title: string, body: string, tone?: 'success'|'error'|'info', steps?: string[], primaryLabel?: string, secondaryLabel?: string }} opts
   */
  function showDialog(opts) {
    const root = ensureDialog();
    const tone = opts.tone || 'info';
    root.setAttribute('data-tone', tone);

    const icons = { success: '✓', error: '!', info: '◆' };
    root.querySelector('[data-bln-icon]').textContent = icons[tone] || icons.info;
    root.querySelector('[data-bln-title]').textContent = opts.title || '';
    root.querySelector('[data-bln-body]').textContent = opts.body || '';

    const stepsEl = root.querySelector('[data-bln-steps]');
    stepsEl.innerHTML = '';
    if (opts.steps && opts.steps.length) {
      opts.steps.forEach(function (step) {
        const li = document.createElement('li');
        li.textContent = step;
        stepsEl.appendChild(li);
      });
      stepsEl.hidden = false;
    } else {
      stepsEl.hidden = true;
    }

    const primary = root.querySelector('[data-bln-primary]');
    const secondary = root.querySelector('[data-bln-secondary]');
    primary.textContent = opts.primaryLabel || 'OK';
    if (opts.secondaryLabel) {
      secondary.textContent = opts.secondaryLabel;
      secondary.hidden = false;
    } else {
      secondary.hidden = true;
    }

    document.body.classList.add('bln-dialog-open');
    root.setAttribute('aria-hidden', 'false');
    // next frame for transition
    requestAnimationFrame(function () {
      root.classList.add('is-open');
      primary.focus();
    });
  }

  function bindApplicationForm(formId, options) {
    const form = document.getElementById(formId || 'form');
    const btn = document.getElementById('button');
    if (!form || !btn) return;

    const opts = options || {};
    const defaultLabel = btn.value || 'Submit Application';

    form.addEventListener('submit', async function (event) {
      event.preventDefault();
      btn.value = 'Sending...';
      btn.disabled = true;

      const payload = {
        full_name: (document.getElementById('Name') || {}).value,
        email: (document.getElementById('email') || {}).value,
        phone: (document.getElementById('Number') || {}).value,
        location: (document.getElementById('Location') || {}).value,
        business: (document.getElementById('Business') || {}).value,
        student: (document.getElementById('student') || {}).value,
        membership: (document.getElementById('Membership') || {}).value,
        hear: (document.getElementById('hear') || {}).value,
        applicant_type: opts.applicantType || 'member',
        source_page: opts.sourcePage || location.pathname.split('/').pop() || 'register.html',
      };

      try {
        await submitNetworkApplication(payload);
        btn.value = 'Application Submitted!';
        form.reset();
        showDialog({
          tone: 'success',
          title: 'Application received',
          body: 'You’re in the queue. Our team will review your application shortly.',
          steps: [
            'We review your application',
            'If approved, you get an invite email to set your password',
            'Open the Black Limitless app and subscribe to pay for Member / VIP',
          ],
          primaryLabel: 'Got it',
        });
        setTimeout(function () {
          btn.value = defaultLabel;
          btn.disabled = false;
        }, 2500);
      } catch (err) {
        btn.value = defaultLabel;
        btn.disabled = false;
        if (err.status === 409) {
          showDialog({
            tone: 'info',
            title: 'Already submitted',
            body: err.message || 'You already have a pending application. We’ll be in touch soon.',
            primaryLabel: 'Understood',
          });
        } else {
          showDialog({
            tone: 'error',
            title: 'Couldn’t submit',
            body: err.message || 'Something went wrong. Please check your connection and try again.',
            primaryLabel: 'Try again',
          });
        }
        console.error(err);
      }
    });
  }

  global.BLN = {
    apiBase: apiBase,
    submitNetworkApplication: submitNetworkApplication,
    bindApplicationForm: bindApplicationForm,
    showDialog: showDialog,
  };
})(window);
