import { useEffect, useState } from 'react';
import {
  DEFAULT_HOME_HIGHLIGHTS,
  DEFAULT_PORTFOLIO_ITEMS,
  type PortfolioSlot,
} from '../data/atelierData';

const PORTFOLIO_STORAGE_KEY = 'atelier_portfolio_custom_v1';
const IDB_NAME = 'atelier_el_harem_media';
const IDB_STORE = 'portfolio_slots';
const IDB_RECORD_KEY = 'overrides_v1';

interface SavedSlotOverride {
  customImageUrl?: string;
  titleAr?: string;
  titleFr?: string;
  descriptionAr?: string;
  descriptionFr?: string;
}

type SavedOverridesMap = Record<string, SavedSlotOverride>;

function loadLocalStorageOverrides(): SavedOverridesMap {
  try {
    const raw = localStorage.getItem(PORTFOLIO_STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as SavedOverridesMap;
  } catch {
    return {};
  }
}

function openMediaDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(IDB_STORE)) {
        db.createObjectStore(IDB_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function readOverridesFromIdb(): Promise<SavedOverridesMap | null> {
  try {
    const db = await openMediaDb();
    return await new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const store = tx.objectStore(IDB_STORE);
      const getReq = store.get(IDB_RECORD_KEY);
      getReq.onsuccess = () => {
        resolve((getReq.result as SavedOverridesMap) || null);
      };
      getReq.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

async function writeOverridesToIdb(data: SavedOverridesMap): Promise<void> {
  try {
    const db = await openMediaDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      const store = tx.objectStore(IDB_STORE);
      store.put(data, IDB_RECORD_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // Fallback handled by localStorage
  }
}

export function usePortfolioSlots() {
  const [overrides, setOverrides] = useState<SavedOverridesMap>(() =>
    loadLocalStorageOverrides()
  );
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let active = true;
    readOverridesFromIdb().then((idbData) => {
      if (!active) return;
      if (idbData && Object.keys(idbData).length > 0) {
        setOverrides(idbData);
      }
      setHydrated(true);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    writeOverridesToIdb(overrides);
    try {
      localStorage.setItem(PORTFOLIO_STORAGE_KEY, JSON.stringify(overrides));
    } catch {
      // IndexedDB preserves large photos if localStorage quota is reached
    }
  }, [overrides, hydrated]);

  const mergeSlot = (slot: PortfolioSlot): PortfolioSlot => {
    const ov = overrides[slot.id];
    if (!ov) return slot;
    return {
      ...slot,
      customImageUrl: ov.customImageUrl ?? slot.customImageUrl,
      title: {
        ar: ov.titleAr ?? slot.title.ar,
        fr: ov.titleFr ?? slot.title.fr,
      },
      description: {
        ar: ov.descriptionAr ?? slot.description.ar,
        fr: ov.descriptionFr ?? slot.description.fr,
      },
    };
  };

  const homeHighlights = DEFAULT_HOME_HIGHLIGHTS.map(mergeSlot);
  const portfolioItems = DEFAULT_PORTFOLIO_ITEMS.map(mergeSlot);

  const updateSlot = (id: string, patch: SavedSlotOverride) => {
    setOverrides((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        ...patch,
      },
    }));
  };

  const resetSlot = (id: string) => {
    setOverrides((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  return {
    homeHighlights,
    portfolioItems,
    updateSlot,
    resetSlot,
  };
}
