import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { LoginResponse } from '../../models/login-response';
import { AuthService } from '../auth';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit, OnDestroy {
  private authService: AuthService = inject(AuthService);
  private router: Router = inject(Router);
  private activatedRoute: ActivatedRoute = inject(ActivatedRoute);
  private formBuilder: FormBuilder = inject(FormBuilder);
  private subscription: Subscription = new Subscription();

  loginForm: FormGroup = this.formBuilder.group({
    username: [''],
    password: [''],
  });
  returnUrl: string = '/';
  errorMessage: string = '';

  ngOnInit(): void {
    this.returnUrl = this.activatedRoute.snapshot.queryParams['returnUrl'] || '/';
  }

  onLogin(): void {
    this.subscription.add(
      this.authService.login(this.loginForm.value.username, this.loginForm.value.password).subscribe({
        next: (response: LoginResponse) => {
          localStorage.setItem('token', response.key);
          this.loginForm.reset();
          this.router.navigateByUrl(this.returnUrl);
        },
        error: (err: HttpErrorResponse) => {
          this.errorMessage = 'Login non riuscito';
          console.error(`Login error: ${err.status} - ${err.message}`);
        },
      }),
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
