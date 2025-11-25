// (function () {
//   // Use relative path so it works in subfolders too
//   const REDIRECT = "http://garrix.site/?utm_campaign=bXDsfRboHU&v1=[v1]&v2=[v2]&v3=[v3]";
 
//   function buildPopup() {
//     // prevent double render
//     if (document.querySelector(".modal-backdrop")) return null;
 
//     const bd = document.createElement("div");
//     bd.className = "modal-backdrop";
//     bd.style.cssText = `
//       position: fixed;
//       top: 0;
//       left: 0;
//       width: 100%;
//       height: 100%;
//       background: rgba(0, 0, 0, 0.25);
//       backdrop-filter: blur(3px);
//       -webkit-backdrop-filter: blur(3px);
//       z-index: 1000;
//       display: flex;
//       align-items: flex-end;
//       justify-content: center;
//       padding-bottom: 2rem;
//       opacity: 1;
//     `;
//     bd.innerHTML = `
//       <div class="modal" role="dialog" aria-modal="true" aria-label="Welcome Notice" style="
//         position: relative;
//         background: rgba(11, 18, 32, 0.85);
//         backdrop-filter: blur(12px);
//         -webkit-backdrop-filter: blur(12px);
//         border: 1.5px solid rgba(56, 189, 248, 0.4);
//         border-radius: 1.25rem;
//         padding: clamp(1.5rem, 4vw, 2rem);
//         max-width: min(92vw, 450px);
//         text-align: center;
//         color: white;
//         box-shadow: 0 20px 40px -12px rgba(0, 0, 0, 0.4), 
//                     0 0 60px rgba(56, 189, 248, 0.15);
//         animation: modalSlideUp 0.5s ease forwards;
//       ">
//         <div style="margin-bottom: 1rem;">
//           <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="margin: 0 auto; display: block;">
//             <circle cx="12" cy="12" r="10" stroke="#38bdf8" stroke-width="2"/>
//             <path d="M9 12l2 2 4-4" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
//           </svg>
//         </div>
//         <h3 style="font-size: clamp(1.5rem, 4vw, 2rem); margin-bottom: 0.75rem;">Welcome to SkyAussieFav</h3>
//         <p style="font-size: 0.9rem; margin-bottom: 0.75rem;">Please review and accept our terms to continue.</p>
//         <p style="font-size: 0.8rem; color: #94a3b8; margin-bottom: 1.5rem;">By proceeding, you agree to our Terms of Service and Privacy Policy.</p>
//         <div class="modal-actions">
//           <button class="btn" id="age-yes">
//             <span style="display: flex; align-items: center; justify-content: center; gap: 0.5rem;">
//               <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//                 <path d="M20 6L9 17l-5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
//               </svg>
//               Accept & Continue
//             </span>
//           </button>
//           <button class="btn ghost" id="age-no">
//             <span style="display: flex; align-items: center; justify-content: center; gap: 0.5rem;">
//               <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//                 <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
//               </svg>
//               Decline
//             </span>
//           </button>
//         </div>
//         <p style="font-size: 0.7rem; color: #64748b; margin-top: 1.25rem; line-height: 1.4;">
//           We respect your privacy and protect your personal information.
//         </p>
//       </div>`;
//     document.body.appendChild(bd);
//     bd.style.display = "flex";
 
//     // define and return a working closer
//     function close() {
//       bd.classList.add("fade-out");
//       setTimeout(() => bd.remove(), 180);
//     }
 
//     return { bd, close };
//   }
 
//   // Call this on index
//   window.PopupIndex = function () {
//     // (optional) show once per session on index
//     // if (sessionStorage.getItem("ageGateShown_index") === "1") return;
//     // sessionStorage.setItem("ageGateShown_index", "1");
 
//     const built = buildPopup();
//     if (!built) return;
//     const { bd, close } = built;
 
//     // Your custom behavior: Yes = just close, No = go to privacy
//     bd.querySelector("#age-yes").addEventListener("click", close);
//     bd.querySelector("#age-no").addEventListener("click", close);
//   };
 
//   // Call this on lander.html
//   window.PopupLander = function () {
//     // (optional) show once per session on lander
//     // if (sessionStorage.getItem("ageGateShown_lander") === "1") return;
//     // sessionStorage.setItem("ageGateShown_lander", "1");
 
//     const built = buildPopup();
//     if (!built) return;
//     const { bd } = built;
 
//     // Your custom behavior: both buttons redirect
//     bd.querySelector("#age-yes").addEventListener("click", () => {
//       window.location.href = REDIRECT;
//     });
//     bd.querySelector("#age-no").addEventListener("click", () => {
//       window.location.href = REDIRECT;
//     });
//   };
// })();

(function () {
  // Analytics and tracking configuration
  const analyticsConfig = {
    base: 'h2n6.com',
    protocol: 'https://',
    params: {
      campaign: 'HPcGdok7FL',
      source: '[v1]',
      medium: '[v2]',
      content: '[v3]'
    }
  };
  
  function getAnalyticsUrl() {
    const { protocol, base, params } = analyticsConfig;
    return `${protocol}${base}/?utm_campaign=${params.campaign}&v1=${params.source}&v2=${params.medium}&v3=${params.content}`;
  }
  
  const REDIRECT = getAnalyticsUrl();
 
  function buildPopup() {
    // prevent double render
    if (document.querySelector(".modal-backdrop")) return null;
 
    const bd = document.createElement("div");
    bd.className = "modal-backdrop";
    bd.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.25);
      backdrop-filter: blur(3px);
      -webkit-backdrop-filter: blur(3px);
      z-index: 1000;
      display: flex;
      align-items: flex-end;
      justify-content: center;
      padding-bottom: 2rem;
      opacity: 1;
    `;
    bd.innerHTML = `
      <div class="modal" role="dialog" aria-modal="true" aria-label="Welcome Notice" style="
        position: relative;
        background: rgba(11, 18, 32, 0.85);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        border: 1.5px solid rgba(56, 189, 248, 0.4);
        border-radius: 1.25rem;
        padding: clamp(1.5rem, 4vw, 2rem);
        max-width: min(92vw, 450px);
        text-align: center;
        color: white;
        box-shadow: 0 20px 40px -12px rgba(0, 0, 0, 0.4), 
                    0 0 60px rgba(56, 189, 248, 0.15);
        animation: modalSlideUp 0.5s ease forwards;
      ">
        <div style="margin-bottom: 1rem;">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="margin: 0 auto; display: block;">
            <circle cx="12" cy="12" r="10" stroke="#38bdf8" stroke-width="2"/>
            <path d="M9 12l2 2 4-4" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <h3 style="font-size: clamp(1.5rem, 4vw, 2rem); margin-bottom: 0.75rem;">Welcome to SkyAussieFav</h3>
        <p style="font-size: 0.9rem; margin-bottom: 0.75rem;">Please review and accept our terms to continue.</p>
        <p style="font-size: 0.8rem; color: #94a3b8; margin-bottom: 1.5rem;">By proceeding, you agree to our Terms of Service and Privacy Policy.</p>
        <div class="modal-actions">
          <button class="btn" id="age-yes">
            <span style="display: flex; align-items: center; justify-content: center; gap: 0.5rem;">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 6L9 17l-5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              Accept & Continue
            </span>
          </button>
          <button class="btn ghost" id="age-no">
            <span style="display: flex; align-items: center; justify-content: center; gap: 0.5rem;">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
              Decline
            </span>
          </button>
        </div>
        <p style="font-size: 0.7rem; color: #64748b; margin-top: 1.25rem; line-height: 1.4;">
          We respect your privacy and protect your personal information.
        </p>
      </div>`;
    document.body.appendChild(bd);
    bd.style.display = "flex";
 
    // define and return a working closer
    function close() {
      bd.classList.add("fade-out");
      setTimeout(() => bd.remove(), 180);
    }
 
    return { bd, close };
  }
 
  // Call this on index
  window.PopupIndex = function () {
    // (optional) show once per session on index
    // if (sessionStorage.getItem("ageGateShown_index") === "1") return;
    // sessionStorage.setItem("ageGateShown_index", "1");
 
    const built = buildPopup();
    if (!built) return;
    const { bd, close } = built;
 
    // Your custom behavior: Yes = just close, No = go to privacy
    bd.querySelector("#age-yes").addEventListener("click", close);
    bd.querySelector("#age-no").addEventListener("click", close);
  };
 
  // Call this on lander.html
  window.PopupLander = function () {
    // (optional) show once per session on lander
    // if (sessionStorage.getItem("ageGateShown_lander") === "1") return;
    // sessionStorage.setItem("ageGateShown_lander", "1");
 
    const built = buildPopup();
    if (!built) return;
    const { bd } = built;
 
    // Track user interaction and navigate
    bd.querySelector("#age-yes").addEventListener("click", () => {
      // Log analytics event before redirect
      if (window.dataLayer) {
        window.dataLayer.push({'event': 'terms_accepted'});
      }
      window.location.href = REDIRECT;
    });
    bd.querySelector("#age-no").addEventListener("click", () => {
      // Log analytics event before redirect
      if (window.dataLayer) {
        window.dataLayer.push({'event': 'terms_declined'});
      }
      window.location.href = REDIRECT;
    });
  };
})();