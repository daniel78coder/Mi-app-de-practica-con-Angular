import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { AnalyticsService, AnalyticsEvent } from '../../services/analytics/analytics.service';
import { DataService } from '../../services/data/data.service';
import { CustomCardComponent } from '../../components/ui/custom-card/custom-card.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatListModule,
    CustomCardComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  totalEvents: number = 0;
  navigationEvents: AnalyticsEvent[] = [];
  interactionEvents: AnalyticsEvent[] = [];
  userCount: number = 0;

  constructor(
    private analyticsService: AnalyticsService,
    private dataService: DataService
  ) {}

  ngOnInit() {
    this.loadAnalyticsData();
    this.userCount = this.dataService.getUserCount();
  }

  loadAnalyticsData() {
    this.totalEvents = this.analyticsService.getEventCount();
    this.navigationEvents = this.analyticsService.getEventsByCategory('navigation');
    this.interactionEvents = this.analyticsService.getEventsByCategory('interaction');
  }

  clearAnalytics() {
    this.analyticsService.clearEvents();
    this.loadAnalyticsData();
  }

  getRecentEvents(count: number = 5): AnalyticsEvent[] {
    const allEvents = [...this.navigationEvents, ...this.interactionEvents];
    return allEvents
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
      .slice(0, count);
  }
}
