"use client";

export type OnyxSession = {
  isAuthed: boolean;
  userName: string;
};

const KEY_AUTHS = "onyx_isAuthed";
const KEY_NAME = "onyx_userName";

export function readSession(): OnyxSession {
  if (typeof window === "undefined") return { isAuthed: false, userName: "Neural" };

  const rawAuthed = window.sessionStorage.getItem(KEY_AUTHS);
  const rawName = window.sessionStorage.getItem(KEY_NAME);

  return {
    isAuthed: rawAuthed === "1",
    userName: rawName || "Neural",
  };
}

export function writeAuthedSession(userName: string) {
  if (typeof window === "undefined") return;
  window.sessionStorage.setItem(KEY_AUTHS, "1");
  window.sessionStorage.setItem(KEY_NAME, userName || "Neural");
}

export function clearSession() {
  if (typeof window === "undefined") return;
  window.sessionStorage.removeItem(KEY_AUTHS);
  window.sessionStorage.removeItem(KEY_NAME);
}

