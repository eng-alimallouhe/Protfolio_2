import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ServiceResponseDto, ServiceCreateDto, ServiceUpdateDto } from '../models/service.model';
import { environment } from '../../../../environments/environment';
@Injectable({
    providedIn: 'root'
})
export class ServiceService {
    private apiUrl = `${environment.apiUrl}/services`
    
    constructor(private http: HttpClient) { }

    getAll(): Observable<ServiceResponseDto[]> {
        return this.http.get<ServiceResponseDto[]>(this.apiUrl);
    }

    getById(id: number): Observable<ServiceResponseDto> {
        return this.http.get<ServiceResponseDto>(`${this.apiUrl}/${id}`);
    }

    create(service: ServiceCreateDto): Observable<ServiceResponseDto> {
        return this.http.post<ServiceResponseDto>(this.apiUrl, service);
    }

    update(id: number, service: ServiceUpdateDto): Observable<void> {
        return this.http.put<void>(`${this.apiUrl}/${id}`, service);
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
