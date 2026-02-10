import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { EducationCreateDto, EducationUpdateDto, EducationResponseDto } from '../models/education.models';
import { environment } from '../../../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class EducationService {
    private apiUrl = `${environment.apiUrl}/educations`;

    constructor(private http: HttpClient) { }

    getAll(): Observable<EducationResponseDto[]> {
        return this.http.get<EducationResponseDto[]>(this.apiUrl);
    }

    getById(id: number): Observable<EducationResponseDto> {
        return this.http.get<EducationResponseDto>(`${this.apiUrl}/${id}`);
    }

    create(data: EducationCreateDto): Observable<EducationResponseDto> {
        return this.http.post<EducationResponseDto>(this.apiUrl, data);
    }

    update(id: number, data: EducationUpdateDto): Observable<void> {
        return this.http.put<void>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
