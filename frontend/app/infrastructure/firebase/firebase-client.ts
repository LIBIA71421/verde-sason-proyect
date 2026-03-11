import { initializeApp, getApps } from 'firebase/app';
import { getDatabase } from 'firebase/database';
import { environment } from '../../../environments/environment';

const app = getApps().length ? getApps()[0] : initializeApp(environment.firebase);

export const firebaseDatabase = getDatabase(app, environment.firebase.databaseURL);
