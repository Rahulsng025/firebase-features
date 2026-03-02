import { Component, OnInit } from '@angular/core';
import { Auth, signInWithPhoneNumber, RecaptchaVerifier, ConfirmationResult } from '@angular/fire/auth';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-phone-auth',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './phone-auth.component.html',
  styleUrl: './phone-auth.component.scss'
})
export class PhoneAuthComponent implements OnInit {

  phoneNumber: string = '';
  otp: string = '';
  confirmationResult!: ConfirmationResult;
  recaptchaVerifier!: RecaptchaVerifier;

  constructor(private auth: Auth) {}

  ngOnInit() {
    this.recaptchaVerifier = new RecaptchaVerifier(
    this.auth,
    'recaptcha-container', 
    {
      size: 'normal',
    }
  )
  this.recaptchaVerifier.render();
  }

  sendOTP() {
    signInWithPhoneNumber(this.auth, this.phoneNumber, this.recaptchaVerifier)
  .then((result) => {
    this.confirmationResult = result;
    alert
  })
  .catch((error) => {    console.error('Error during signInWithPhoneNumber', error);
    alert('Failed to send OTP. Please try again.');
  })
  }

  verifyOTP() {
    this.confirmationResult.confirm(this.otp)
      .then((result) => {
        console.log('OTP verified successfully:', result.user);
        alert('OTP verified successfully!');
      })
      .catch((error) => {
        console.error('Error during OTP verification', error);
        alert('Failed to verify OTP. Please try again.');
      });
  }

}
