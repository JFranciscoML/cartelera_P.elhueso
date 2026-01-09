import { Component, OnInit } from '@angular/core';
import { MovieService } from '../movie.service';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: false,
})
export class Tab2Page implements OnInit {

  movies: any[] = [];

  constructor(private movieService: MovieService) {}

  ngOnInit() {
    this.loadBestMovies();
  }

  loadBestMovies() {
    this.movieService.searchMovies('best').subscribe(
      (data: any) => {
        let allMovies = data.description || data;
        this.movies = allMovies.sort((a: any, b: any) => (a['#RANK'] || 9999) - (b['#RANK'] || 9999)).slice(0, 20);
      },
      (error) => {
        console.error('Error fetching movies:', error);
      }
    );
  }

}
