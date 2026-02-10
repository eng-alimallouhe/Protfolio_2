import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { DashboardStats } from '../models/dashboard-stats.model';

@Injectable({
    providedIn: 'root'
})
export class DashboardService {
    private apiUrl = `${environment.apiUrl}/Dashboard/stats`;

    constructor(private http: HttpClient) { }

    getDashboardStats(): Observable<DashboardStats> {
        // Note: The AuthInterceptor (if implemented as typical in Angular apps) should handle adding the Authorization header.
        // However, if not, we assume standard HttpClient usage where interceptors or manual headers are used.
        // Based on prompt "Handle authorization headers (JWT)", I'll rely on global interceptor if it exists, 
        // but if I need to be explicit I would add headers here. 
        // Usually cleaner to assume interceptor. Let's check interceptors folder next.
        return this.http.get<DashboardStats>(this.apiUrl);
    }
}
