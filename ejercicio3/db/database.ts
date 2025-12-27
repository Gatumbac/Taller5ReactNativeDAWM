import * as SQLite from "expo-sqlite";
import { Platform } from "react-native";

export interface User {
  id: number;
  username: string;
  password?: string;
}

let db: SQLite.SQLiteDatabase | null = null;

export const initDatabase = async (): Promise<SQLite.SQLiteDatabase | null> => {
  if (Platform.OS === "web") {
    console.warn("SQLite no soportado en web");
    return null;
  }

  if (db) return db;

  db = SQLite.openDatabaseSync("app.db");
  
  try {
    await db.execAsync(`
      PRAGMA journal_mode = WAL;
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT NOT NULL,
        password TEXT NOT NULL
      );
    `);
    console.log("Base de datos inicializada");
    return db;

  } catch (error) {
    console.error("Error al inicializar la base de datos: ", error);
    return null;
  }
}

export const registerUser = async (username: string, password: string) : Promise<boolean> => {
  const db = await initDatabase();
  if (!db) return false;

  try {
    await db.runAsync(
      "INSERT INTO users (username, password) VALUES (?, ?);", [username, password]
    );
    return true;
  } catch (error) {
    console.error("Error al registrar: ", error);
    return false;
  }
}

export const getUserByCredentials = async (username: string, password: string): Promise<User | null> => {
  const db = await initDatabase();
  if (!db) return null;
  
  try {
    const user = await db.getFirstAsync<User>(
      "SELECT * FROM users WHERE username = ? AND password = ?;", 
      [username, password]
    );
    return user || null;
  } catch (error) {
    console.error("Error al buscar usuario:", error);
    return null;
  }
}