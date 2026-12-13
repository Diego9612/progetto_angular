import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnDestroy, OnInit, signal, WritableSignal } from '@angular/core';
import { Subscription } from 'rxjs';
import { Channel } from '../../models/channel';
import { Movie } from '../../models/movie';
import { MovieApi } from '../movie-api';
import { MovieItem } from '../movie-item/movie-item';
import { MovieModal } from '../movie-modal/movie-modal';

@Component({
  selector: 'app-movie-list',
  imports: [MovieItem, MovieModal],
  templateUrl: './movie-list.html',
  styleUrl: './movie-list.css',
})
export class MovieList implements OnInit, OnDestroy {
  movieList: WritableSignal<Movie[]> = signal([]);
  channelList: WritableSignal<Channel[]> = signal([]);
  private api: MovieApi = inject(MovieApi);
  private subscription: Subscription = new Subscription();

  ngOnInit(): void {
    this.loadChannels();
    this.loadMovies();
  }

  loadChannels(): void {
    this.subscription.add(
      this.api.getChannelList().subscribe({
        next: (channels: Channel[]) => {
          this.channelList.set(channels);
        },
        error: (err: HttpErrorResponse) => {
          console.error(`Cannot load channels: ${err.status} - ${err.message}`);
        },
      }),
    );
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

  createMovie(movie: Movie): void {
    this.subscription.add(
      this.api.createMovie(movie).subscribe({
        complete: () => {
          this.loadMovies();
        },
        error: (err: HttpErrorResponse) => {
          console.error(`Cannot create movie: ${err.status} - ${err.message}`);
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
