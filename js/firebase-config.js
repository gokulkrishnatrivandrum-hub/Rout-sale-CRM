/**
 * Firebase Firestore Configuration & Persistence Engine
 * Supports direct Cloud Firestore sync and resilient offline persistent storage.
 */

const DEFAULT_FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};

class StorageService {
  constructor() {
    this.storageKeyPrefix = "route_sales_crm_";
    this.firebaseConfig = this.loadFirebaseConfig();
    this.isFirebaseInitialized = false;
    this.db = null;
  }

  loadFirebaseConfig() {
    try {
      const saved = localStorage.getItem("firebase_config");
      return saved ? JSON.parse(saved) : DEFAULT_FIREBASE_CONFIG;
    } catch (e) {
      return DEFAULT_FIREBASE_CONFIG;
    }
  }

  saveFirebaseConfig(config) {
    this.firebaseConfig = config;
    localStorage.setItem("firebase_config", JSON.stringify(config));
    if (config.projectId && config.apiKey) {
      this.initFirebase();
    }
  }

  async initFirebase() {
    if (!this.firebaseConfig.projectId || !this.firebaseConfig.apiKey) {
      console.log("Firebase config not fully set. Running in resilient local storage mode.");
      return false;
    }

    try {
      if (window.firebase && window.firebase.firestore) {
        if (!firebase.apps.length) {
          firebase.initializeApp(this.firebaseConfig);
        }
        this.db = firebase.firestore();
        // Enable offline persistence
        try {
          await this.db.enablePersistence({ synchronizeTabs: true });
        } catch (err) {
          console.warn("Firestore offline persistence notice:", err.code);
        }
        this.isFirebaseInitialized = true;
        console.log("Firebase Firestore connected successfully!");
        return true;
      }
    } catch (e) {
      console.warn("Could not connect to Firebase Firestore, falling back to local persistent store:", e);
      this.isFirebaseInitialized = false;
    }
    return false;
  }

  // Load a collection
  async getCollection(collectionName, fallbackData = []) {
    if (this.isFirebaseInitialized && this.db) {
      try {
        const snapshot = await this.db.collection(collectionName).get();
        if (!snapshot.empty) {
          const list = [];
          snapshot.forEach(doc => list.push({ id: doc.id, ...doc.data() }));
          // update local cache as well
          localStorage.setItem(this.storageKeyPrefix + collectionName, JSON.stringify(list));
          return list;
        }
      } catch (err) {
        console.warn(`Error fetching ${collectionName} from Firestore, using local cache:`, err);
      }
    }

    // Local persistent storage
    try {
      const cached = localStorage.getItem(this.storageKeyPrefix + collectionName);
      if (cached) {
        return JSON.parse(cached);
      }
      // If nothing in storage yet, seed initial data
      this.saveCollection(collectionName, fallbackData);
      return fallbackData;
    } catch (e) {
      return fallbackData;
    }
  }

  // Save an entire collection
  async saveCollection(collectionName, items) {
    localStorage.setItem(this.storageKeyPrefix + collectionName, JSON.stringify(items));

    if (this.isFirebaseInitialized && this.db) {
      try {
        const batch = this.db.batch();
        const colRef = this.db.collection(collectionName);
        for (const item of items) {
          const docId = item.id || `doc_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;
          const docRef = colRef.doc(docId);
          batch.set(docRef, item, { merge: true });
        }
        await batch.commit();
      } catch (e) {
        console.warn(`Error syncing collection ${collectionName} to Firestore:`, e);
      }
    }
  }

  // Add or update a single document
  async setItem(collectionName, item) {
    const items = await this.getCollection(collectionName);
    const existingIndex = items.findIndex(x => x.id === item.id);
    if (existingIndex >= 0) {
      items[existingIndex] = item;
    } else {
      items.push(item);
    }
    await this.saveCollection(collectionName, items);

    if (this.isFirebaseInitialized && this.db) {
      try {
        await this.db.collection(collectionName).doc(item.id).set(item, { merge: true });
      } catch (e) {
        console.warn(`Error saving item ${item.id} to Firestore:`, e);
      }
    }
    return item;
  }

  // Delete a document
  async deleteItem(collectionName, itemId) {
    let items = await this.getCollection(collectionName);
    items = items.filter(x => x.id !== itemId);
    await this.saveCollection(collectionName, items);

    if (this.isFirebaseInitialized && this.db) {
      try {
        await this.db.collection(collectionName).doc(itemId).delete();
      } catch (e) {
        console.warn(`Error deleting item ${itemId} from Firestore:`, e);
      }
    }
  }
}

window.storageService = new StorageService();
