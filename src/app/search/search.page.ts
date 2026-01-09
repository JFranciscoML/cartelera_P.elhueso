import { Component, OnInit } from '@angular/core';
import { MovieService } from '../movie.service';

@Component({
  selector: 'app-search',
  templateUrl: 'search.page.html',
  styleUrls: ['search.page.scss'],
  standalone: false,
})
export class SearchPage implements OnInit {

  searchQuery: string = '';
  searchResults: any[] = [];
  isSearching: boolean = false;

  constructor(private movieService: MovieService) {}

  ngOnInit() {}

  onSearchInput(event: any) {
    this.searchQuery = event.detail.value || '';
    
    if (this.searchQuery.trim().length > 2) {
      this.isSearching = true;
      this.movieService.searchMovies(this.searchQuery).subscribe(
        (data: any) => {
          this.searchResults = data.description || data;
          this.isSearching = false;
        },
        (error) => {
          console.error('Error searching movies:', error);
          this.searchResults = [];
          this.isSearching = false;
        }
      );
    } else {
      this.searchResults = [];
      this.isSearching = false;
    }
  }

  clearSearch() {
    this.searchQuery = '';
    this.searchResults = [];
  }

}
