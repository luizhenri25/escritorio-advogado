import { useEffect, useState } from 'react';
import {
  getFirestore,
  collection,
  onSnapshot,
  addDoc,
  doc,
  updateDoc,
  deleteDoc
} from 'firebase/firestore';

export function useClients(firebaseApp, appId, user) {
  const db = getFirestore(firebaseApp);
  const [clients, setClients] = useState([]);
  const [loadingClients, setLoadingClients] = useState(true);

  useEffect(() => {
    if (!user) {
      setClients([]);
      setLoadingClients(false);
      return;
    }

    const ref = collection(db, 'artifacts', appId, 'public', 'data', 'clients');

    const unsub = onSnapshot(ref, snap => {
      const data = snap.docs.map(d => ({
        id: d.id,
        ...d.data(),
        categoria_origem: d.data()?.categoria_origem || 'Cliente',
        tipo_processo: d.data()?.tipo_processo || 'Judicial',
        status: d.data()?.status || 'Aberto',
        beneficios: d.data()?.beneficios || []
      }));
      setClients(data);
      setLoadingClients(false);
    });

    return () => unsub();
  }, [db, appId, user]);

  const addClient = (data) =>
    addDoc(collection(db, 'artifacts', appId, 'public', 'data', 'clients'), data);

  const updateClient = (id, data) =>
    updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'clients', id), data);

  const deleteClient = (id) =>
    deleteDoc(doc(db, 'artifacts', appId, 'public', 'data', 'clients', id));

  return {
    clients,
    loadingClients,
    addClient,
    updateClient,
    deleteClient
  };
}