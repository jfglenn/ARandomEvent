import { db } from '@/firebase.js'
import { 
  doc, 
  getDoc, 
  collection, 
  query, 
  where, 
  limit, 
  getDocs,
  updateDoc,
  writeBatch
} from 'firebase/firestore'
import { GUESTS } from './Guests';

export const api = {
  async getGuests() {
    try {
      const allGuests = await getDocs(collection(db, "Guests"));
      const guestData = [];
      allGuests.forEach((doc) => {
        guestData.push({
          id: doc.id,
          ...doc.data()
        });
      });
      return guestData;
    } catch (error) {
      console.error('Error getting guests:', error);
      throw error;
    }
  },

  async updateGuest(userId, updates) {
    try {
      const docRef = doc(db, 'Guests', userId);
      await updateDoc(docRef, updates);
      console.log('User updated successfully');
    } catch (error) {
      console.error('Error updating user:', error);
      throw error;
    }
  },
   async getGuestByRsvpCode(rsvpCode) {
    try {
      console.log('=== DEBUG INFO ===');
console.log('Origin:', window.location.origin);
console.log('Hostname:', window.location.hostname);
console.log('Port:', window.location.port);
console.log('Protocol:', window.location.protocol);
console.log('Full URL:', window.location.href);

      console.log("Searching for RSVP code:", rsvpCode);
      
      const guestsRef = collection(db, "Guests");
      const q = query(guestsRef, where("rsvpCode", "==", rsvpCode), limit(1));
      const querySnapshot = await getDocs(q);

      console.log("Query executed. Empty?", querySnapshot.empty);
      console.log("Number of docs found:", querySnapshot.size);

      if (querySnapshot.empty) {
        console.log("No guest found with RSVP code:", rsvpCode);
        return null;
      }

      const docSnap = querySnapshot.docs[0]; // Get the first (and only) document
      console.log("Found guest:", docSnap.data());
      
      return {
        id: docSnap.id,
        info: docSnap.data()
      };
    } catch (error) {
      console.error('Error fetching guest by RSVP code:', error);
      throw error;
    }
  },
  async getGuestById(id) {
    try {
      const docRef = doc(db, "Guests", id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        console.log("Document data:", docSnap.data());
        return {
          id: docSnap.id,
          ...docSnap.data()
        };
      } else {
        console.log("No such document!");
        return null;
      }
    } catch (error) {
      console.error('Error getting guest:', error);
      throw error;
    }
  },
  async uploadGuests() {
    
    const batch = writeBatch(db);

    GUESTS.data.forEach(d => {
      const { id, ...data } = d; // remove id from the data
      const ref = doc(db, "Guests", id); // custom ID here
      batch.set(ref, data);
    });

    await batch.commit();
    console.log("Bulk insert complete!");
  }
}