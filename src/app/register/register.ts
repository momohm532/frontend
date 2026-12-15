import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: '../login/login.css'
})
export class Register {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);

  message = signal('');
  success = signal(false);

  form = this.fb.nonNullable.group({
    nom: ['', Validators.required],
    prenom: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    username: ['', Validators.required],
    password: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(72)]]
  });

  submit() {
    if (this.form.invalid) return;

    this.auth.register(this.form.getRawValue()).subscribe({
      next: () => {
        this.success.set(true);
        this.message.set('Compte créé ! Vous pouvez vous connecter.');
        this.form.reset();
      },
      error: err => {
        this.success.set(false);
        this.message.set(err.status === 409
          ? err.error?.message
          : "L'inscription a échoué");
      }
    });
  }
}