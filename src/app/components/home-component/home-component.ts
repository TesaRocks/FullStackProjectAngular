import { Component, inject } from '@angular/core';
import { HomeService } from '../../services/home-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home-component',
  imports: [CommonModule],
  templateUrl: './home-component.html',
  styleUrl: './home-component.css'
})
export class HomeComponent {
  private _homeService = inject(HomeService);
  homeInfo$ = this._homeService.getHomeImage();
}
