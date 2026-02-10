import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LanguageCreateDto, LanguageUpdateDto, LanguageResponseDto } from '../models/language.models';
import { environment } from '../../../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class LanguageService {
    private apiUrl = `${environment.apiUrl}/languages`;

    constructor(private http: HttpClient) { }

    getAll(): Observable<LanguageResponseDto[]> {
        return this.http.get<LanguageResponseDto[]>(this.apiUrl);
    }

    getById(id: number): Observable<LanguageResponseDto> {
        return this.http.get<LanguageResponseDto>(`${this.apiUrl}/${id}`);
    }

    create(data: LanguageCreateDto): Observable<LanguageResponseDto> {
        return this.http.post<LanguageResponseDto>(this.apiUrl, data);
    }

    update(id: number, data: LanguageUpdateDto): Observable<void> {
        return this.http.put<void>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
