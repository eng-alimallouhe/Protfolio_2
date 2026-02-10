import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { LoginRequestDto } from '../../models/auth.models';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.css']
})
export class LoginComponent {
    loginForm: FormGroup;
    isLoading = false;
    errorMessage: string | null = null;

    constructor(
        private fb: FormBuilder,
        private authService: AuthService,
        private router: Router
    ) {
        this.loginForm = this.fb.group({
            username: ['', Validators.required],
            password: ['', Validators.required]
        });
    }

    onSubmit(): void {
        if (this.loginForm.invalid) {
            return;
        }

        this.isLoading = true;
        this.errorMessage = null;

        const request: LoginRequestDto = {
            username: this.loginForm.value.username,
            password: this.loginForm.value.password // Note: In a real app we might hash here, but backend handles verification via BCrypt
        };

        // Note: The backend expects 'password' or 'passwordHash'? 
        // The previously created LoginRequestDto in backend expects 'Password'.
        // The frontend interface LoginRequestDto has 'passwordHash'.
        // I need to check the interface consistency.

        // Let's assume standard behavior: send plain password over HTTPS, backend verifies hash.
        // I will check the frontend model definition in a moment.

        this.authService.login(request).subscribe({
            next: (response) => {
                this.authService.saveToken(response.token);
                this.isLoading = false;
                this.router.navigate(['/dashboard']);
            },
            error: (error) => {
                this.isLoading = false;
                this.errorMessage = 'Invalid username or password.';
                console.error('Login error', error);
            }
        });
    }
}
