import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../auth.service';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {

  email: string = '';
  password: string = '';

  constructor(private authService: AuthService, private router: Router) {}

  register(){
    if(!this.email?.trim()){
      alert('Please enter a valid email address.');
      return;
    }
    this.authService.register(this.email, this.password).then(() => {
      this.router.navigate(['/login']);
    })
    .catch(error => {
      console.error('Error registering user:', error);
      alert('Registration failed. Please try again.');
    });
  }

}
