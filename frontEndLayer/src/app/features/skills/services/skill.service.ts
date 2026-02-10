import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SkillCreateDto, SkillUpdateDto, SkillResponseDto } from '../models/skill.models';
import { environment } from '../../../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class SkillService {
    private apiUrl = `${environment.apiUrl}/skills`;

    constructor(private http: HttpClient) { }

    getAll(): Observable<SkillResponseDto[]> {
        return this.http.get<SkillResponseDto[]>(this.apiUrl);
    }

    getById(id: number): Observable<SkillResponseDto> {
        return this.http.get<SkillResponseDto>(`${this.apiUrl}/${id}`);
    }

    create(data: SkillCreateDto): Observable<SkillResponseDto> {
        return this.http.post<SkillResponseDto>(this.apiUrl, data);
    }

    update(id: number, data: SkillUpdateDto): Observable<void> {
        return this.http.put<void>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
