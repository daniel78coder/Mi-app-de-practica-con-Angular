import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';

export interface AnalyticsEvent {
  name: string;
  category: string;
  label?: string;
  value?: number;
  timestamp: Date;
}

@Injectable({
  providedIn: 'root'
})
export class AnalyticsService {
  private events: AnalyticsEvent[] = [];

  trackEvent(name: string, category: string, label?: string, value?: number) {
    if (!environment.features.enableAnalytics) {
      return;
    }

    const event: AnalyticsEvent = {
      name,
      category,
      label,
      value,
      timestamp: new Date()
    };

    this.events.push(event);
    this.logEvent(event);
  }

  trackPageView(pageName: string) {
    this.trackEvent('page_view', 'navigation', pageName);
  }

  trackUserAction(action: string, element: string) {
    this.trackEvent('user_action', 'interaction', `${action}_${element}`);
  }

  trackError(error: string, context: string) {
    this.trackEvent('error', 'errors', context, 1);
  }

  getEventCount(): number {
    return this.events.length;
  }

  getEventsByCategory(category: string): AnalyticsEvent[] {
    return this.events.filter(event => event.category === category);
  }

  clearEvents() {
    this.events = [];
  }

  private logEvent(event: AnalyticsEvent) {
    if (environment.features.enableDebug) {
      console.log(`[ANALYTICS] ${event.category}.${event.name}`, event);
    }
  }
}
