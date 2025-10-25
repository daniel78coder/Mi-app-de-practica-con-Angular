import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../../models/product';
import { CustomCardComponent } from '../../ui/custom-card/custom-card.component';
import { CustomButtonComponent } from '../../ui/custom-button/custom-button.component';

@Component({
  selector: 'app-product-grid',
  standalone: true,
  imports: [CommonModule, CustomCardComponent, CustomButtonComponent],
  templateUrl: './product-grid.component.html',
  styleUrls: ['./product-grid.component.scss']
})
export class ProductGridComponent {
  @Input() products: Product[] = [];
  @Output() productClick = new EventEmitter<Product>();
  @Output() addToCart = new EventEmitter<Product>();

  onProductClick(product: Product) {
    this.productClick.emit(product);
  }

  onAddToCart(product: Product) {  // ← Remover event parameter
    this.addToCart.emit(product);
  }

  formatPrice(price: number): string {
    return `$${price.toFixed(2)}`;
  }
}
