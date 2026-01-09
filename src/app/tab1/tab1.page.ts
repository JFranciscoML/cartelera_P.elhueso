import { Component, OnInit } from '@angular/core';
import { MovieService } from '../movie.service';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})
export class Tab1Page implements OnInit {

  movies: any[] = [];

  constructor(private movieService: MovieService) {}

  ngOnInit() {
    this.loadEstrenos();
  }

  loadEstrenos() {
    this.movieService.searchMovies('movie').subscribe(
      (data: any) => {
        let allMovies = data.description || data;
        this.movies = allMovies.sort((a: any, b: any) => (b['#YEAR'] || 0) - (a['#YEAR'] || 0));
      },
      (error) => {
        console.error('Error fetching movies:', error);
      }
    );
  }

}
