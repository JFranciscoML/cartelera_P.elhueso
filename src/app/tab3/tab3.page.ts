import { Component, OnInit } from '@angular/core';
import { MovieService } from '../movie.service';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: false,
})
export class Tab3Page implements OnInit {

  categorizedMovies: { [key: string]: any[] } = {};
  categories = ['Accion', 'Terror', 'Suspenso', 'Comedia', 'Drama', 'SciFi'];
  expandedCategories: { [key: string]: boolean } = {};
  categorySearchTerms: { [key: string]: string } = {
    'Accion': 'action',
    'Terror': 'horror',
    'Suspenso': 'thriller',
    'Comedia': 'comedy',
    'Drama': 'drama',
    'SciFi': 'scifi'
  };

  constructor(private movieService: MovieService) {}

  ngOnInit() {
    this.loadCategories();
    this.initializeExpandedCategories();
  }

  initializeExpandedCategories() {
    this.categories.forEach(category => {
      this.expandedCategories[category] = false;
    });
  }

  loadCategories() {
    this.categories.forEach(category => {
      this.movieService.searchMovies(this.categorySearchTerms[category]).subscribe(
        (data: any) => {
          this.categorizedMovies[category] = (data.description || data).slice(0, 20);
        },
        (error) => {
          console.error(`Error fetching ${category} movies:`, error);
          this.categorizedMovies[category] = [];
        }
      );
    });
  }

  toggleCategory(category: string) {
    this.expandedCategories[category] = !this.expandedCategories[category];
  }

}
