import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LoginRequestDto, AuthResponseDto } from '../models/auth.models';
import { environment } from '../../../../environments/environment';

import { Router } from '@angular/router';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private apiUrl = `${environment.apiUrl}/auth`;

    constructor(private http: HttpClient, private router: Router) { }

    login(request: LoginRequestDto): Observable<AuthResponseDto> {
        return this.http.post<AuthResponseDto>(`${this.apiUrl}/login`, request);
    }

    // Token management helper methods (can be expanded later)
    saveToken(token: string): void {
        localStorage.setItem('auth_token', token);
    }

    getToken(): string | null {
        return localStorage.getItem('auth_token');
    }

    logout(): void {
        localStorage.removeItem('auth_token');
        this.router.navigate(['/login']);
    }

    isAuthenticated(): boolean {
        return !!this.getToken();
    }
}
