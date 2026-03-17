import { Injectable } from '@angular/core';
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, addDoc, updateDoc, deleteDoc, doc, onSnapshot } from 'firebase/firestore';
import { Observable } from 'rxjs';
import { Producto } from '../../models/producto.model';
import { environment } from '../../environments/environment';

const app = initializeApp(environment.firebaseConfig);
const db = getFirestore(app);

@Injectable({ providedIn: 'root' })
export class ProductoService {

  getProductos(): Observable<Producto[]> {
    return new Observable(observer => {
      const unsub = onSnapshot(collection(db, 'productos'), snapshot => {
        const productos = snapshot.docs.map(d => ({
          id: d.id,
          ...d.data()
        })) as Producto[];
        observer.next(productos);
      }, error => observer.error(error));

      return () => unsub();
    });
  }

  addProducto(p: Producto) {
    return addDoc(collection(db, 'productos'), p);
  }

  updateProducto(id: string, p: Partial<Producto>) {
    return updateDoc(doc(db, 'productos', id), p);
  }

  deleteProducto(id: string) {
    return deleteDoc(doc(db, 'productos', id));
  }
}
