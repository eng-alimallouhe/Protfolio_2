import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProjectCreateDto, ProjectUpdateDto, ProjectResponseDto } from '../models/project.models';
import { environment } from '../../../../environments/environment';


@Injectable({
    providedIn: 'root'
})
export class ProjectService {
    private apiUrl = `${environment.apiUrl}/projects`;

    constructor(private http: HttpClient) { }

    getAll(): Observable<ProjectResponseDto[]> {
        return this.http.get<ProjectResponseDto[]>(this.apiUrl);
    }

    getById(id: number): Observable<ProjectResponseDto> {
        return this.http.get<ProjectResponseDto>(`${this.apiUrl}/${id}`);
    }

    create(data: ProjectCreateDto): Observable<ProjectResponseDto> {
        return this.http.post<ProjectResponseDto>(this.apiUrl, data);
    }

    update(id: number, data: ProjectUpdateDto): Observable<void> {
        return this.http.put<void>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
