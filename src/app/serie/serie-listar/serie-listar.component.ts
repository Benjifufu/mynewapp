import { Component, OnInit } from '@angular/core';
import { Serie } from '../serie';
import { SeriesService } from '../serie.service';

@Component({
  selector: 'app-series-list',
  templateUrl: './serie-listar.component.html',
  styleUrls: ['./serie-listar.component.css']
})
export class SeriesListarComponent implements OnInit {
  series: Serie[] = [];            
  averageSeasons: number = 0;      

  constructor(private seriesService: SeriesService) {}

  ngOnInit(): void {
    this.seriesService.getSeries().subscribe((data) => {
      this.series = data;
      this.calculateAverageSeasons();
    });
  }

  calculateAverageSeasons(): void {
    const total = this.series.reduce((sum, s) => sum + s.seasons, 0);
    this.averageSeasons = total / this.series.length;
  }
}
