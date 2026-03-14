import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { MissingControlsPayload } from '../models/asvs.model';
import { Observable, of, delay } from 'rxjs';

export interface RecommendationResponse {
    recommendations: string[];
}

@Injectable({
    providedIn: 'root'
})
export class ApiService {
    constructor(private http: HttpClient) { }

    analyzeCompliance(payload: MissingControlsPayload): Observable<RecommendationResponse> {

        const recommendations = payload.missing_controls.map(item => {
            return `For [${item.id}] ${item.title} (${item.level}): consider implementing standardized security testing and reviewing the ASVS documentation for specific implementation details.`;
        });

        if (payload.missing_controls.length === 0) {
            recommendations.push("Great job! No missing controls found for the selected level.");
        }

        return of({ recommendations }).pipe(delay(800));
    }
}
