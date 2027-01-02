import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
const app = initializeApp({
    apiKey: 'AIzaSyAsGFIuGoJdh_myUCP-9PSBJgDGspVdXvM',
    authDomain: 'devnarayanphanda-6b821.firebaseapp.com',
    projectId: 'devnarayanphanda-6b821',
    appId: '1:652986389327:web:c02bdd3129253d9eb66b3a',
});
export const db = getFirestore(app);
export const auth = getAuth(app);
