import { mockProperties } from './mockProperties.js';

const DEFAULT_PASSWORD_HASH = '$2a$10$0YTU7V7.AwUkbuxmERYTZuunlh9FiC358Dlh6SRawCvpkEJ7SMyvi'; // password123
const TIRTH_ADMIN_HASH = '$2a$10$BXdvhRnyczF3amt0REDzTu2IHbLlq66Oq4gV7XAy9kzLXtWviJtIe'; // Tirth@1980

let usersCollection = [
  { _id: 'u0', name: 'gandhi tirth', email: 'tirthgandhi154@gmail.com', password: TIRTH_ADMIN_HASH, role: 'admin', isVerified: true, failedLoginAttempts: 0, lockUntil: null, createdAt: new Date() },
  { _id: 'u1', name: 'System Administrator', email: 'admin@estatex.com', password: DEFAULT_PASSWORD_HASH, role: 'admin', isVerified: true, failedLoginAttempts: 0, lockUntil: null, createdAt: new Date() },
  { _id: 'u2', name: 'Kabir Singhania', email: 'seller@estatex.com', password: DEFAULT_PASSWORD_HASH, role: 'seller', agencyName: 'Singhania Luxury Estates', isVerified: true, failedLoginAttempts: 0, lockUntil: null, createdAt: new Date() },
  { _id: 'u3', name: 'Ayaan Sharma', email: 'buyer@estatex.com', password: DEFAULT_PASSWORD_HASH, role: 'buyer', isVerified: true, failedLoginAttempts: 0, lockUntil: null, createdAt: new Date() }
];

let propertiesCollection = [...mockProperties];

let newslettersCollection = [];

let bookingsCollection = [
  { _id: 'b1', propertyId: '7', userEmail: 'buyer@estatex.com', userName: 'Ayaan Sharma', date: '2026-08-15', status: 'Confirmed', createdAt: new Date() }
];

let inquiriesCollection = [
  { _id: 'i1', propertyId: '7', senderEmail: 'buyer@estatex.com', senderName: 'Ayaan Sharma', message: 'Requesting private helicopter inspection slot.', status: 'Pending', createdAt: new Date() }
];

let auditLogsCollection = [
  { _id: 'l1', email: 'admin@estatex.com', role: 'admin', action: 'System Administrator Session Initialized', timestamp: new Date().toLocaleString() }
];

export const mockDb = {
  find: (collectionName, predicate) => {
    let col = getCollection(collectionName);
    if (predicate) {
      return col.filter(predicate);
    }
    return col;
  },

  findOne: (collectionName, predicate) => {
    let col = getCollection(collectionName);
    return col.find(predicate) || null;
  },

  findById: (collectionName, id) => {
    let col = getCollection(collectionName);
    return col.find(item => String(item._id) === String(id)) || null;
  },

  insert: (collectionName, item) => {
    let col = getCollection(collectionName);
    const newItem = { _id: item._id || String(Date.now()), createdAt: new Date(), ...item };
    if (collectionName === 'properties') {
      col.unshift(newItem);
    } else {
      col.push(newItem);
    }
    
    // Log live audit action
    auditLogsCollection.push({
      _id: String(Date.now()),
      email: item.email || item.senderEmail || 'System User',
      role: item.role || 'user',
      action: `Created record in ${collectionName}: ${item.title || item.name || item._id}`,
      timestamp: new Date().toLocaleString()
    });

    return newItem;
  },

  findByIdAndUpdate: (collectionName, id, updateObj) => {
    let col = getCollection(collectionName);
    const idx = col.findIndex(item => String(item._id) === String(id));
    if (idx !== -1) {
      col[idx] = { ...col[idx], ...updateObj, updatedAt: new Date() };
      return col[idx];
    }
    return null;
  },

  deleteOne: (collectionName, id) => {
    let col = getCollection(collectionName);
    const idx = col.findIndex(item => String(item._id) === String(id));
    if (idx !== -1) {
      const deleted = col.splice(idx, 1);
      return deleted[0];
    }
    return null;
  },

  getStats: () => {
    return {
      usersCount: usersCollection.length,
      propertiesCount: propertiesCollection.length,
      bookingsCount: bookingsCollection.length,
      inquiriesCount: inquiriesCollection.length,
      auditLogsCount: auditLogsCollection.length,
      newslettersCount: newslettersCollection.length,
      auditLogs: [...auditLogsCollection].reverse()
    };
  }
};

function getCollection(name) {
  if (name === 'users') return usersCollection;
  if (name === 'properties') return propertiesCollection;
  if (name === 'bookings') return bookingsCollection;
  if (name === 'inquiries' || name === 'messages') return inquiriesCollection;
  if (name === 'auditLogs') return auditLogsCollection;
  if (name === 'newsletters') return newslettersCollection;
  return [];
}
