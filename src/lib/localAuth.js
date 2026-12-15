const USERS_KEY = "optiora.users.v1";
const SESSION_KEY = "optiora.session.v1";
const ADMIN_EMAIL = "optioraofficial@gmail.com";
const ADMIN_PASSWORD = "20260000";

function readUsers() {
  const rawUsers = window.localStorage.getItem(USERS_KEY);

  if (!rawUsers) {
    return [];
  }

  const users = JSON.parse(rawUsers);
  if (!Array.isArray(users)) {
    throw new Error("Saved account data is invalid. Clear the Optiora local data and try again.");
  }
  return users;
}

function writeUsers(users) {
  window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function encodeHex(buffer) {
  return Array.from(new Uint8Array(buffer), (byte) =>
    byte.toString(16).padStart(2, "0")
  ).join("");
}

async function hashPassword(password, salt) {
  if (!window.crypto?.subtle) {
    throw new Error("Secure password hashing is unavailable in this browser. Use localhost or HTTPS.");
  }

  const key = await window.crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const hash = await window.crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: Uint8Array.from(salt.match(/.{2}/g), (byte) => parseInt(byte, 16)),
      iterations: 120000,
      hash: "SHA-256",
    },
    key,
    256
  );

  return encodeHex(hash);
}

export function getUsers() {
  return readUsers().map(({ passwordHash, passwordSalt, ...user }) => user);
}

export function getCurrentUser() {
  const session = JSON.parse(window.localStorage.getItem(SESSION_KEY) || "null");
  if (!session?.userId) {
    return null;
  }

  return getUsers().find((user) => user.id === session.userId) || null;
}

export function signOut() {
  window.localStorage.removeItem(SESSION_KEY);
}

function setSession(userId) {
  window.localStorage.setItem(SESSION_KEY, JSON.stringify({ userId }));
}

export async function registerAccount(formData) {
  const users = readUsers();
  const email = formData.email.trim().toLowerCase();

  if (email === ADMIN_EMAIL) {
    throw new Error("This email is reserved for the admin account.");
  }
  if (users.some((user) => user.email === email)) {
    throw new Error("An account with this email already exists.");
  }

  const passwordSalt = encodeHex(window.crypto.getRandomValues(new Uint8Array(16)));
  const passwordHash = await hashPassword(formData.password, passwordSalt);
  const user = {
    id: window.crypto.randomUUID(),
    name: formData.name.trim(),
    organizationName: formData.organizationName.trim(),
    organizationAddress: formData.organizationAddress.trim(),
    mobileNumber: formData.mobileNumber.trim(),
    email,
    passwordSalt,
    passwordHash,
    role: "user",
    createdAt: new Date().toISOString(),
  };

  writeUsers([...users, user]);
  return { ...user, passwordSalt: undefined, passwordHash: undefined };
}

export async function signIn(email, password) {
  const normalizedEmail = email.trim().toLowerCase();
  let user;

  if (normalizedEmail === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    const users = readUsers();
    const userIndex = users.findIndex((account) => account.email === ADMIN_EMAIL);
    const passwordSalt = encodeHex(window.crypto.getRandomValues(new Uint8Array(16)));
    const passwordHash = await hashPassword(ADMIN_PASSWORD, passwordSalt);
    user = userIndex === -1
      ? {
          id: window.crypto.randomUUID(),
          name: "Optiora Admin",
          organizationName: "",
          organizationAddress: "",
          mobileNumber: "",
          email: ADMIN_EMAIL,
          passwordSalt,
          passwordHash,
          role: "admin",
          createdAt: new Date().toISOString(),
        }
      : {
          ...users[userIndex],
          passwordSalt,
          passwordHash,
          role: "admin",
        };
    if (userIndex === -1) {
      users.push(user);
    } else {
      users[userIndex] = user;
    }
    writeUsers(users);
  } else {
    user = readUsers().find((account) => account.email === normalizedEmail);

    if (!user || (await hashPassword(password, user.passwordSalt)) !== user.passwordHash) {
      throw new Error("Email or password is incorrect.");
    }
  }

  setSession(user.id);
  const { passwordHash, passwordSalt, ...safeUser } = user;
  return safeUser;
}

export function updateAccount(id, changes) {
  const users = readUsers();
  const userIndex = users.findIndex((user) => user.id === id);

  if (userIndex === -1) {
    throw new Error("This account no longer exists.");
  }

  const email = changes.email.trim().toLowerCase();
  if (users.some((user) => user.id !== id && user.email === email)) {
    throw new Error("Another account already uses this email.");
  }

  const updatedUser = {
    ...users[userIndex],
    name: changes.name.trim(),
    email,
    organizationName: changes.organizationName.trim(),
    organizationAddress: changes.organizationAddress.trim(),
    mobileNumber: changes.mobileNumber.trim(),
    role: changes.role,
  };
  const updatedUsers = [...users];
  updatedUsers[userIndex] = updatedUser;

  if (
    users[userIndex].role === "admin" &&
    updatedUser.role !== "admin" &&
    !updatedUsers.some((user) => user.role === "admin")
  ) {
    throw new Error("At least one admin account must remain.");
  }

  writeUsers(updatedUsers);
}

export function deleteAccount(id) {
  const users = readUsers();
  const user = users.find((account) => account.id === id);

  if (!user) {
    throw new Error("This account no longer exists.");
  }

  if (user.role === "admin" && users.filter((account) => account.role === "admin").length === 1) {
    throw new Error("The last admin account cannot be deleted.");
  }

  writeUsers(users.filter((account) => account.id !== id));
}
