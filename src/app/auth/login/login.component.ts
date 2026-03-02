import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  email: string = '';
  password: string = '';

  constructor(private authService: AuthService, private router: Router) {}

  login(){
    if(!this.email?.trim()){
      alert('Please enter a valid email address.');
      return;
    }
    this.authService.login(this.email, this.password).then(() => {
      this.router.navigate(['/dashboard']);
    })
    .catch(error => {
      console.error('Error logging in user:', error);
      alert('Login failed. Please try again.');
    });
  }
}
