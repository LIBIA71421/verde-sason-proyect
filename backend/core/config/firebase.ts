// Backend Firebase Admin SDK initialization
// This file initializes the Firebase Admin SDK for backend operations

import 'dotenv/config';

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      FIREBASE_PROJECT_ID: string;
      FIREBASE_CLIENT_EMAIL: string;
      FIREBASE_PRIVATE_KEY: string;
      FIREBASE_DATABASE_URL: string;
    }
  }
}

interface FirebaseAdminConfig {
  projectId: string;
  clientEmail: string;
  privateKey: string;
  databaseURL: string;
}

export function getFirebaseAdminConfig(): FirebaseAdminConfig {
  const {
    FIREBASE_PROJECT_ID,
    FIREBASE_CLIENT_EMAIL,
    FIREBASE_PRIVATE_KEY,
    FIREBASE_DATABASE_URL,
  } = process.env;

  if (!FIREBASE_PROJECT_ID) {
    throw new Error('Missing required env var: FIREBASE_PROJECT_ID');
  }
  if (!FIREBASE_CLIENT_EMAIL) {
    throw new Error('Missing required env var: FIREBASE_CLIENT_EMAIL');
  }
  if (!FIREBASE_PRIVATE_KEY) {
    throw new Error('Missing required env var: FIREBASE_PRIVATE_KEY');
  }
  if (!FIREBASE_DATABASE_URL) {
    throw new Error('Missing required env var: FIREBASE_DATABASE_URL');
  }

  return {
    projectId: FIREBASE_PROJECT_ID,
    clientEmail: FIREBASE_CLIENT_EMAIL,
    // Convert escaped newlines from .env format to actual newlines
    privateKey: FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
    databaseURL: FIREBASE_DATABASE_URL,
  };
}

