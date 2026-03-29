import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { MessageService } from 'primeng/api';

@Component({
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.scss']
})
export class SignupComponent implements OnInit {

  signupForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private messageService: MessageService
  ) {}

  ngOnInit() {
    this.signupForm = this.fb.group({
      name: ['', Validators.required],
      address: ['', Validators.required],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.signupForm.valid) {
      const signupSuccess = this.auth.signup(this.signupForm.value);

      if (!signupSuccess) {
        this.messageService.add({
          severity: 'warn',
          summary: 'User Exists',
          detail: 'User already exists'
        });

        return;
      }

      this.messageService.add({
        severity: 'success',
        summary: 'Success',
        detail: 'Signup successful'
      });

      this.signupForm.reset();
    }
  }
}
