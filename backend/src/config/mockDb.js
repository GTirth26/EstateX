import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbFilePath = path.join(__dirname, '../uploads/mock_db.json');

// Initial default database structure
const defaultDb = {
  users: [],
  properties: [],
  bookings: [],
  reviews: [],
  messages: [],
  notifications: []
};

// Ensure database file exists
const initDbFile = () => {
  try {
    const dir = path.dirname(dbFilePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    if (!fs.existsSync(dbFilePath)) {
      fs.writeFileSync(dbFilePath, JSON.stringify(defaultDb, null, 2), 'utf-8');
      console.log('📦 Mock database file initialized successfully.');
    }
  } catch (error) {
    console.error('Error initializing mock DB file:', error);
  }
};

const readData = () => {
  initDbFile();
  try {
    const data = fs.readFileSync(dbFilePath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading mock DB:', error);
    return defaultDb;
  }
};

const writeData = (data) => {
  initDbFile();
  try {
    fs.writeFileSync(dbFilePath, JSON.stringify(data, null, 2), 'utf-8');
  } catch (error) {
    console.error('Error writing to mock DB:', error);
  }
};

export const mockDb = {
  find: (collection, filterFunc = () => true) => {
    const data = readData();
    return data[collection] ? data[collection].filter(filterFunc) : [];
  },

  findOne: (collection, filterFunc = () => true) => {
    const data = readData();
    return data[collection] ? data[collection].find(filterFunc) : null;
  },

  findById: (collection, id) => {
    const data = readData();
    return data[collection] ? data[collection].find(item => item.id === id || item._id === id) : null;
  },

  insert: (collection, doc) => {
    const data = readData();
    if (!data[collection]) data[collection] = [];
    
    // Generate id
    const newDoc = {
      _id: Math.random().toString(36).substring(2, 11) + Date.now().toString(36),
      id: Math.random().toString(36).substring(2, 11) + Date.now().toString(36),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...doc
    };
    
    data[collection].push(newDoc);
    writeData(data);
    return newDoc;
  },

  findByIdAndUpdate: (collection, id, updateData) => {
    const data = readData();
    if (!data[collection]) return null;
    
    const index = data[collection].findIndex(item => item.id === id || item._id === id);
    if (index === -1) return null;
    
    const updated = {
      ...data[collection][index],
      ...updateData,
      updatedAt: new Date().toISOString()
    };
    
    data[collection][index] = updated;
    writeData(data);
    return updated;
  },

  findByIdAndDelete: (collection, id) => {
    const data = readData();
    if (!data[collection]) return false;
    
    const index = data[collection].findIndex(item => item.id === id || item._id === id);
    if (index === -1) return false;
    
    const deleted = data[collection].splice(index, 1);
    writeData(data);
    return deleted.length > 0;
  }
};
