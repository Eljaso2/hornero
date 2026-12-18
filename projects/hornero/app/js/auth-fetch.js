// ===== Hornero — Auth Fetch Wrapper =====
// Intercepts all /api/* fetch calls:
// - Attaches Authorization: Bearer <token> when available
// - On 401: tries refresh token, retries once
// - On 403 (email not confirmed): triggers re-auth
// - If refresh fails: triggers re-auth (login popup)
//
// CRITICAL: tryRefreshToken() uses originalFetch (not the intercepted window.fetch)
// to avoid a deadlock when both access + refresh tokens are expired:
//   If the refresh request itself returned 401 and went through the interceptor,
//   the interceptor would try to refresh again → circular dependency → deadlock.

(function() {
  'use strict';

  // ===== Token storage =====
  var _accessToken = null;

  // Capture original fetch BEFORE we intercept it — used by tryRefreshToken to bypass interceptor
  var originalFetch = window.fetch;

  function getAccessToken() {
    if (_accessToken) return _accessToken;
    // Restore from sessionStorage (survives page refresh within tab)
    try {
      _accessToken = sessionStorage.getItem('hornero-access-token');
    } catch(e) {}
    return _accessToken;
  }

  function setAccessToken(token) {
    _accessToken = token;
    try {
      if (token) sessionStorage.setItem('hornero-access-token', token);
      else sessionStorage.removeItem('hornero-access-token');
    } catch(e) {}
  }

  function getRefreshToken() {
    // Read from IndexedDB (async) — callers must handle promise
    if (typeof dbGet === 'function') {
      return dbGet('uiState', 'auth_tokens').then(function(data) {
        return data ? data.refresh_token : null;
      }).catch(function() { return null; });
    }
    return Promise.resolve(null);
  }

  function setRefreshToken(token) {
    if (typeof dbPut === 'function') {
      return dbPut('uiState', { key: 'auth_tokens', refresh_token: token }).catch(function(e) {
        console.warn('auth-fetch: failed to store refresh token', e);
      });
    }
    return Promise.resolve();
  }

  function clearTokens() {
    setAccessToken(null);
    _accessToken = null;
    try { sessionStorage.removeItem('hornero-access-token'); } catch(e) {}
    if (typeof dbPut === 'function') {
      dbPut('uiState', { key: 'auth_tokens', refresh_token: null }).catch(function() {});
    }
  }

  // ===== Refresh logic =====
  var _refreshing = null;  // singleton promise

  function _getBaseUrl() {
    if (typeof window.HorneroAPI === 'object' && typeof window.HorneroAPI.getBackendUrl === 'function') {
      return window.HorneroAPI.getBackendUrl();
    }
    if (typeof _getChatSyncBaseUrl === 'function') return _getChatSyncBaseUrl();
    return 'https://hornero-ia.onrender.com';
  }

  function tryRefreshToken() {
    if (_refreshing) return _refreshing;
    _refreshing = getRefreshToken().then(function(refreshToken) {
      if (!refreshToken) return false;
      // CRITICAL: use originalFetch (NOT window.fetch) to bypass the interceptor.
      // If we used the intercepted fetch, a 401 from /api/auth/refresh would
      // trigger the interceptor's 401 handler → try refresh again → deadlock.
      return originalFetch.call(window, _getBaseUrl() + '/api/auth/refresh', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refresh_token: refreshToken })
      }).then(function(res) {
        if (!res.ok) return false;
        return res.json();
      }).then(function(data) {
        if (data && data.access_token) {
          setAccessToken(data.access_token);
          return true;
        }
        return false;
      }).catch(function() {
        return false;
      }).finally(function() {
        _refreshing = null;
      });
    });
    return _refreshing;
  }

  // ===== Re-auth trigger =====
  function triggerReauth(reason) {
    clearTokens();
    // Dispatch event so hornero-app shows login popup
    document.dispatchEvent(new CustomEvent('hornero-reauth-required', {
      bubbles: true,
      detail: { reason: reason || 'session_expired' }
    }));
  }

  // ===== Fetch interceptor =====
  var _refreshPromise = null;  // Shared refresh promise for concurrent requests

  window.fetch = function(url, options) {
    options = options || {};

    // Only intercept /api/* calls to the Hornero backend
    var isHorneroApi = typeof url === 'string' && url.indexOf('/api/') !== -1;
    // Never retry 401 on the refresh endpoint itself — prevents deadlock
    var isRefreshEndpoint = typeof url === 'string' && url.indexOf('/api/auth/refresh') !== -1;

    if (isHorneroApi && getAccessToken()) {
      options.headers = options.headers || {};
      if (typeof options.headers === 'object' && !Array.isArray(options.headers)) {
        options.headers['Authorization'] = 'Bearer ' + getAccessToken();
      }
    }

    // FIX: Always call originalFetch with window context — in strict mode, 'this' can be
    // undefined in Promise handlers, causing "Illegal invocation" / NetworkError in Firefox
    return originalFetch.call(window, url, options).then(function(response) {
      // On 403 (email not confirmed), force re-auth
      if (response.status === 403 && isHorneroApi && !isRefreshEndpoint) {
        triggerReauth('email_not_confirmed');
        return response;
      }
      // On 401, try refresh once (coalesced for concurrent requests)
      // But NEVER on /api/auth/refresh itself — that would create a deadlock
      if (response.status === 401 && isHorneroApi && !isRefreshEndpoint) {
        // Coalesce: if a refresh is already in progress, wait for it
        if (!_refreshPromise) {
          _refreshPromise = tryRefreshToken().then(function(refreshed) {
            _refreshPromise = null;  // Clear after completion
            return refreshed;
          });
        }
        return _refreshPromise.then(function(refreshed) {
          if (refreshed) {
            // Retry with new token
            options.headers = options.headers || {};
            options.headers['Authorization'] = 'Bearer ' + getAccessToken();
            return originalFetch.call(window, url, options);
          }
          // Refresh failed — trigger re-auth
          triggerReauth('session_expired');
          return response;  // Return original 401 response
        });
      }
      return response;
    });
  };

  // ===== Public API =====
  window.horneroAuth = {
    getAccessToken: getAccessToken,
    setAccessToken: setAccessToken,
    getRefreshToken: getRefreshToken,
    setRefreshToken: setRefreshToken,
    clearTokens: clearTokens,
    tryRefreshToken: tryRefreshToken,
    triggerReauth: triggerReauth,
    // Expose originalFetch for diagnostics (bypass interceptor)
    originalFetch: originalFetch
  };

})();
