import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StatsDto } from '../../models';
import { NgApexchartsModule } from 'ng-apexcharts';
import type {
  ApexNonAxisChartSeries, ApexChart, ApexLegend, ApexResponsive,
  ApexAxisChartSeries, ApexXAxis, ApexStroke, ApexDataLabels, ApexGrid, ApexMarkers, ApexTooltip
} from 'ng-apexcharts';

@Component({
  standalone: true,
  selector: 'app-stats-panel',
  imports: [CommonModule, NgApexchartsModule],
  template: `
  <div class="row g-3">
    <!-- Progreso -->
    <div class="col-md-4">
      <div class="card"><div class="card-body">
        <h6 class="mb-2">Progreso</h6>
        <div class="progress"><div class="progress-bar" [style.width.%]="progress()">{{progress()}}%</div></div>
        <div class="mt-2 small text-muted">
          Total: {{stats.total}} · Completadas: {{stats.completed}} · Pendientes: {{stats.pending}}
        </div>
      </div></div>
    </div>

    <!-- Dona -->
    <div class="col-md-4">
      <div class="card"><div class="card-body">
        <h6 class="mb-2">Composición (dona)</h6>
        <apx-chart [series]="donutSeries" [chart]="donutChart" [labels]="donutLabels" [legend]="legend" [responsive]="donutResponsive"></apx-chart>
      </div></div>
    </div>

    <!-- Burndown -->
    <div class="col-md-4">
      <div class="card"><div class="card-body">
        <h6 class="mb-2">Burndown (7 días)</h6>
        <apx-chart
          [series]="lineSeries" [chart]="lineChart" [xaxis]="xaxis"
          [stroke]="stroke" [dataLabels]="dataLabels" [grid]="grid" [markers]="markers" [tooltip]="tooltip">
        </apx-chart>
      </div></div>
    </div>
  </div>`
})
export class StatsPanelComponent {
  @Input({ required: true }) stats!: StatsDto;

  progress = () => this.stats.total ? Math.round(this.stats.completed * 100 / this.stats.total) : 0;

  // DONA
  donutSeries: ApexNonAxisChartSeries = [];
  donutLabels: string[] = ['Completadas', 'Pendientes'];
  donutChart: ApexChart = { type: 'donut', height: 280 };
  legend: ApexLegend = { position: 'bottom' };
  donutResponsive: ApexResponsive[] = [{ breakpoint: 480, options: { chart: { height: 240 }, legend: { position: 'bottom' } } }];

  // LÍNEA (burndown)
  lineSeries: ApexAxisChartSeries = [];
  lineChart: ApexChart = { type: 'line', height: 280, toolbar: { show: false } };
  xaxis: ApexXAxis = { categories: [] };
  stroke: ApexStroke = { curve: 'smooth', width: 3 };
  dataLabels: ApexDataLabels = { enabled: false };
  grid: ApexGrid = { strokeDashArray: 4 };
  markers: ApexMarkers = { size: 3 };
  tooltip: ApexTooltip = { x: { show: true } };

  ngOnChanges(){
    if (!this.stats) return;
    this.donutSeries = [this.stats.completed, this.stats.pending];
    this.xaxis = { categories: this.stats.labels };
    this.lineSeries = [{ name: 'Pendientes', data: this.stats.pendingSeries }];
  }
}
