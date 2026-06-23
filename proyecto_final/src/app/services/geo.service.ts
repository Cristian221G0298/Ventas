import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface GeoResult {
  lat: string;
  lon: string;
  display_name: string;
}

@Injectable({ providedIn: 'root' })
export class GeoService {
  private nominatimUrl = 'https://nominatim.openstreetmap.org/search';

  constructor(private http: HttpClient) {}

  buscar(query: string): Observable<GeoResult[]> {
    return this.http.get<GeoResult[]>(this.nominatimUrl, {
      params: { q: query, format: 'json', limit: '5' },
    });
  }
}
