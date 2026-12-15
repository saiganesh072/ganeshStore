// ====================================================================
// GANESHSTORE - UNIFIED AUTHENTICATION ENGINE (FIREBASE + MOCK + SUPABASE SYNC)
// ====================================================================
// This file is the single source of truth for GaneshStore auth.
// It handles:
// 1. Firebase Auth initialization (if API keys are replaced)
// 2. Mock Auth fallback (if API keys are placeholders)
// 3. Dynamic header updates ("My Account" -> Custom user dropdown)
// 4. Airtight sync with Supabase profiles table for shopping cart & wishlist persistence

const firebaseConfig = {
  apiKey: "YOUR_API_KEY_HERE", // Replace with your actual Firebase API Key
  authDomain: "YOUR_AUTH_DOMAIN_HERE",
  projectId: "YOUR_PROJECT_ID_HERE",
  storageBucket: "YOUR_STORAGE_BUCKET_HERE",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID_HERE",
  appId: "YOUR_APP_ID_HERE"
};

// Check if Firebase has been configured with real API keys
const hasRealFirebaseConfig = 
  firebaseConfig.apiKey && 
  firebaseConfig.apiKey !== "YOUR_API_KEY_HERE" &&
  firebaseConfig.apiKey.trim() !== "";

let db = null;

// Initialize Firebase if configured
if (hasRealFirebaseConfig) {
  try {
    firebase.initializeApp(firebaseConfig);
    db = firebase.firestore();
    console.log("🔥 Firebase initialized successfully!");
  } catch (error) {
    console.error("❌ Failed to initialize Firebase:", error);
  }
} else {
  console.log("ℹ️ Running in Premium Mock Auth mode. (Edit js/auth.js to connect real Firebase)");
}

// Injects drop-down styling dynamically to head
const dropdownStyle = document.createElement('style');
dropdownStyle.innerHTML = `
  .auth-dropdown {
    position: relative;
    display: inline-block;
  }
  .auth-dropdown-menu {
    display: none;
    position: absolute;
    right: 0;
    top: 100%;
    background-color: #ffffff;
    min-width: 160px;
    box-shadow: 0px 8px 16px 0px rgba(0,0,0,0.1);
    z-index: 9999;
    border-radius: 8px;
    border: 1px solid #eeeeee;
    overflow: hidden;
    animation: dropdownFadeIn 0.25s ease;
  }
  .auth-dropdown-menu a {
    color: #333333 !important;
    padding: 12px 16px;
    text-decoration: none;
    display: block;
    font-size: 13px;
    font-weight: 500;
    transition: background-color 0.2s ease, color 0.2s ease;
  }
  .auth-dropdown-menu a:hover {
    background-color: #f8f9fa;
    color: #717fe0 !important;
  }
  .auth-dropdown:hover .auth-dropdown-menu {
    display: block;
  }
  @keyframes dropdownFadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(dropdownStyle);

// Helper to get cookies by name
function getCookieValue(name) {
  let result = document.cookie.match(
    "(^|[^;]+)\\s*" + name + "\\s*=\\s*([^;]+)"
  );
  return result ? decodeURIComponent(result.pop()) : "";
}

// Syncs user profile with Supabase to make cart/wishlist features fully operational
function syncUserProfileWithSupabase(uid, name, email, customerId) {
  return syncSupabaseProfile(uid, name, email).then(profile => {
    if (!customerId || !profile) return profile;
    const profileWithCustomerId = Object.assign({}, profile, { customerId, customer_id: customerId });
    localStorage.setItem('userProfile', JSON.stringify(profileWithCustomerId));
    return profileWithCustomerId;
  });
}

function syncSupabaseProfile(uid, name, email) {
  if (window.supabaseClient) {
    console.log("🔄 Syncing user profile with Supabase...", email);
    return window.supabaseClient
      .from('profiles')
      .select('*')
      .eq('email', email)
      .then(response => {
        let profile = response.data && response.data[0];
        if (profile) {
          console.log("✅ Supabase profile loaded:", profile);
          localStorage.setItem('userProfile', JSON.stringify(profile));
          localStorage.setItem('user', 'loggedin');
          return profile;
        } else {
          // Check by ID as fallback
          return window.supabaseClient
            .from('profiles')
            .select('*')
            .eq('id', uid)
            .then(idResponse => {
              let idProfile = idResponse.data && idResponse.data[0];
              if (idProfile) {
                console.log("✅ Supabase profile loaded by ID:", idProfile);
                localStorage.setItem('userProfile', JSON.stringify(idProfile));
                localStorage.setItem('user', 'loggedin');
                return idProfile;
              } else {
                // Profile doesn't exist, create a new record!
                const newProfileId = (uid && uid.includes('-') && uid.length === 36) ? uid : (typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : 'usr_' + Date.now());
                const newProfile = {
                  id: newProfileId,
                  full_name: name || email.split('@')[0],
                  email: email,
                  phone_number: "1234567890",
                  loyalty_tier: "Bronze",
                  loyalty_points: 100,
                  two_factor_enabled: false,
                  two_factor_secret: null
                };
                
                return window.supabaseClient
                  .from('profiles')
                  .insert(newProfile)
                  .then(insertRes => {
                    if (insertRes.error) {
                      console.warn("⚠️ Supabase email insert failed (old schema without email column), trying fallback profile...", insertRes.error);
                      // Fallback profile matching the original profiles schema
                      const fallbackProfile = {
                        id: newProfileId,
                        full_name: newProfile.full_name,
                        phone_number: "1234567890"
                      };
                      return window.supabaseClient
                        .from('profiles')
                        .insert(fallbackProfile)
                        .then(() => {
                          localStorage.setItem('userProfile', JSON.stringify(fallbackProfile));
                          localStorage.setItem('user', 'loggedin');
                          return fallbackProfile;
                        });
                    }
                    localStorage.setItem('userProfile', JSON.stringify(newProfile));
                    localStorage.setItem('user', 'loggedin');
                    return newProfile;
                  });
              }
            });
        }
      })
      .catch(err => {
        console.error("❌ Supabase sync error:", err);
        // Fail-safe local backup profile
        const localProfile = { id: uid, full_name: name, email: email, phone_number: "1234567890", loyalty_tier: "Bronze", loyalty_points: 100, two_factor_enabled: false };
        localStorage.setItem('userProfile', JSON.stringify(localProfile));
        localStorage.setItem('user', 'loggedin');
        return localProfile;
      });
  } else {
    // Supabase not loaded, keep local profile
    const localProfile = { id: uid, full_name: name, email: email, phone_number: "1234567890" };
    localStorage.setItem('userProfile', JSON.stringify(localProfile));
    localStorage.setItem('user', 'loggedin');
    return Promise.resolve(localProfile);
  }
}

// Main auth observer / startup checker
document.addEventListener("DOMContentLoaded", () => {
  if (hasRealFirebaseConfig) {
    firebase.auth().onAuthStateChanged((user) => {
      if (user) {
        console.log("👤 User logged in (Firebase):", user.email);
        updateHeaderUI(user);
      } else {
        console.log("👤 No user logged in (Firebase)");
        updateHeaderUI(null);
      }
    });
  } else {
    // Mock Auth observer
    const mockUser = getMockUser();
    if (mockUser) {
      console.log("👤 User logged in (Mock):", mockUser.email);
      updateHeaderUI(mockUser);
    } else {
      console.log("👤 No user logged in (Mock)");
      updateHeaderUI(null);
    }
  }
});

// Update the header UI element (Account Icon -> personalized avatar badge + dropdown)
function updateHeaderUI(user) {
  const accountLinks = findMyAccountLinks();
  const customerId = user ? resolveCustomerId(user) : "";
  
  if (user) {
    const displayName = user.displayName || user.email.split('@')[0];
    
    document.cookie = "CustomerName=" + encodeURIComponent(displayName) + "; path=/";
    document.cookie = "CustomerNumber=" + encodeURIComponent(customerId) + "; path=/";
    localStorage.setItem("user", "loggedin");
  }
  
  accountLinks.forEach(link => {
    if (user) {
      const displayName = user.displayName || user.email.split('@')[0];
      const initials = displayName.substring(0, 2).toUpperCase();

      link.href = "signin.html";
      link.classList.add("logged-in");

      // Replace inner content with dynamic initials avatar and dynamic dropdown
      link.innerHTML = `
        <span class="user-avatar-badge">${escapeAuthHtml(initials)}</span>
        <div class="header-account-dropdown">
          <div class="header-account-dropdown-greeting">
            <span class="user-welcome">Welcome back,</span>
            <span class="user-name">${escapeAuthHtml(displayName)}</span>
            ${customerId ? `<span class="user-customer-id">Customer ID: ${escapeAuthHtml(customerId)}</span>` : ''}
          </div>
          <div class="header-account-dropdown-links">
            <a href="wishlist.html"><i class="zmdi zmdi-favorite-outline"></i> My Wishlist</a>
            <a href="shoping-cart.html"><i class="zmdi zmdi-shopping-cart"></i> My Cart</a>
            <a href="#" class="js-logout-trigger logout-btn-dropdown"><i class="zmdi zmdi-power"></i> Log Out</a>
          </div>
        </div>
      `;
    } else {
      link.href = "signin.html";
      link.classList.remove("logged-in");
      link.innerHTML = `<i class="zmdi zmdi-account js-auth-icon" style="font-size: 26px;"></i>`;
    }
  });

  // Specifically sync the Account Center text fields on the signin.html page if we are on it
  if (window.location.pathname.indexOf('/signin.html') !== -1) {
    const accountNameEl = document.querySelector('.AccountName');
    const accountNumberEl = document.querySelector('.AccountNumber');
    const logoutAvatarEl = document.querySelector('.js-logout-avatar');
    
    const loginMain = document.getElementsByClassName("Loginmain")[0];
    const logoutMain = document.getElementsByClassName("Logoutmain")[0];
    
    if (user) {
      const displayName = user.displayName || user.email.split('@')[0];
      
      if (accountNameEl) accountNameEl.textContent = displayName;
      if (accountNumberEl) accountNumberEl.textContent = customerId || "Pending";
      if (logoutAvatarEl) logoutAvatarEl.textContent = displayName.substring(0, 2).toUpperCase();
      
      if (loginMain) loginMain.style.display = "none";
      if (logoutMain) logoutMain.style.display = "block";
    } else {
      if (accountNameEl) accountNameEl.textContent = "Guest";
      if (accountNumberEl) accountNumberEl.textContent = "Not Logged In";
      if (logoutAvatarEl) logoutAvatarEl.textContent = "U";
      
      if (loginMain) loginMain.style.display = "block";
      if (logoutMain) logoutMain.style.display = "none";
    }
  }

  if (typeof loginfun === "function") {
    loginfun();
  }
}

function findMyAccountLinks() {
  const header = document.querySelector("header");
  if (!header) return [];
  
  // Find the new account icon container link globally
  const matches = header.querySelectorAll(".js-auth-link-container");
  if (matches.length > 0) {
    return Array.from(matches);
  }
  
  // Fallback to older text or class matches
  const fallbackLinks = header.querySelectorAll(".js-auth-link, a");
  const result = [];
  fallbackLinks.forEach(link => {
    const text = link.textContent.trim().toLowerCase();
    if (
      text === "sign in" ||
      text === "my account" ||
      text === "login" ||
      link.classList.contains("js-auth-link") ||
      link.classList.contains("js-auth-link-container")
    ) {
      result.push(link);
    }
  });
  return result;
}

// Global click event delegator for logout triggers
document.addEventListener("click", function(e) {
  if (e.target && e.target.classList.contains("js-logout-trigger")) {
    logoutUser(e);
  }
});

// Mobile account dropdown toggle (stops navigation on logged-in click to show menu)
$(document).on('click', '.js-auth-link-container', function(e) {
  if ($(window).width() < 992 && $(this).hasClass('logged-in')) {
    e.preventDefault();
    e.stopPropagation();
    $(this).find('.header-account-dropdown').toggleClass('show-mobile');
  }
});

// Close mobile dropdown when clicking outside
$(document).on('click', function(e) {
  if (!$(e.target).closest('.js-auth-link-container').length) {
    $('.header-account-dropdown').removeClass('show-mobile');
  }
});


// Global Logout action
function logoutUser(e) {
  if (e) e.preventDefault();
  if (typeof window.trackACDLUserLogout === 'function') window.trackACDLUserLogout();
  // Clearing the cart/wishlist on logout is not a shopper removal
  window.gsSuppressCommerceEvents = true;
  
  document.cookie = "CustomerName=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
  document.cookie = "CustomerNumber=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
  localStorage.setItem("user", "loggedout");
  localStorage.removeItem('userProfile');
  localStorage.setItem('cartItems', '[]');
  localStorage.setItem('wishlist', '[]');
  
  if (hasRealFirebaseConfig) {
    firebase.auth().signOut()
      .then(() => {
        localStorage.removeItem('ganeshStore_user');
        window.location.reload();
      })
      .catch(err => console.error("Error signing out:", err));
  } else {
    localStorage.removeItem('ganeshStore_user_mock');
    window.location.reload();
  }
}

function getCustomerAccountApi() {
  const auth = window.BackendService && window.BackendService.auth;
  if (!auth || typeof auth.findAccount !== "function" || typeof auth.createCustomerAccount !== "function") {
    throw new Error("Account service is unavailable. Please refresh and try again.");
  }
  return auth;
}

function escapeAuthHtml(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function normalizeCustomerIdValue(value) {
  const match = String(value || "").trim().toUpperCase().replace(/\s+/g, "").match(/^GS-?(\d{5})$/);
  return match ? `GS-${match[1]}` : "";
}

function isEmailValue(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || "").trim());
}

function getRegisteredUsers() {
  try {
    const users = JSON.parse(localStorage.getItem('ganeshStore_registered_users') || '[]');
    return Array.isArray(users) ? users : [];
  } catch (e) {
    return [];
  }
}

function resolveCustomerId(user) {
  const directId = normalizeCustomerIdValue(user && (user.customerId || user.customer_id));
  if (directId) return directId;
  const email = String((user && user.email) || "").trim().toLowerCase();
  const account = getRegisteredUsers().find(u => String(u.email || "").toLowerCase() === email);
  return normalizeCustomerIdValue(account && account.customerId);
}

function getMockUser() {
  const user = localStorage.getItem('ganeshStore_user_mock');
  return user ? JSON.parse(user) : null;
}

function buildSessionUser(account) {
  return {
    uid: account.id,
    customerId: account.customerId,
    email: account.email,
    displayName: account.name || account.full_name || account.email.split('@')[0],
    photoURL: null
  };
}

// Sends login / sign-up events to the Adobe Client Data Layer (datalayer.js whitelists the fields)
function trackAuthEvent(kind, account, method) {
  const fn = kind === 'signup' ? window.trackACDLUserSignUp : window.trackACDLUserLogin;
  if (typeof fn === 'function' && account) fn(account, method || account.authProvider || 'password');
}

function completeCustomerSession(account, message, delay) {
  const sessionUser = buildSessionUser(account);
  localStorage.setItem('ganeshStore_user_mock', JSON.stringify(sessionUser));
  triggerDisplayMessage('success', message);
  return syncUserProfileWithSupabase(account.id, sessionUser.displayName, account.email, account.customerId).then(() => {
    setTimeout(() => { window.location.reload(); }, delay || 1200);
  });
}

function getCustomerIdentifierInput() {
  return document.getElementById('c-login-email') || document.getElementById('login-email');
}

// Helper to display warning/success alerts dynamically on both interfaces
function triggerDisplayMessage(type, message) {
  if (typeof showContactMessage === "function") {
    showContactMessage(type, message);
  } else if (typeof showMessage === "function") {
    showMessage(type, message);
  } else {
    alert(message);
  }
}

// ====================================================================
// CONSOLIDATED AUTH ACTION HANDLERS (SUPPORTS BOTH REAL & MOCK MODES)
// ====================================================================

window.handleGoogleSignIn = function() {
  if (hasRealFirebaseConfig) {
    const provider = new firebase.auth.GoogleAuthProvider();
    firebase.auth().signInWithPopup(provider)
      .then((result) => {
        const user = result.user;
        const name = user.displayName || user.email.split('@')[0];
        const account = getCustomerAccountApi().getOrCreateCustomerAccount({ id: user.uid, name, email: user.email, authProvider: 'google' });
        
        trackAuthEvent('login', account, 'google');
        triggerDisplayMessage('success', `Google Sign-In successful! Customer ID: ${account.customerId}`);
        
        syncUserProfileWithSupabase(user.uid, name, user.email, account.customerId).then(() => {
          setTimeout(() => { window.location.reload(); }, 1200);
        });
      })
      .catch((error) => {
        triggerDisplayMessage('error', error.message);
      });
  } else {
    try {
      // Mock Google Sign In with dynamic user generation
      const randomSuffix = Math.floor(100 + Math.random() * 900);
      const name = `Google User ${randomSuffix}`;
      const email = `google.user.${randomSuffix}@gmail.com`;
      const account = getCustomerAccountApi().getOrCreateCustomerAccount({ name, email, authProvider: 'google' });
      trackAuthEvent('login', account, 'google');
      completeCustomerSession(account, `Google Sign-In simulated! Customer ID: ${account.customerId}`);
    } catch (error) {
      triggerDisplayMessage('error', error.message);
    }
  }
};

window.handleEmailLogin = function(event) {
  if (event) event.preventDefault();
  
  const identifierInput = getCustomerIdentifierInput();
  const passInput = document.getElementById('c-login-password') || document.getElementById('login-password');
  
  if (!identifierInput || !passInput) return;
  
  const identifier = identifierInput.value.trim();
  const customerId = normalizeCustomerIdValue(identifier);
  const email = customerId ? "" : identifier.toLowerCase();
  const pass = passInput.value;

  if (!customerId && !isEmailValue(email)) {
    triggerDisplayMessage('error', 'Enter your email address or customer ID (for example, GS-10001).');
    return;
  }

  if (!pass) {
    triggerDisplayMessage('error', 'Password is required.');
    return;
  }

  if (hasRealFirebaseConfig) {
    let account = null;
    try {
      account = getCustomerAccountApi().findAccount(identifier);
    } catch (error) {
      triggerDisplayMessage('error', error.message);
      return;
    }
    if (customerId && !account) {
      triggerDisplayMessage('error', 'No account found with this customer ID.');
      return;
    }

    firebase.auth().signInWithEmailAndPassword(account ? account.email : email, pass)
      .then((userCredential) => {
        const user = userCredential.user;
        const name = user.displayName || user.email.split('@')[0];
        const linkedAccount = account || getCustomerAccountApi().getOrCreateCustomerAccount({ id: user.uid, name, email: user.email, authProvider: 'password' });
        
        trackAuthEvent('login', linkedAccount, 'password');
        triggerDisplayMessage('success', `Login successful! Customer ID: ${linkedAccount.customerId}`);
        
        syncUserProfileWithSupabase(user.uid, name, user.email, linkedAccount.customerId).then(() => {
          setTimeout(() => { window.location.reload(); }, 1200);
        });
      })
      .catch((error) => {
        triggerDisplayMessage('error', error.message);
      });
  } else {
    if (pass.length < 6) {
      triggerDisplayMessage('error', 'Password must be at least 6 characters long.');
      return;
    }
    
    const checkUserAndLogin = (existingUser) => {
      if (!existingUser) {
        triggerDisplayMessage('error', customerId
          ? 'No account found with this customer ID.'
          : 'No account found with this email. Please create an account first.');
        return;
      }

      if (!existingUser.password && existingUser.authProvider === 'google') {
        triggerDisplayMessage('error', 'This account uses Google sign-in. Please continue with Google.');
        return;
      }
      
      if (existingUser.password && existingUser.password !== pass) {
        triggerDisplayMessage('error', 'Incorrect password. Please try again.');
        return;
      }

      if (!existingUser.password) {
        const users = getRegisteredUsers();
        const index = users.findIndex(u => u.customerId === existingUser.customerId);
        if (index > -1) {
          users[index].password = pass;
          localStorage.setItem('ganeshStore_registered_users', JSON.stringify(users));
        }
      }
      
      // Google Authenticator 2FA Check
      if (existingUser.two_factor_enabled && existingUser.two_factor_secret) {
        window.pendingLoginUserId = existingUser.id;
        $('#twofa-login-email-display').text(`${existingUser.email} (${existingUser.customerId})`);
        $('#twoFactorModal').css('display', 'flex');
        $('#twofa-login-code-input').val('').focus();
        return;
      }

      trackAuthEvent('login', existingUser, 'password');
      completeCustomerSession(existingUser, `Welcome back! Customer ID: ${existingUser.customerId}`);
    };

    let localUser = null;
    try {
      localUser = getCustomerAccountApi().findAccount(identifier);
    } catch (error) {
      triggerDisplayMessage('error', error.message);
      return;
    }
    
    if (localUser) {
      checkUserAndLogin(localUser);
    } else if (!customerId && window.supabaseClient) {
      window.supabaseClient
        .from('profiles')
        .select('*')
        .eq('email', email)
        .then(response => {
          const profile = response.data && response.data[0];
          if (profile) {
            const account = getCustomerAccountApi().getOrCreateCustomerAccount({
              id: profile.id,
              name: profile.full_name,
              email,
              phone: profile.phone_number,
              password: pass
            });
            checkUserAndLogin(account);
          } else {
            checkUserAndLogin(null);
          }
        })
        .catch(err => {
          console.error("? Supabase login check failed:", err);
          checkUserAndLogin(null);
        });
    } else {
      checkUserAndLogin(null);
    }
  }
};

window.handleEmailSignUp = function(event) {
  if (event) event.preventDefault();
  
  const nameInput = document.getElementById('c-signup-name') || document.getElementById('signup-name');
  const emailInput = document.getElementById('c-signup-email') || document.getElementById('signup-email');
  const passInput = document.getElementById('c-signup-password') || document.getElementById('signup-password');
  
  if (!nameInput || !emailInput || !passInput) return;
  
  const name = nameInput.value.trim();
  const email = emailInput.value.trim().toLowerCase();
  const pass = passInput.value;

  if (!isEmailValue(email)) {
    triggerDisplayMessage('error', 'Enter a valid email address.');
    return;
  }

  if (pass.length < 6) {
    triggerDisplayMessage('error', 'Password must be at least 6 characters long.');
    return;
  }

  if (hasRealFirebaseConfig) {
    try {
      if (getCustomerAccountApi().findAccount(email)) {
        triggerDisplayMessage('error', 'An account with this email already exists. Please sign in instead.');
        return;
      }
    } catch (error) {
      triggerDisplayMessage('error', error.message);
      return;
    }

    firebase.auth().createUserWithEmailAndPassword(email, pass)
      .then((userCredential) => {
        const user = userCredential.user;
        const account = getCustomerAccountApi().createCustomerAccount({ id: user.uid, name, email: user.email, authProvider: 'password' });
        return user.updateProfile({ displayName: name }).then(() => {
          user.sendEmailVerification().catch(e => console.error(e));
          
          trackAuthEvent('signup', account, 'password');
          triggerDisplayMessage('success', `Account created! Your customer ID is ${account.customerId}.`);
          
          syncUserProfileWithSupabase(user.uid, name, user.email, account.customerId).then(() => {
            setTimeout(() => { window.location.reload(); }, 2600);
          });
        });
      })
      .catch((error) => {
        triggerDisplayMessage('error', error.message);
      });
  } else {
    try {
      const account = getCustomerAccountApi().createCustomerAccount({ name, email, password: pass, authProvider: 'password' });
      trackAuthEvent('signup', account, 'password');
      completeCustomerSession(account, `Account created! Your customer ID is ${account.customerId}.`, 2600);
    } catch (error) {
      triggerDisplayMessage('error', error.message);
    }
  }
};

window.handleForgotPassword = function(event) {
  if (event) event.preventDefault();
  
  const identifierInput = getCustomerIdentifierInput();
  if (!identifierInput || !identifierInput.value.trim()) {
    triggerDisplayMessage('error', 'Enter your email address or customer ID first.');
    return;
  }
  
  const identifier = identifierInput.value.trim();
  const customerId = normalizeCustomerIdValue(identifier);
  let email = identifier.toLowerCase();
  if (customerId) {
    let account = null;
    try {
      account = getCustomerAccountApi().findAccount(customerId);
    } catch (error) {
      triggerDisplayMessage('error', error.message);
      return;
    }
    if (!account) {
      triggerDisplayMessage('error', 'No account found with this customer ID.');
      return;
    }
    email = account.email;
  } else if (!isEmailValue(email)) {
    triggerDisplayMessage('error', 'Enter a valid email address or customer ID.');
    return;
  }

  if (hasRealFirebaseConfig) {
    firebase.auth().sendPasswordResetEmail(email)
      .then(() => {
        triggerDisplayMessage('success', 'Password reset email sent! Check your inbox.');
      })
      .catch((error) => {
        triggerDisplayMessage('error', error.message);
      });
  } else {
    triggerDisplayMessage('success', 'Simulation: A password reset email has been sent to ' + email);
  }
};
