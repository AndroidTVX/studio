
import { db } from './firebase';
import { collection, addDoc, query, onSnapshot, orderBy, serverTimestamp } from 'firebase/firestore';
import type { Message, MessageData } from './types';

const MESSAGES_COLLECTION = 'messages';

export const sendMessage = async (message: Omit<MessageData, 'timestamp'>) => {
  try {
    await addDoc(collection(db, MESSAGES_COLLECTION), {
      ...message,
      timestamp: serverTimestamp(),
    });
  } catch (error) {
    console.error("Error sending message: ", error);
  }
};

export const getMessages = (callback: (messages: Message[]) => void) => {
  const q = query(collection(db, MESSAGES_COLLECTION), orderBy('timestamp', 'asc'));

  const unsubscribe = onSnapshot(q, (querySnapshot) => {
    const messages: Message[] = [];
    querySnapshot.forEach((doc) => {
      const data = doc.data() as MessageData;
      messages.push({
        id: doc.id,
        ...data,
        isCurrentUser: false // This will be determined in the component
      });
    });
    callback(messages);
  });

  return unsubscribe;
};
