import { collection, addDoc, doc, setDoc } from 'firebase/firestore';
import { db } from './firebase';

export interface CardData {
  id: string;
  imageUrl: string;
  qrImageUrl: string;
  qrUrl: string;
  createdAt: Date;
}

export async function saveCardToFirestore(cardData: CardData): Promise<void> {
  const cardRef = doc(db, 'cards', cardData.id);
  await setDoc(cardRef, {
    ...cardData,
    createdAt: new Date(),
  });
}

