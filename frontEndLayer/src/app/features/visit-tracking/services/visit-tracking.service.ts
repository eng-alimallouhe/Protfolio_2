import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class VisitTrackingService {
  private apiUrl = `${environment.apiUrl}/visits/track`;

  constructor(private http: HttpClient) { }

  trackVisit(): void {
    // Fire and forget call to track visit
    this.http.post(this.apiUrl, {})
      .pipe(
        catchError(err => {
          // Run silently, do not disturb user if tracking fails
          return of(null);
        })
      )
      .subscribe();
  }
}
