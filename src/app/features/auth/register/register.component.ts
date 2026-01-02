import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  Validators,
  FormGroup,
} from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule,],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss'],
})
export class RegisterComponent {
  form!: FormGroup;
  loading = false;
  error: string | null = null;
    passwordStrength: 'weak' | 'medium' | 'strong' | null = null;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.form = this.fb.group(
      {
        email: ['', [Validators.required, Validators.email]],
        password: [
          '',
          [
            Validators.required,
            Validators.minLength(8),
          ],
        ],
        confirmPassword: ['', Validators.required],
      },
      { validators: this.passwordsMatch }
    );
    this.form.get('password')?.valueChanges.subscribe(value => {
  this.checkPasswordStrength(value || '');
});

  }

  private passwordsMatch(group: FormGroup) {
    const pass = group.get('password')?.value;
    const confirm = group.get('confirmPassword')?.value;
    return pass === confirm ? null : { passwordMismatch: true };
  }

  submit(): void {
  if (this.form.invalid) return;

  if (this.passwordStrength === 'weak') {
    this.error = 'Password too weak';
    return;
  }

  this.loading = true;
  this.error = null;

  const { email, password } = this.form.value;

  this.authService.register({ email, password }).subscribe({
    next: () => {
      this.router.navigate(['/auth/login']);
    },
    error: () => {
      this.error = 'Registration failed. Please try again.';
      this.loading = false;
    },
  });
}




checkPasswordStrength(password: string) {
  let score = 0;

  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (score <= 1) this.passwordStrength = 'weak';
  else if (score === 2 || score === 3) this.passwordStrength = 'medium';
  else this.passwordStrength = 'strong';
}

}
