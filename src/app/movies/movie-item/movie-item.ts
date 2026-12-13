import { Component, EventEmitter, input, InputSignal, Output } from '@angular/core';
import { Movie } from '../../models/movie';

@Component({
  selector: 'app-movie-item',
  imports: [],
  templateUrl: './movie-item.html',
  styleUrl: './movie-item.css',
})
export class MovieItem {
  movie: InputSignal<Movie> = input.required();
  @Output() deleteEvent: EventEmitter<void> = new EventEmitter();

  emitDeleteEvent(): void {
    this.deleteEvent.emit();
  }
}
