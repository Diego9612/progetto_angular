import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnDestroy, OnInit, signal, WritableSignal } from '@angular/core';
import { Subscription } from 'rxjs';
import { Movie } from '../../models/movie';
import { MovieApi } from '../movie-api';
import { MovieItem } from '../movie-item/movie-item';

@Component({
  selector: 'app-movie-list',
  imports: [MovieItem],
  templateUrl: './movie-list.html',
  styleUrl: './movie-list.css',
})
export class MovieList implements OnInit, OnDestroy {
  movieList: WritableSignal<Movie[]> = signal([]);
  private api: MovieApi = inject(MovieApi);
  private subscription: Subscription = new Subscription();

  ngOnInit(): void {
    this.loadMovies();
  }

  loadMovies(): void {
    this.subscription.add(
      this.api.getMovieList().subscribe({
        next: (movies: Movie[]) => {
          this.movieList.set(movies);
        },
        error: (err: HttpErrorResponse) => {
          console.error(`Cannot connect to API: ${err.status} - ${err.message}`);
        },
      }),
    );
  }

  deleteMovie(movieId: number): void {
    this.subscription.add(
      this.api.deleteMovie(movieId).subscribe({
        complete: () => {
          this.loadMovies();
        },
        error: (err: HttpErrorResponse) => {
          console.error(`Cannot delete movie: ${err.status} - ${err.message}`);
        },
      }),
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
