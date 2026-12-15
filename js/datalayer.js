/**
 * ==================================================================
 * [ Ganesh Store - Adobe Client Data Layer Integration ]
 * ==================================================================
 * An enterprise-grade, event-driven tracking implementation fully
 * compliant with the Adobe Client Data Layer (ACDL) standard.
 * Automatically tracks page loads, handles advanced e-commerce context
 * scraping (products, cart state), and binds to user clicks.
 */

(function () {
  'use strict';

  // 1. Initialize Adobe Client Data Layer queue
  window.adobeDataLayer = window.adobeDataLayer || [];

  function readJson(key) {
    try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; }
  }

  function tierFromPoints(points) {
    if (points >= 2000) return 'Platinum';
    if (points >= 1000) return 'Gold';
    if (points >= 500) return 'Silver';
    return 'Bronze';
  }

  // Builds the ACDL user block from the session profile plus the stored account record.
  // Only whitelisted fields are copied, so passwords and 2FA secrets never reach analytics.
  function buildUserInfo(profile) {
    profile = profile || {};
    var session = readJson('ganeshStore_user_mock') || {};
    var accounts = readJson('ganeshStore_registered_users');
    if (!Array.isArray(accounts)) accounts = [];

    var email = String(profile.email || session.email || '').toLowerCase();
    var customerId = profile.customerId || profile.customer_id || session.customerId || '';
    var account = null;
    for (var i = 0; i < accounts.length && !account; i++) {
      var a = accounts[i] || {};
      if ((customerId && a.customerId === customerId) ||
          (profile.id && a.id === profile.id) ||
          (email && String(a.email || '').toLowerCase() === email)) {
        account = a;
      }
    }
    account = account || {};

    var loggedIn = localStorage.getItem('user') === 'loggedin' || !!(profile.id || session.email);
    customerId = customerId || account.customerId || '';
    var points = Number(account.loyaltyPoints || profile.loyaltyPoints || profile.loyalty_points || 0);

    var info = {
      loggedIn: loggedIn,
      userType: loggedIn ? 'authenticated' : 'guest'
    };
    if (!loggedIn) return info;

    info.userId = customerId || account.id || profile.id || '';
    info.customerId = customerId;
    info.accountId = account.id || profile.id || session.uid || '';
    info.email = email || String(account.email || '').toLowerCase();
    info.name = profile.name || profile.full_name || account.name || account.full_name || session.displayName || '';
    info.loyaltyTier = account.loyaltyTier || profile.loyaltyTier || profile.loyalty_tier || tierFromPoints(points);
    info.loyaltyPoints = points;
    info.accountCreated = account.created_at || profile.created_at || '';
    info.authProvider = account.authProvider || 'password';
    return info;
  }

  function toNumber(value) {
    return typeof value === 'number' ? value : (parseFloat(String(value || '0').replace(/[^\d.]/g, '')) || 0);
  }

  // Cart lines added from Quick View or the wishlist carry only a name, so look the SKU up in the catalog
  function resolveSku(item) {
    var direct = item.sku || item.SKU || item.id || item.productId || '';
    if (/^GS\d/i.test(direct)) return String(direct).toUpperCase();
    var catalog = window.GANESH_STORE_CATALOG || [];
    var name = String(item.name || '').trim().toLowerCase();
    for (var i = 0; i < catalog.length; i++) {
      if (catalog[i].name.toLowerCase() === name) return catalog[i].sku || '';
    }
    return '';
  }

  function cleanCartItem(item, quantity) {
    var sku = resolveSku(item);
    var unit = item.priceValue !== undefined ? toNumber(item.priceValue) : toNumber(item.price);
    var qty = quantity !== undefined ? quantity : (parseInt(item.quantity, 10) || 1);
    return {
      id: sku,
      productId: sku,
      sku: sku,
      name: item.name || '',
      price: typeof item.price === 'number' ? '$' + item.price.toFixed(2) : (item.price || ''),
      priceValue: unit,
      quantity: qty,
      itemTotal: Math.round(unit * qty * 100) / 100,
      size: item.size || '',
      color: item.color || '',
      brand: 'GaneshStore',
      image: item.image || ''
    };
  }

  // A cart keeps one ID from its first item until it is emptied
  function getCartId(hasItems) {
    var key = 'gs-cart-id';
    try {
      var id = localStorage.getItem(key);
      if (!hasItems) {
        if (id) localStorage.removeItem(key);
        return '';
      }
      if (!id) {
        id = 'cart_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
        localStorage.setItem(key, id);
      }
      return id;
    } catch (e) {
      return '';
    }
  }

  function buildCartInfo(cartItems) {
    var items = (Array.isArray(cartItems) ? cartItems : []).map(function (item) { return cleanCartItem(item); });
    var subtotal = Math.round(items.reduce(function (t, i) { return t + i.itemTotal; }, 0) * 100) / 100;
    return {
      cartId: getCartId(items.length > 0),
      items: items,
      totalUniqueItems: items.length,
      totalItemsCount: items.reduce(function (t, i) { return t + i.quantity; }, 0),
      subtotal: subtotal,
      totalAmount: '$' + subtotal.toFixed(2),
      currency: 'USD',
      isFreeShipping: subtotal >= 100
    };
  }

  // Console output only on local builds or with ?gsDebug=1 / localStorage gsDebug=1
  var DEBUG = (function () {
    try {
      var host = window.location.hostname;
      return window.location.protocol === 'file:' || host === 'localhost' || host === '127.0.0.1' ||
        /[?&]gsDebug=1/.test(window.location.search) || localStorage.getItem('gsDebug') === '1';
    } catch (e) {
      return false;
    }
  })();

  function debugLog() {
    if (DEBUG && window.console) console.log.apply(console, arguments);
  }

  // 2. Helper to detect page types based on path and title
  function getPageType() {
    var path = window.location.pathname.toLowerCase();
    var file = path.split('/').pop() || 'index.html';
    var title = document.title.toLowerCase();

    // Exact file names first; the title is only a fallback
    var byFile = {
      'index.html': 'home', 'home-02.html': 'home', 'home-03.html': 'home',
      'product.html': 'shop',
      'product-detail.html': 'product-detail',
      'shoping-cart.html': 'cart',
      'checkout.html': 'checkout',
      'order-confirmation.html': 'order-confirmation',
      'wishlist.html': 'wishlist',
      'signin.html': 'signin',
      'order-history.html': 'account',
      'contact.html': 'contact',
      'about.html': 'about'
    };
    if (byFile[file]) return byFile[file];
    if (/^p-/.test(file)) return 'product-detail';
    if (/^blog/.test(file)) return 'blog';
    if (/^(privacy|terms|returns|shipping|faq)/.test(file)) return 'policy';
    if (file === '404.html') return 'error';
    if (title.indexOf('blog') !== -1) return 'blog';
    return 'general';
  }

  // 3. Helper to format a clean, standardized Page Name
  function getPageName(type) {
    var name = 'ganesh-store:' + type;
    if (type === 'product-detail') {
      var pName = document.querySelector('.js-name-detail')?.innerText?.trim();
      if (pName) {
        name += ':' + pName.toLowerCase().replace(/\s+/g, '-');
      }
    }
    return name;
  }

  // 4. Main initialization function triggered on DOMContentLoaded
  function initDataLayer() {
    var pageType = getPageType();
    var pageName = getPageName(pageType);

    // 4a. Prepare Enterprise Page Details
    var pageInfo = {
      pageName: pageName,
      pageType: pageType,
      pageTitle: document.title,
      pageURL: window.location.href,
      pagePath: window.location.pathname,
      domain: window.location.hostname,
      protocol: window.location.protocol,
      referrer: document.referrer,
      language: document.documentElement.lang || navigator.language || 'en-US',
      currency: 'USD',
      siteSection: pageType,
      siteSubSection: document.title.split('-')[0]?.trim() || pageType,
      environment: (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? 'development' : 'production',
      timestamp: Date.now()
    };

    // 4b. Prepare Visitor & Device Details
    var visitorInfo = {
      userAgent: navigator.userAgent,
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
      screenResolution: window.screen.width + 'x' + window.screen.height,
      deviceType: window.innerWidth < 768 ? 'mobile' : window.innerWidth < 1024 ? 'tablet' : 'desktop'
    };

    // 4c. Prepare User Context
    var rawWishlist = localStorage.getItem('wishlist');
    var wishlistItems = [];
    try { wishlistItems = JSON.parse(rawWishlist) || []; } catch(e) {}

    var userInfo = buildUserInfo(readJson('userProfile'));
    userInfo.wishlistItemsCount = wishlistItems.length;

    // 4d. Prepare E-commerce Context
    var ecommerceInfo = {};

    // Product Details Scraping (Product Detail Pages)
    if (pageType === 'product-detail') {
      var urlParams = new URLSearchParams(window.location.search);
      var urlSku = urlParams.get('SKUID') || urlParams.get('skuID') || urlParams.get('skuid') || urlParams.get('SKU') || urlParams.get('sku');

      var pName = document.querySelector('.js-name-detail')?.innerText?.trim() || '';
      var pPriceText = document.querySelector('.mtext-106')?.innerText?.trim() || '';
      var priceNum = parseFloat(pPriceText.replace(/[^\d.]/g, '')) || 0;
      var pId = document.querySelector('.js-addcart-detail')?.getAttribute('data-product-id') || '';
      
      var sku = urlSku || '';
      var categories = ['Fashion'];
      
      document.querySelectorAll('span').forEach(function (el) {
        var text = el.innerText || '';
        if (text.indexOf('Categories:') !== -1) {
          categories = text.replace('Categories:', '').split(',').map(function (c) {
            return c.trim();
          });
        }
      });

      // User standard: All SKUs must start with 'GS' and be derived from product ID
      var finalSku = '';
      if (urlSku && /^GS/i.test(urlSku)) {
        finalSku = urlSku.toUpperCase();
      } else if (pId && /^GS/i.test(pId)) {
        finalSku = pId.toUpperCase();
      } else if (pId) {
        finalSku = 'GS' + pId.replace(/^GS-?/i, '').replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
      } else {
        finalSku = pName ? ('GS-' + pName.replace(/[^a-zA-Z0-9]/g, '').slice(0, 6).toUpperCase()) : 'GS001';
      }
      pId = finalSku;

      if (!urlSku) {
        urlParams.set('SKUID', finalSku);
        var newUrl = window.location.pathname + '?' + urlParams.toString() + window.location.hash;
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', newUrl);
        }
        pageInfo.pageURL = window.location.href;
      }

      // Only report options the shopper actually picked
      var optionValue = function (label) {
        var sel = null;
        document.querySelectorAll('.sec-product-detail select.js-select2').forEach(function (s) {
          var row = s.closest('.flex-w, .premium-option-row');
          if (!sel && row && row.textContent.toLowerCase().indexOf(label) !== -1) sel = s;
        });
        var v = sel ? sel.value : '';
        return v && v !== 'Choose an option' ? v.replace(/^size\s*/i, '') : '';
      };

      var wasText = document.querySelector('.sec-product-detail .gs-was-price')?.innerText?.trim() || '';
      var originalPrice = parseFloat(wasText.replace(/[^\d.]/g, '')) || 0;

      var reviews = readJson('reviews_' + pName.replace(/\s+/g, '_'));
      var reviewList = Array.isArray(reviews) ? reviews : [];
      var ratingSum = reviewList.reduce(function (t, r) { return t + (Number(r.rating) || 0); }, 0);

      ecommerceInfo.productInfo = {
        id: pId,
        productId: pId,
        sku: finalSku,
        SKUID: finalSku,
        skuID: finalSku,
        name: pName,
        price: pPriceText,
        priceValue: priceNum,
        originalPrice: originalPrice || priceNum,
        onSale: originalPrice > priceNum,
        discountPercent: originalPrice > priceNum ? Math.round((1 - priceNum / originalPrice) * 100) : 0,
        currency: 'USD',
        brand: 'GaneshStore',
        stockStatus: 'in_stock',
        rating: reviewList.length ? Math.round(ratingSum / reviewList.length * 10) / 10 : null,
        reviewsCount: reviewList.length,
        categories: categories,
        primaryCategory: categories[categories.length - 1] || 'Fashion',
        productType: categories.length > 1 ? categories[0] : '',
        selectedSize: optionValue('size'),
        selectedColor: optionValue('color'),
        imageUrl: document.querySelector('.item-slick3 img, .wrap-pic-w img')?.getAttribute('src') || ''
      };
    }

    // Cart Status Scraping (All Pages LocalStorage check)
    var cartItems = readJson('cartItems');
    if (Array.isArray(cartItems) && cartItems.length > 0) {
      ecommerceInfo.cartInfo = buildCartInfo(cartItems);

      // Push initial State update to ACDL
      window.adobeDataLayer.push({
        cart: ecommerceInfo.cartInfo
      });
    }

    // 5. Push pageLoaded Event to Adobe Client Data Layer
    var pageLoadPayload = {
      event: 'pageLoaded',
      page: pageInfo,
      user: userInfo,
      visitor: visitorInfo,
      timestamp: Date.now()
    };
    if (Object.keys(ecommerceInfo).length > 0) {
      pageLoadPayload.ecommerce = ecommerceInfo;
    }

    window.adobeDataLayer.push(pageLoadPayload);

    if (ecommerceInfo.productInfo) {
      window.trackACDLProductView(Object.assign({ source: 'pdp' }, ecommerceInfo.productInfo));
    }

    // 6. Print developer console logs
    debugLog(
      '%c📊 Adobe Client Data Layer - Event "pageLoaded" Pushed',
      'background: #107c41; color: white; padding: 4px 8px; border-radius: 4px; font-weight: bold; font-family: sans-serif;',
      pageLoadPayload
    );
  }

  // 7. Click Tracking Logic using Event Delegation
  function initClickTracking() {
    document.addEventListener('click', function (event) {
      var element = event.target;

      // Navigate up to find the closest interactive element (a or button)
      while (element && element !== document.body) {
        var tagName = element.tagName;
        var role = element.getAttribute('role');
        var isClickable = tagName === 'A' || tagName === 'BUTTON' || role === 'button' || 
                           element.classList.contains('btn') || 
                           element.classList.contains('btn-num-product-down') || 
                           element.classList.contains('btn-num-product-up') ||
                           element.classList.contains('remove-product-btn');

        if (isClickable) {
          handleElementClick(element);
          break;
        }
        element = element.parentElement;
      }
    });
  }

  // Order-placement buttons: nothing is sent on purchase, so these clicks are not tracked.
  var PURCHASE_TRIGGER_SELECTOR = '.js-btn-place-order, .js-btn-demo-order, #btnDemoInstantCheckout, ' +
    '.js-btn-express-apple, .js-btn-express-gpay, .js-verify-upi-payment, .js-paypal-checkout-btn';

  function handleElementClick(element) {
    if (element.matches && element.matches(PURCHASE_TRIGGER_SELECTOR)) return;

    var text = element.innerText?.trim() || element.value?.trim() || '';
    
    // Fallback to title, alt or class if text is empty (e.g. image link, close icon)
    if (!text) {
      var img = element.querySelector('img');
      if (img) {
        text = img.getAttribute('alt') || img.getAttribute('title') || 'Image Link';
      } else {
        text = element.getAttribute('title') || element.getAttribute('aria-label') || 'Icon / Graphic Button';
      }
    }

    var id = element.id || '';
    var classes = element.className || '';
    var href = element.getAttribute('href') || '';
    var type = element.tagName;
    var action = 'Link/Button Click';

    // Contextual Action Mapping for E-Commerce Actions
    if (element.classList.contains('js-addcart-detail') || text.toLowerCase().indexOf('add to cart') !== -1) {
      action = 'Add to Cart';
    } else if (element.classList.contains('js-addwish-detail') || element.classList.contains('js-addwish-b2')) {
      action = 'Add to Wishlist';
    } else if (element.classList.contains('js-show-modal1') || text.toLowerCase().indexOf('quick view') !== -1) {
      action = 'Quick View';
    } else if (element.classList.contains('btn-num-product-down')) {
      action = 'Decrease Quantity';
    } else if (element.classList.contains('btn-num-product-up')) {
      action = 'Increase Quantity';
    } else if (element.classList.contains('remove-product-btn') || text.toLowerCase().indexOf('remove') !== -1) {
      action = 'Remove Cart Item';
    } else if (text.toLowerCase().indexOf('proceed to checkout') !== -1 || element.classList.contains('bor14')) {
      action = 'Proceed to Checkout';
    } else if (element.classList.contains('logo') || element.closest('.logo')) {
      action = 'Logo Click';
    } else if (element.closest('.main-menu') || element.closest('.main-menu-m')) {
      action = 'Navigation Menu Header';
    } else if (element.closest('footer')) {
      action = 'Footer Navigation';
    }

    var clickPayload = {
      event: 'linkClicked',
      clickInfo: {
        text: text,
        id: id,
        classes: classes,
        href: href,
        type: type,
        action: action,
        timestamp: Date.now()
      }
    };

    // State Update and Event Push
    window.adobeDataLayer.push(clickPayload);
    trackDerivedClickEvents(element, action);

    // Print developer console logs
    debugLog(
      '%c🖱️ Adobe Client Data Layer - Event "linkClicked" Pushed',
      'background: #0078d4; color: white; padding: 4px 8px; border-radius: 4px; font-weight: bold; font-family: sans-serif;',
      clickPayload
    );
  }

  // ==================================================================
  // ACDL PUBLIC EVENT HELPERS FOR LAUNCH RULE ENGINE
  // ==================================================================
  
  // Helper to push Add to Cart event to ACDL
  window.trackACDLAddToCart = function (productInfo, cartInfo) {
    window.adobeDataLayer = window.adobeDataLayer || [];
    var payload = { event: 'addToCart', cartItem: productInfo, timestamp: Date.now() };
    if (cartInfo) payload.cart = cartInfo;
    window.adobeDataLayer.push(payload);
    debugLog(
      '%c🛒 ACDL - Event "addToCart" Pushed',
      'background: #e65100; color: white; padding: 4px 8px; border-radius: 4px; font-weight: bold;',
      productInfo
    );
  };

  // Helper to push Remove from Cart event to ACDL
  window.trackACDLRemoveFromCart = function (productInfo, cartInfo) {
    window.adobeDataLayer = window.adobeDataLayer || [];
    var payload = { event: 'removeFromCart', cartItem: productInfo, timestamp: Date.now() };
    if (cartInfo) payload.cart = cartInfo;
    window.adobeDataLayer.push(payload);
    debugLog(
      '%c🗑️ ACDL - Event "removeFromCart" Pushed',
      'background: #c62828; color: white; padding: 4px 8px; border-radius: 4px; font-weight: bold;',
      productInfo
    );
  };

  // ------------------------------------------------------------------
  // PURCHASE TRACKING DISABLED
  // Nothing is sent on purchase: no ACDL "purchaseCompleted" push and no
  // Alloy Web SDK sendEvent. The original implementation is kept below,
  // commented out, for reference.
  // ------------------------------------------------------------------
  /*
  // Helper to push Purchase Completed event to ACDL & Adobe Experience Platform (Alloy) Web SDK
  var _lastPurchaseTrackedId = null;
  var _lastPurchaseTrackedTime = 0;

  window.trackACDLPurchase = function (transactionInfo, customMboxScope) {
    if (!transactionInfo) return;

    // Deduplication check: prevent duplicate purchase tracking within 2.5 seconds for the same order
    var currentOrderId = transactionInfo.order_id || transactionInfo.purchaseID || '';
    var now = Date.now();
    if (currentOrderId && currentOrderId === _lastPurchaseTrackedId && (now - _lastPurchaseTrackedTime < 2500)) {
      return;
    }
    _lastPurchaseTrackedId = currentOrderId;
    _lastPurchaseTrackedTime = now;

    window.adobeDataLayer = window.adobeDataLayer || [];

    // Format productListItems conforming to XDM commerce schema
    var rawItems = transactionInfo.items || [];
    var productListItems = rawItems.map(function (item) {
      var priceNum = typeof item.price === 'number'
        ? item.price
        : (item.priceValue !== undefined 
            ? parseFloat(item.priceValue) || 0 
            : parseFloat((item.price || '0').toString().replace(/[^\d.]/g, '')) || 0);
      var qty = parseInt(item.quantity || 1, 10);
      var itemTotal = typeof item.priceTotal === 'number'
        ? item.priceTotal
        : parseFloat((priceNum * qty).toFixed(2));
      // User requirement: All SKUs must start with 'GS' and be taken from ID
      var skuVal = '';
      if (item.id && /^GS/i.test(item.id)) {
        skuVal = item.id.toUpperCase();
      } else if (item.productId && /^GS/i.test(item.productId)) {
        skuVal = item.productId.toUpperCase();
      } else if (item.SKU && /^GS/i.test(item.SKU)) {
        skuVal = item.SKU.toUpperCase();
      } else if (item.sku && /^GS/i.test(item.sku)) {
        skuVal = item.sku.toUpperCase();
      } else {
        var rawId = item.id || item.productId || item.SKU || item.sku || '001';
        skuVal = 'GS' + String(rawId).replace(/^GS-?/i, '').replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
      }

      // Synchronize onto item so both transaction.items and productListItems have the GS SKU
      item.SKU = skuVal;
      item.sku = skuVal;

      return {
        SKU: skuVal,
        name: item.name || '',
        quantity: qty,
        priceTotal: itemTotal
      };
    });

    var totalVal = typeof transactionInfo.total === 'number'
      ? transactionInfo.total
      : parseFloat((transactionInfo.total || '0').toString().replace(/[^\d.]/g, '')) || 0;

    var purchaseIdVal = transactionInfo.order_id || transactionInfo.purchaseID || ('ORD-' + now);
    var scopeName = customMboxScope || window.targetMboxScope || window.adobeTargetScope || 'orderConfirmationmbox';

    // Construct XDM object compliant with Adobe Experience Platform Web SDK specification
    var xdmPayload = {
      commerce: {
        order: {
          purchaseID: purchaseIdVal,
          priceTotal: totalVal,
          currencyCode: 'USD'
        },
        purchases: {
          value: 1
        }
      },
      productListItems: productListItems,
      _experience: {
        decisioning: {
          propositions: [
            {
              scope: scopeName
            }
          ],
          propositionEventType: {
            display: 1
          }
        }
      }
    };

    // Attach xdm into transaction object
    transactionInfo.xdm = xdmPayload;

    // Push unified ACDL payload
    var acdlPayload = {
      event: 'purchaseCompleted',
      transaction: transactionInfo,
      xdm: xdmPayload,
      timestamp: now
    };
    window.adobeDataLayer.push(acdlPayload);

    debugLog(
      '%c🎉 ACDL - Event "purchaseCompleted" Pushed',
      'background: #2e7d32; color: white; padding: 4px 8px; border-radius: 4px; font-weight: bold;',
      acdlPayload
    );

    // If Adobe Experience Platform Web SDK (alloy) is loaded, dispatch sendEvent directly
    if (typeof window.alloy === 'function') {
      window.alloy("sendEvent", {
        xdm: xdmPayload
      }).then(function (result) {
        debugLog(
          '%c🚀 Alloy Web SDK - Purchase sendEvent Dispatched Successfully',
          'background: #0052cc; color: white; padding: 4px 8px; border-radius: 4px; font-weight: bold;',
          result
        );
      }).catch(function (error) {
        console.warn('Alloy sendEvent warning:', error);
      });
    }

    return acdlPayload;
  };

  // Dedicated helper for explicit Alloy Web SDK purchase call
  window.trackAlloyPurchase = function (transactionInfo, customMboxScope) {
    if (!transactionInfo) return;
    return window.trackACDLPurchase(transactionInfo, customMboxScope);
  };
  */

  // Helper to push User Login event to ACDL
  window.trackACDLUserLogin = function (rawUser) {
    // Callers pass the full account record; only whitelisted fields reach the data layer
    var userInfo = buildUserInfo(rawUser);
    userInfo.loggedIn = true;
    userInfo.userType = 'authenticated';
    window.adobeDataLayer = window.adobeDataLayer || [];
    window.adobeDataLayer.push({
      event: 'userLogin',
      user: userInfo,
      timestamp: Date.now()
    });
    debugLog(
      '%c👤 ACDL - Event "userLogin" Pushed',
      'background: #6a1b9a; color: white; padding: 4px 8px; border-radius: 4px; font-weight: bold;',
      userInfo
    );
  };

  // Helper to push Search Initiated event to ACDL
  window.trackACDLSearch = function (searchTerm, resultsCount, categoryFilter) {
    window.adobeDataLayer = window.adobeDataLayer || [];
    var payload = {
      event: 'searchInitiated',
      search: {
        keyword: searchTerm || '',
        resultsCount: typeof resultsCount === 'number' ? resultsCount : 0,
        categoryFilter: categoryFilter || 'All',
        timestamp: Date.now()
      }
    };
    window.adobeDataLayer.push(payload);
    debugLog(
      '%c🔍 ACDL - Event "searchInitiated" Pushed',
      'background: #0288d1; color: white; padding: 4px 8px; border-radius: 4px; font-weight: bold;',
      payload
    );
  };

  // Helper to push Checkout Step event to ACDL
  window.trackACDLCheckoutStep = function (stepNumber, stepName, cartTotal, paymentMethod) {
    window.adobeDataLayer = window.adobeDataLayer || [];
    var payload = {
      event: 'checkoutStep',
      checkout: {
        stepNumber: stepNumber || 1,
        stepName: stepName || 'Billing & Shipping',
        cartTotal: cartTotal || 0,
        paymentMethod: paymentMethod || 'credit_card',
        timestamp: Date.now()
      }
    };
    window.adobeDataLayer.push(payload);
    debugLog(
      '%c💳 ACDL - Event "checkoutStep" Pushed',
      'background: #7b1fa2; color: white; padding: 4px 8px; border-radius: 4px; font-weight: bold;',
      payload
    );
  };

  // Helper to push Promo Code Applied event to ACDL
  window.trackACDLPromoCode = function (couponCode, discountAmount, isValid, rejectionReason) {
    window.adobeDataLayer = window.adobeDataLayer || [];
    var payload = {
      event: 'promoCodeApplied',
      promo: {
        code: couponCode || '',
        discount: discountAmount || 0,
        isValid: !!isValid,
        rejectionReason: rejectionReason || '',
        timestamp: Date.now()
      }
    };
    window.adobeDataLayer.push(payload);
    debugLog(
      '%c🏷️ ACDL - Event "promoCodeApplied" Pushed',
      'background: #f57c00; color: white; padding: 4px 8px; border-radius: 4px; font-weight: bold;',
      payload
    );
  };

  // Helper to push Wishlist Toggle event to ACDL
  window.trackACDLWishlistToggle = function (productInfo, action) {
    window.adobeDataLayer = window.adobeDataLayer || [];
    var payload = {
      event: 'wishlistToggled',
      wishlistItem: {
        id: resolveSku(productInfo || {}),
        sku: resolveSku(productInfo || {}),
        name: productInfo?.name || '',
        price: typeof productInfo?.price === 'number' ? '$' + productInfo.price.toFixed(2) : (productInfo?.price || ''),
        priceValue: toNumber(productInfo?.price),
        action: action || 'added',
        timestamp: Date.now()
      }
    };
    window.adobeDataLayer.push(payload);
    debugLog(
      '%c❤️ ACDL - Event "wishlistToggled" Pushed',
      'background: #d81b60; color: white; padding: 4px 8px; border-radius: 4px; font-weight: bold;',
      payload
    );
  };

  // Helper to push Product View event to ACDL
  window.trackACDLProductView = function (productInfo) {
    window.adobeDataLayer = window.adobeDataLayer || [];
    var payload = {
      event: 'productView',
      product: productInfo,
      timestamp: Date.now()
    };
    window.adobeDataLayer.push(payload);
    debugLog(
      '%c👁️ ACDL - Event "productView" Pushed',
      'background: #00897b; color: white; padding: 4px 8px; border-radius: 4px; font-weight: bold;',
      payload
    );
  };

  // Helper to push Sign Up event to ACDL
  window.trackACDLUserSignUp = function (rawUser, method) {
    var userInfo = buildUserInfo(rawUser);
    userInfo.loggedIn = true;
    userInfo.userType = 'authenticated';
    userInfo.authProvider = method || userInfo.authProvider;
    var payload = { event: 'userSignUp', user: userInfo, timestamp: Date.now() };
    window.adobeDataLayer.push(payload);
    debugLog('%c🆕 ACDL - Event "userSignUp" Pushed', 'background: #6a1b9a; color: white; padding: 4px 8px; border-radius: 4px; font-weight: bold;', payload);
  };

  // Helper to push Logout event to ACDL (sent before the session is cleared)
  window.trackACDLUserLogout = function () {
    var userInfo = buildUserInfo(readJson('userProfile'));
    var payload = {
      event: 'userLogout',
      user: { userId: userInfo.userId || '', customerId: userInfo.customerId || '' },
      timestamp: Date.now()
    };
    window.adobeDataLayer.push(payload);
    debugLog('%c👋 ACDL - Event "userLogout" Pushed', 'background: #6a1b9a; color: white; padding: 4px 8px; border-radius: 4px; font-weight: bold;', payload);
  };

  // ------------------------------------------------------------------
  // Derived events from clicks: Quick View product views and PLP filters
  // ------------------------------------------------------------------
  function visibleProductCount() {
    var grid = window.jQuery ? window.jQuery('.isotope-grid') : null;
    var iso = grid && grid.data('isotope');
    if (iso) return iso.filteredItems.length;
    return document.querySelectorAll('.isotope-item').length;
  }

  function trackDerivedClickEvents(element, action) {
    if (action === 'Quick View') {
      var card = element.closest('.block2');
      if (!card) return;
      var nameEl = card.querySelector('.js-name-b2');
      var name = nameEl ? nameEl.textContent.trim() : '';
      var priceText = (card.querySelector('.stext-105') || {}).textContent || '';
      var sku = resolveSku({ name: name });
      window.trackACDLProductView({
        source: 'quickView', id: sku, productId: sku, sku: sku, name: name,
        price: priceText.trim(), priceValue: toNumber(priceText),
        onSale: !!card.querySelector('.old-price'),
        url: nameEl ? nameEl.getAttribute('href') : '',
        currency: 'USD', brand: 'GaneshStore'
      });
      return;
    }

    var filterType = '';
    var filterValue = '';
    if (element.closest('.filter-tope-group') && element.hasAttribute('data-filter')) {
      filterType = 'category';
      filterValue = element.getAttribute('data-filter').replace('.', '').replace('*', 'all');
    } else {
      var col = element.closest('.filter-col1, .filter-col2, .filter-col3, .filter-col4');
      if (col) {
        filterType = col.classList.contains('filter-col1') ? 'sort' :
          col.classList.contains('filter-col2') ? 'price' :
          col.classList.contains('filter-col3') ? 'color' : 'tag';
        filterValue = element.textContent.trim().toLowerCase();
      }
    }
    if (filterType) {
      // The grid re-filters behind a short skeleton transition; count once it settles
      setTimeout(function () {
        window.trackACDLFilterChange(filterType, filterValue, visibleProductCount());
      }, 1000);
    }
  }

  // ------------------------------------------------------------------
  // Cart & wishlist events from storage changes. Every add/remove path
  // in the site writes these keys, so diffing them covers all buttons.
  // Set window.gsSuppressCommerceEvents = true before bulk clears
  // (order placed, logout) so they are not reported as removals.
  // ------------------------------------------------------------------
  function lineKey(item) {
    return (resolveSku(item) || String(item.name || '')) + '|' + (item.size || '') + '|' + (item.color || '');
  }

  function parseList(raw) {
    try {
      var list = JSON.parse(raw);
      return Array.isArray(list) ? list : [];
    } catch (e) {
      return [];
    }
  }

  function diffCart(beforeRaw, afterRaw) {
    var before = parseList(beforeRaw);
    var after = parseList(afterRaw);
    var prevCartId = '';
    try { prevCartId = localStorage.getItem('gs-cart-id') || ''; } catch (e) {}
    var beforeMap = {};
    before.forEach(function (item) { beforeMap[lineKey(item)] = item; });
    var seen = {};
    var changes = [];

    after.forEach(function (item) {
      var key = lineKey(item);
      seen[key] = true;
      var oldQty = beforeMap[key] ? (parseInt(beforeMap[key].quantity, 10) || 1) : 0;
      var delta = (parseInt(item.quantity, 10) || 1) - oldQty;
      if (delta > 0) changes.push({ type: 'add', item: cleanCartItem(item, delta) });
      if (delta < 0) changes.push({ type: 'remove', item: cleanCartItem(item, -delta) });
    });
    before.forEach(function (item) {
      if (!seen[lineKey(item)]) changes.push({ type: 'remove', item: cleanCartItem(item) });
    });
    if (!changes.length) return;

    var cart = buildCartInfo(after);
    if (!cart.cartId) cart.cartId = prevCartId;
    changes.forEach(function (c) {
      if (c.type === 'add') window.trackACDLAddToCart(c.item, cart);
      else window.trackACDLRemoveFromCart(c.item, cart);
    });
  }

  function diffWishlist(beforeRaw, afterRaw) {
    var names = function (list) { return list.map(function (w) { return String(w.name || ''); }); };
    var before = parseList(beforeRaw);
    var after = parseList(afterRaw);
    var beforeNames = names(before);
    var afterNames = names(after);
    after.forEach(function (item) {
      if (beforeNames.indexOf(String(item.name || '')) === -1) window.trackACDLWishlistToggle(item, 'added');
    });
    before.forEach(function (item) {
      if (afterNames.indexOf(String(item.name || '')) === -1) window.trackACDLWishlistToggle(item, 'removed');
    });
  }

  (function hookCommerceStorage() {
    var watched = { cartItems: diffCart, wishlist: diffWishlist };
    try {
      var proto = window.Storage && window.Storage.prototype;
      if (!proto || proto.setItem.__gsTracked) return;
      var originalSetItem = proto.setItem;
      var tracked = function (key, value) {
        var handler = this === window.localStorage ? watched[key] : null;
        var before = handler ? this.getItem(key) : null;
        originalSetItem.apply(this, arguments);
        if (handler && !window.gsSuppressCommerceEvents && before !== String(value)) {
          try { handler(before, String(value)); } catch (e) { debugLog('ACDL commerce diff failed', e); }
        }
      };
      tracked.__gsTracked = true;
      proto.setItem = tracked;
    } catch (e) {
      debugLog('ACDL storage hook unavailable', e);
    }
  })();

  // Helper to push Filter Change event to ACDL
  window.trackACDLFilterChange = function (filterType, filterValue, resultsCount) {
    window.adobeDataLayer = window.adobeDataLayer || [];
    var payload = {
      event: 'filterApplied',
      filter: {
        type: filterType || 'category',
        value: filterValue || 'all',
        resultsCount: resultsCount || 0,
        timestamp: Date.now()
      }
    };
    window.adobeDataLayer.push(payload);
    debugLog(
      '%c🎯 ACDL - Event "filterApplied" Pushed',
      'background: #546e7a; color: white; padding: 4px 8px; border-radius: 4px; font-weight: bold;',
      payload
    );
  };

  // 8. Bootstrap initialization
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      initDataLayer();
      initClickTracking();
    });
  } else {
    initDataLayer();
    initClickTracking();
  }

})();
