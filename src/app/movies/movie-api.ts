import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Channel } from '../models/channel';
import { Movie } from '../models/movie';

@Injectable({
  providedIn: 'root',
})
export class MovieApi {
  private http: HttpClient = inject(HttpClient);
  readonly BASE_API_URL: string = 'http://localhost:8000/api/v1';
  readonly MOVIE_API_URL: string = `${this.BASE_API_URL}/movies`;
  readonly CHANNEL_API_URL: string = `${this.BASE_API_URL}/streaming-channels`;

  getChannelList(): Observable<Channel[]> {
    return this.http.get<Channel[]>(`${this.CHANNEL_API_URL}/`);
  }

  getMovieList(): Observable<Movie[]> {
    return this.http.get<Movie[]>(`${this.MOVIE_API_URL}/`);
  }

  createMovie(movie: Movie): Observable<Movie> {
    return this.http.post<Movie>(`${this.MOVIE_API_URL}/`, movie);
  }

  deleteMovie(movieId: number): Observable<void> {
    return this.http.delete<void>(`${this.MOVIE_API_URL}/${movieId}/`);
  }
}
