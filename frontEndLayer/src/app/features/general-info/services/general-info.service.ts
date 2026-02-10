import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { GeneralInfoCreateDto, GeneralInfoUpdateDto, GeneralInfoResponseDto } from '../models/general-info.models';
import { environment } from '../../../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class GeneralInfoService {
    private apiUrl = `${environment.apiUrl}/general-information`;

    constructor(private http: HttpClient) { }

    getAll(): Observable<GeneralInfoResponseDto[]> {
        return this.http.get<GeneralInfoResponseDto[]>(this.apiUrl);
    }

    getById(id: number): Observable<GeneralInfoResponseDto> {
        return this.http.get<GeneralInfoResponseDto>(`${this.apiUrl}/${id}`);
    }

    create(data: GeneralInfoCreateDto): Observable<GeneralInfoResponseDto> {
        return this.http.post<GeneralInfoResponseDto>(this.apiUrl, data);
    }

    update(id: number, data: GeneralInfoUpdateDto): Observable<void> {
        return this.http.put<void>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
