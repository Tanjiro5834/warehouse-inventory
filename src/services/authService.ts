import { userRepository } from "../repositories/userRepository";
import type { User } from "../types/models";

const encoder = new TextEncoder();

async function deriveHash(
  password: string,
  saltBase64: string,
): Promise<string> {
  const salt = Uint8Array.from(atob(saltBase64), (c) => c.charCodeAt(0));
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    { name: "PBKDF2" },
    false,
    ["deriveBits", "deriveKey"],
  );
  const key = await crypto.subtle.deriveKey(
    { name: "PBKDF2", salt, iterations: 100000, hash: "SHA-256" },
    keyMaterial,
    { name: "AES-GCM", length: 256 },
    true,
    ["encrypt", "decrypt"],
  );
  const exported = await crypto.subtle.exportKey("raw", key);
  return btoa(String.fromCharCode(...new Uint8Array(exported)));
}

function generateSalt(): string {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  return btoa(String.fromCharCode(...salt));
}

export const authService = {
  async seedAdmin(): Promise<void> {
    const users = userRepository.getAll();
    if (users.length === 0) {
      const salt = generateSalt();
      const hash = await deriveHash("admin", salt);
      const now = new Date().toISOString();
      const admin: User = {
        id: crypto.randomUUID(),
        username: "admin",
        displayName: "Administrator",
        passwordSalt: salt,
        passwordHash: hash,
        isAdmin: true,
        createdAt: now,
        updatedAt: now,
      };
      userRepository.create(admin);
      console.log("Default admin seeded. Username: admin, Password: admin");
    }
  },

  async login(username: string, password: string): Promise<User | null> {
    const user = userRepository.getAll().find((u) => u.username === username);
    if (!user) return null;

    const hash = await deriveHash(password, user.passwordSalt);
    if (hash === user.passwordHash) {
      return user;
    }
    return null;
  },

  async createUser(
    username: string,
    displayName: string,
    password: string,
    isAdmin: boolean,
  ): Promise<void> {
    const existing = userRepository
      .getAll()
      .find((u) => u.username === username);
    if (existing) throw new Error("Username already exists");

    const salt = generateSalt();
    const hash = await deriveHash(password, salt);
    const now = new Date().toISOString();

    const newUser: User = {
      id: crypto.randomUUID(),
      username,
      displayName,
      passwordSalt: salt,
      passwordHash: hash,
      isAdmin,
      createdAt: now,
      updatedAt: now,
    };

    userRepository.create(newUser);
  },
};
