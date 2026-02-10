import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ExperienceCreateDto, ExperienceUpdateDto, ExperienceResponseDto } from '../models/experience.models';
import { environment } from '../../../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class ExperienceService {
    private apiUrl = `${environment.apiUrl}/experiences`;

    constructor(private http: HttpClient) { }

    getAll(): Observable<ExperienceResponseDto[]> {
        return this.http.get<ExperienceResponseDto[]>(this.apiUrl);
    }

    getById(id: number): Observable<ExperienceResponseDto> {
        return this.http.get<ExperienceResponseDto>(`${this.apiUrl}/${id}`);
    }

    create(data: ExperienceCreateDto): Observable<ExperienceResponseDto> {
        return this.http.post<ExperienceResponseDto>(this.apiUrl, data);
    }

    update(id: number, data: ExperienceUpdateDto): Observable<void> {
        return this.http.put<void>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
