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

  function bindApplicationForm(formId, options) {
    const form = document.getElementById(formId || 'form');
    const btn = document.getElementById('button');
    if (!form || !btn) return;

    const opts = options || {};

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
        alert(
          'Thank you! Your application was submitted.\n\nNext: our team reviews it. If approved, you get an invite to the Black Limitless app. Membership interest is not charged here — you pay for Student / Member / VIP inside the app after you sign in.'
        );
        form.reset();
        setTimeout(function () {
          btn.value = 'Submit Application';
          btn.disabled = false;
        }, 3000);
      } catch (err) {
        btn.value = 'Submit Application';
        btn.disabled = false;
        if (err.status === 409) {
          alert(err.message || 'You already have a pending application.');
        } else {
          alert(err.message || 'There was an error submitting your application. Please try again.');
        }
        console.error(err);
      }
    });
  }

  global.BLN = {
    apiBase: apiBase,
    submitNetworkApplication: submitNetworkApplication,
    bindApplicationForm: bindApplicationForm,
  };
})(window);
