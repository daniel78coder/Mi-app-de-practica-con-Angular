import { Component, Input, OnInit, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CustomCardComponent } from '../../ui/custom-card/custom-card.component';

export interface ChartData {
  label: string;
  value: number;
  color?: string;
}

@Component({
  selector: 'app-chart-example',
  standalone: true,
  imports: [CommonModule, CustomCardComponent],
  templateUrl: './chart-example.component.html',
  styleUrls: ['./chart-example.component.scss']
})
export class ChartExampleComponent implements OnChanges {
  @Input() data: ChartData[] = [];
  @Input() title: string = 'Gráfico';
  @Input() type: 'bar' | 'pie' | 'line' = 'bar';

  chartData: ChartData[] = [];

  ngOnChanges() {
    this.chartData = this.data.map(item => ({
      ...item,
      color: item.color || this.getRandomColor()
    }));
  }

  getMaxValue(): number {
    return Math.max(...this.chartData.map(item => item.value), 0);
  }

  getTotal(): number {
    return this.chartData.reduce((sum, item) => sum + item.value, 0);
  }

  getPercentage(value: number): number {
    const total = this.getTotal();
    return total > 0 ? (value / total) * 100 : 0;
  }

  private getRandomColor(): string {
    const colors = [
      '#667eea', '#764ba2', '#f093fb', '#f5576c',
      '#4facfe', '#00f2fe', '#43e97b', '#38f9d7'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  }

// Métodos en el component.ts
getChartSubtitle(): string {
  const total = this.getTotal();
  return `Total: ${total} | Items: ${this.chartData.length}`;
}

getBarWidth(value: number): number {
  const max = this.getMaxValue();
  return max > 0 ? (value / max) * 100 : 0;
}

getPieTransform(index: number): string {
  let startAngle = 0;
  for (let i = 0; i < index; i++) {
    startAngle += this.getPercentage(this.chartData[i].value) * 3.6;
  }
  const rotate = startAngle;
  const skew = 90 - (this.getPercentage(this.chartData[index].value) * 3.6);
  return `rotate(${rotate}deg) skew(${skew}deg)`;
}

}
