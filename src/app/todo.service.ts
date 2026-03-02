import { Injectable } from '@angular/core';
import { Firestore, collection, collectionData, doc, addDoc, deleteDoc, updateDoc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { Todo } from './todo.model';

@Injectable({
  providedIn: 'root'
})
export class TodoService {

  constructor(private firestore: Firestore) { }

  addTodo(title: string){
    const todoRef = collection(this.firestore, 'todos');
    return addDoc(todoRef, { 
      title: title,
      completed: false,
      createdAt: new Date()
    });
  }

  getTodos(): Observable<Todo[]> {
    const todoRef = collection(this.firestore, 'todos');
    return collectionData(todoRef, { idField: 'id' }) as Observable<Todo[]>;
  }

  deleteTodo(id: string){
    const todoDocRef = doc(this.firestore, `todos/${id}`);
    return deleteDoc(todoDocRef);
  }

  updateTodo(id: string, data: Partial<Todo>){
    const todoDocRef = doc(this.firestore, `todos/${id}`);
    return updateDoc(todoDocRef, data);
  }
}