import { Component, signal, inject } from '@angular/core';
import {
  ReactiveFormsModule,
  Validators,
  NonNullableFormBuilder,
  FormGroup,
  FormControl,
} from '@angular/forms';
import { CommonModule } from '@angular/common';

type ContactForm = FormGroup<{
  name: FormControl<string>;
  email: FormControl<string>;
  message: FormControl<string>;
}>;

@Component({
  selector: 'app-form-page',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  template: `
    <section>
      <h1>Contact / Feedback</h1>
      <p class="muted">Demo reactive form with validation.</p>

      <form [formGroup]="form" (ngSubmit)="onSubmit()" novalidate class="form">
        <label>
          Name
          <input formControlName="name" type="text" placeholder="Your name"/>
          <span class="err" *ngIf="submitted() && nameCtrl.hasError('required')">Name is required.</span>
          <span class="err" *ngIf="submitted() && nameCtrl.hasError('minlength')">Min 2 characters.</span>
        </label>

        <label>
          Email
          <input formControlName="email" type="email" placeholder="you@example.com"/>
          <span class="err" *ngIf="submitted() && emailCtrl.hasError('required')">Email is required.</span>
          <span class="err" *ngIf="submitted() && emailCtrl.hasError('email')">Enter a valid email.</span>
        </label>

        <label>
          Message
          <textarea formControlName="message" rows="5" placeholder="Say hello…"></textarea>
          <span class="err" *ngIf="submitted() && messageCtrl.hasError('required')">Message is required.</span>
          <span class="err" *ngIf="submitted() && messageCtrl.hasError('minlength')">Min 10 characters.</span>
        </label>

        <button class="btn" type="submit">Submit</button>
      </form>

      <div *ngIf="success()" class="success">
        ✅ Thanks {{ fv.name }}! Your (mock) submission was accepted.
      </div>

      <pre class="preview" *ngIf="submitted()">Form value: {{ fv | json }}</pre>
    </section>
  `,
  styles: [`
    h1 { font-size:1.5rem; margin-bottom:0.25rem; }
    .muted { color:#6b7280; margin-bottom:1rem; }
    .form { display:grid; gap:1rem; max-width:540px; }
    label { display:grid; gap:0.4rem; }
    input, textarea { padding:0.55rem 0.7rem; border:1px solid #d1d5db; border-radius:0.5rem; font: inherit; }
    .btn { width:max-content; border:1px solid #d1d5db; padding:0.5rem 0.9rem; border-radius:0.5rem; background:#111827; color:#fff; }
    .err { color:#b91c1c; font-size:0.85rem; }
    .success { margin-top:1rem; color:#065f46; background:#ecfdf5; border:1px solid #a7f3d0; padding:0.75rem; border-radius:0.5rem; }
    .preview { margin-top:1rem; background:#f9fafb; border:1px solid #e5e7eb; padding:0.75rem; border-radius:0.5rem; }
  `]
})
export class FormPageComponent {
  private fb = inject(NonNullableFormBuilder);

  submitted = signal(false);
  success = signal(false);

  form: ContactForm = this.fb.group({
    name: this.fb.control('', { validators: [Validators.required, Validators.minLength(2)] }),
    email: this.fb.control('', { validators: [Validators.required, Validators.email] }),
    message: this.fb.control('', { validators: [Validators.required, Validators.minLength(10)] }),
  });

  // Typed shortcuts for template (avoid index signature warnings)
  get nameCtrl() { return this.form.controls['name']; }
  get emailCtrl() { return this.form.controls['email']; }
  get messageCtrl() { return this.form.controls['message']; }

  // Typed snapshot for display
  get fv() { return this.form.getRawValue(); }

  onSubmit() {
    this.submitted.set(true);
    this.success.set(false);
    if (this.form.invalid) return;
    this.success.set(true);
    this.form.reset();
    this.submitted.set(false);
  }
}
