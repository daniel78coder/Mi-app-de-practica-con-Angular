import { Directive, ElementRef, Input, HostListener } from '@angular/core';

@Directive({
  selector: '[appTooltip]',
  standalone: true
})
export class TooltipDirective {
  @Input() appTooltip = '';

  private tooltipElement: HTMLElement | null = null;

  constructor(private el: ElementRef) {}

  @HostListener('mouseenter')
  onMouseEnter() {
    this.showTooltip();
  }

  @HostListener('mouseleave')
  onMouseLeave() {
    this.hideTooltip();
  }

  private showTooltip() {
    if (!this.appTooltip) return;

    this.tooltipElement = document.createElement('div');
    this.tooltipElement.className = 'custom-tooltip';
    this.tooltipElement.textContent = this.appTooltip;
    this.tooltipElement.style.position = 'absolute';
    this.tooltipElement.style.background = 'rgba(0,0,0,0.8)';
    this.tooltipElement.style.color = 'white';
    this.tooltipElement.style.padding = '5px 10px';
    this.tooltipElement.style.borderRadius = '4px';
    this.tooltipElement.style.fontSize = '12px';
    this.tooltipElement.style.zIndex = '1000';
    this.tooltipElement.style.whiteSpace = 'nowrap';

    document.body.appendChild(this.tooltipElement);

    const rect = this.el.nativeElement.getBoundingClientRect();
    this.tooltipElement.style.top = `${rect.top - this.tooltipElement.offsetHeight - 5}px`;
    this.tooltipElement.style.left = `${rect.left + (rect.width - this.tooltipElement.offsetWidth) / 2}px`;
  }

  private hideTooltip() {
    if (this.tooltipElement) {
      document.body.removeChild(this.tooltipElement);
      this.tooltipElement = null;
    }
  }
}
