import crypto from "crypto";

// type SessionData = {
//   userId: string;
//   publicKey: string;
//   privateKey: string;
//   expiry: number;
// };

const sessionStore = new Map();

export const createSession = (data, ttlMinutes = 30) => {
  const token = crypto.randomBytes(32).toString("hex");
  const expiry = Date.now() + ttlMinutes * 60 * 1000;
  sessionStore.set(token, { ...data, expiry });
  return token;
};

export const getSession = (token) => {
  const session = sessionStore.get(token);
  if (!session) return null;
  if (Date.now() > session.expiry) {
    sessionStore.delete(token);
    return null;
  }
  return session;
};

export const getSessionTokenFromEmail= (email) => {
  let token;
  Object.entries(sessionStore).forEach(([key, value]) => {
    if(value.userInfo.email == email){
      token = key;
    }
  })
  return token;
};

export const deleteSession = (token) => {
  sessionStore.delete(token);
};
