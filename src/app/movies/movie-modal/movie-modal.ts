import { Component, EventEmitter, inject, input, InputSignal, Output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Channel } from '../../models/channel';
import { Movie } from '../../models/movie';

@Component({
  selector: 'app-movie-modal',
  imports: [ReactiveFormsModule],
  templateUrl: './movie-modal.html',
  styleUrl: './movie-modal.css',
})
export class MovieModal {
  channelList: InputSignal<Channel[]> = input.required();
  @Output() addMovieEvent: EventEmitter<Movie> = new EventEmitter();
  private formBuilder: FormBuilder = inject(FormBuilder);

  addMovieForm: FormGroup = this.formBuilder.group({
    title: ['', Validators.required],
    subtitle: [''],
    director: ['', Validators.required],
    description: ['', Validators.required],
    streaming_channel: [null],
  });

  onSubmit(): void {
    this.addMovieEvent.emit(this.addMovieForm.value);
    this.addMovieForm.reset();
  }
}
