// Regression test: saving the settings popup must keep the toggles the user just changed.
// Run: node --test tests/
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const source = readFileSync(new URL('../yt-bookmarks.user.js', import.meta.url), 'utf8');

/** Boot the script against a minimal Ytk stub whose save path copies yt-core-lib 1.4.0. */
function boot(initial) {
  const store = { settings: { ...initial } };
  let menu = null;
  let popup = null;
  const Ytk = {
    featureOn: () => true,
    storeGet: (key, fallback) => (key in store ? JSON.parse(JSON.stringify(store[key])) : fallback),
    storeSet: (key, value) => {
      store[key] = JSON.parse(JSON.stringify(value));
    },
    storeDel: key => {
      delete store[key];
    },
    // Core settings() exposes only core DEFAULTS keys, never the bm* keys.
    settings: () => ({ aiBaseUrl: store.settings.aiBaseUrl || '' }),
    openSettings: opts => {
      popup = opts;
    },
    mountToolbar() {},
    toast() {},
  };
  const context = vm.createContext({
    Ytk,
    GM_registerMenuCommand: (_, callback) => {
      menu = callback;
    },
    location: { pathname: '/watch', search: '?v=abcdefghijk' },
    console,
  });
  vm.runInContext(source, context);

  /** Open the popup, flip fields, then run the core 1.4.0 Save handler (lines 952-956). */
  function saveWith(changes) {
    menu();
    const draft = Object.assign({}, Ytk.storeGet('settings', {}), changes);
    Ytk.storeSet('settings', Object.assign({}, Ytk.storeGet('settings', {}), draft));
    if (typeof popup.onSave === 'function') popup.onSave(Ytk.settings());
    return store.settings;
  }
  return {
    store,
    saveWith,
    popup: () => {
      menu();
      return popup;
    },
  };
}

test('saving keeps both toggles as the user set them', () => {
  const app = boot({ bmAutoLabel: true, bmSortByTime: true, aiBaseUrl: 'x' });
  const saved = app.saveWith({ bmAutoLabel: false, bmSortByTime: false });
  assert.equal(saved.bmAutoLabel, false);
  assert.equal(saved.bmSortByTime, false);
  assert.equal(saved.aiBaseUrl, 'x');
});

test('turning toggles back on is kept too', () => {
  const app = boot({ bmAutoLabel: false, bmSortByTime: false });
  const saved = app.saveWith({ bmAutoLabel: true, bmSortByTime: true });
  assert.equal(saved.bmAutoLabel, true);
  assert.equal(saved.bmSortByTime, true);
});

test('popup fields show the saved values', () => {
  const app = boot({ bmAutoLabel: false, bmSortByTime: true });
  const fields = Object.fromEntries(app.popup().fields.map(f => [f.key, f.def]));
  assert.deepEqual(fields, { bmAutoLabel: false, bmSortByTime: true });
});
