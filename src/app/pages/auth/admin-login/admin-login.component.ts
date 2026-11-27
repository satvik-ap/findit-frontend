import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './admin-login.component.html',
  styleUrl: '../login/login.component.scss'
})
export class AdminLoginComponent {
  errorMessage = '';
  isSubmitting = false;

  adminForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit(): void {
    if (this.adminForm.invalid) {
      this.adminForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';

    const { email, password } = this.adminForm.getRawValue();
    this.authService.login({ email: email!.trim(), password: password! }).subscribe({
      next: (res) => {
        if (res.role?.toLowerCase() !== 'admin') {
          this.authService.logout();
          this.errorMessage = 'Access denied. Administrator account required.';
          this.isSubmitting = false;
          return;
        }
        this.router.navigate(['/admin']);
      },
      error: (err) => {
        this.errorMessage =
          err?.error?.error || err?.error?.message || 'Invalid administrator credentials.';
        this.isSubmitting = false;
      }
    });
  }
}
