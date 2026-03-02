import { Component, inject } from '@angular/core';
import { Database, ref, push, set, onValue  } from '@angular/fire/database';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-realtime',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './realtime.component.html',
  styleUrl: './realtime.component.scss'
})
export class RealtimeComponent {

  db = inject(Database);
  name: string = '';
  users: any[] = [];

  constructor() {
    this.getUsers();
  }

  addUser(){
    const userRef = ref(this.db, 'users');
    push(userRef, {
      name: this.name,
      createdAt: new Date().toISOString()
    });
    this.name = '';
  }

  getUsers(){
    const userRef = ref(this.db, 'users');
    onValue(userRef, (snapshot) => {
      const data = snapshot.val();
      this.users = data ? Object.values(data) : [];
    });
  }

}
