import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CertificateCreateDto, CertificateUpdateDto, CertificateResponseDto } from '../models/certificate.models';
import { environment } from '../../../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class CertificateService {
    private apiUrl = `${environment.apiUrl}/certificates`;

    constructor(private http: HttpClient) { }

    getAll(): Observable<CertificateResponseDto[]> {
        return this.http.get<CertificateResponseDto[]>(this.apiUrl);
    }

    getById(id: number): Observable<CertificateResponseDto> {
        return this.http.get<CertificateResponseDto>(`${this.apiUrl}/${id}`);
    }

    create(data: CertificateCreateDto): Observable<CertificateResponseDto> {
        return this.http.post<CertificateResponseDto>(this.apiUrl, data);
    }

    update(id: number, data: CertificateUpdateDto): Observable<void> {
        return this.http.put<void>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
