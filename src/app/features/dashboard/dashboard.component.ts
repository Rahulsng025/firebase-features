import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TodoService } from '../../todo.service';
import { Observable } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { Todo } from '../../todo.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {

  newTodo: string = '';
  todos$: Observable<Todo[]>;
  editingId: string | null = null;
  editText: string = '';

  constructor(private todoService: TodoService) {
    this.todos$ = this.todoService.getTodos();
  }

  addTodo() {
    if (!this.newTodo.trim()) return; 
    this.todoService.addTodo(this.newTodo);
    this.newTodo = '';
  }

  deleteTodo(id: string) {
    this.todoService.deleteTodo(id);
  }

  startEdit(todo: Todo) {
    this.editingId = todo.id || null;
    this.editText = todo.title;
  }

  cancelEdit() {
    this.editingId = null;
    this.editText = '';
  }

  saveEdit(todo: Todo) {
    if (!this.editText.trim()) return;
    if (!todo.id) return;
    this.todoService.updateTodo(todo.id, { title: this.editText });
    this.cancelEdit();
  }

}
