// Backend initialization and main entry point

import * as admin from 'firebase-admin';
import { getFirebaseAdminConfig } from './core/config/firebase';
import { FirebaseRealtimeDBAdapter } from './infrastructure/persistence/firebase-rtdb.adapter';


let adminApp: admin.app.App | null = null;


export async function initializeBackend() {
  if (adminApp) return;

  const config = getFirebaseAdminConfig();

  adminApp = admin.initializeApp({
    credential: admin.credential.cert({
      projectId: config.projectId,
      clientEmail: config.clientEmail,
      privateKey: config.privateKey,
    }),
    databaseURL: config.databaseURL,
  });

  const database = admin.database(adminApp);
  const dbAdapter = new FirebaseRealtimeDBAdapter(database);

 
  console.log('✅ Backend initialized with Firebase');
}


export async function shutdownBackend() {
  if (adminApp) {
    await adminApp.delete();
    adminApp = null;
    console.log('✅ Backend shutdown complete');
  }
}

