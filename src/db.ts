import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';
import { User, AnalysisHistoryItem, AnalysisResult } from './types.js';

const DB_FILE = path.join(process.cwd(), 'linkedlens-db.json');

// Interface for DB Structure
interface DatabaseSchema {
  users: (User & { passwordHash: string })[];
  history: AnalysisHistoryItem[];
}

// Initialise or Load DB
function readDb(): DatabaseSchema {
  try {
    if (!fs.existsSync(DB_FILE)) {
      const initial: DatabaseSchema = { users: [], history: [] };
      fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), 'utf-8');
      return initial;
    }
    const content = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(content) as DatabaseSchema;
  } catch (error) {
    console.error('Error reading database file, returning empty schema:', error);
    return { users: [], history: [] };
  }
}

function writeDb(data: DatabaseSchema): void {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch (error) {
    console.error('Error writing to database file:', error);
  }
}

export const Database = {
  // User operations
  createUser: async (name: string, email: string, passwordPlain: string): Promise<User> => {
    const db = readDb();
    const existing = db.users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      throw new Error('User with this email already exists.');
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(passwordPlain, salt);
    const id = 'usr_' + Math.random().toString(36).substr(2, 9);
    
    const newUser = {
      id,
      name,
      email: email.toLowerCase(),
      createdAt: new Date().toISOString()
    };

    db.users.push({ ...newUser, passwordHash });
    writeDb(db);
    return newUser;
  },

  findUserByEmail: async (email: string) => {
    const db = readDb();
    return db.users.find(u => u.email.toLowerCase() === email.toLowerCase()) || null;
  },

  findUserById: async (id: string) => {
    const db = readDb();
    const user = db.users.find(u => u.id === id);
    if (!user) return null;
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt
    };
  },

  updateUserPassword: async (email: string, newPasswordPlain: string): Promise<boolean> => {
    const db = readDb();
    const userIndex = db.users.findIndex(u => u.email.toLowerCase() === email.toLowerCase());
    if (userIndex === -1) return false;

    const salt = await bcrypt.genSalt(10);
    db.users[userIndex].passwordHash = await bcrypt.hash(newPasswordPlain, salt);
    writeDb(db);
    return true;
  },

  verifyPassword: async (passwordPlain: string, passwordHash: string): Promise<boolean> => {
    return bcrypt.compare(passwordPlain, passwordHash);
  },

  // Analysis history operations
  saveAnalysis: (userId: string, inputType: 'url' | 'pdf', inputValue: string, result: AnalysisResult): AnalysisHistoryItem => {
    const db = readDb();
    const id = 'an_' + Math.random().toString(36).substr(2, 9);
    
    const newAnalysis: AnalysisHistoryItem = {
      id,
      userId,
      inputType,
      inputValue,
      scanDate: new Date().toISOString(),
      result
    };

    db.history.push(newAnalysis);
    writeDb(db);
    return newAnalysis;
  },

  getHistoryByUserId: (userId: string): AnalysisHistoryItem[] => {
    const db = readDb();
    return db.history
      .filter(item => item.userId === userId)
      .sort((a, b) => new Date(b.scanDate).getTime() - new Date(a.scanDate).getTime());
  },

  getAnalysisById: (id: string, userId: string): AnalysisHistoryItem | null => {
    const db = readDb();
    const item = db.history.find(h => h.id === id);
    if (!item) return null;
    if (item.userId !== userId) return null; // Secure access check
    return item;
  },

  deleteAnalysis: (id: string, userId: string): boolean => {
    const db = readDb();
    const index = db.history.findIndex(h => h.id === id && h.userId === userId);
    if (index === -1) return false;

    db.history.splice(index, 1);
    writeDb(db);
    return true;
  }
};
