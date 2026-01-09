import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MovieService {

  private baseUrl = 'https://imdb.iamidiotareyoutoo.com';

  constructor(private http: HttpClient) { }

  searchMovies(query: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/search?q=${query}`);
  }

  getMovieDetails(tt: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/search?tt=${tt}`);
  }

  getPoster(id: string, w?: number, h?: number): Observable<any> {
    let params = '';
    if (w) params += `?w=${w}`;
    if (h) params += params ? `&h=${h}` : `?h=${h}`;
    return this.http.get(`${this.baseUrl}/photo/${id}${params}`, { responseType: 'blob' });
  }

  getTrailer(id: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/media/${id}`);
  }

  searchStreaming(query: string, lang: string = 'en_IN'): Observable<any> {
    return this.http.get(`${this.baseUrl}/justwatch?q=${query}&L=${lang}`);
  }
}