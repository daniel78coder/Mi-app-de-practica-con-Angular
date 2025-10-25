import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { ApiService } from '../api/api.service';
import { Product, ProductCategory } from '../../models/product';
import { ApiResponse } from '../../models/api-response';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private mockProducts: Product[] = [
    {
      id: 1,
      name: 'Laptop Gaming',
      description: 'Laptop potente para gaming y trabajo',
      price: 1299.99,
      category: ProductCategory.Electronics,
      inStock: true,
      imageUrl: 'https://via.placeholder.com/300x200?text=Laptop',
      createdAt: new Date('2024-01-15')
    },
    {
      id: 2,
      name: 'Smartphone Pro',
      description: 'Teléfono inteligente de última generación',
      price: 899.99,
      category: ProductCategory.Electronics,
      inStock: true,
      imageUrl: 'https://via.placeholder.com/300x200?text=Phone',
      createdAt: new Date('2024-01-20')
    },
    {
      id: 3,
      name: 'Libro Angular',
      description: 'Guía completa de Angular para desarrolladores',
      price: 39.99,
      category: ProductCategory.Books,
      inStock: false,
      createdAt: new Date('2024-01-25')
    }
  ];

  constructor(private apiService: ApiService) {}

  // Obtener todos los productos
  getProducts(): Observable<ApiResponse<Product[]>> {
    return of({
      data: this.mockProducts,
      success: true,
      message: 'Productos obtenidos correctamente',
      timestamp: new Date()
    });
  }

  // Obtener producto por ID - CORREGIDO
  getProductById(id: number): Observable<ApiResponse<Product | null>> {
    const product = this.mockProducts.find(p => p.id === id);
    return of({
      data: product || null, // ← Asegurar que nunca sea undefined
      success: !!product,
      message: product ? 'Producto encontrado' : 'Producto no encontrado',
      timestamp: new Date()
    });
  }

  // Crear producto
  createProduct(product: Omit<Product, 'id' | 'createdAt'>): Observable<ApiResponse<Product>> {
    const newProduct: Product = {
      ...product,
      id: Math.max(...this.mockProducts.map(p => p.id)) + 1,
      createdAt: new Date()
    };
    this.mockProducts.push(newProduct);

    return of({
      data: newProduct,
      success: true,
      message: 'Producto creado correctamente',
      timestamp: new Date()
    });
  }

  // Actualizar producto
  updateProduct(id: number, product: Partial<Product>): Observable<ApiResponse<Product | null>> {
    const index = this.mockProducts.findIndex(p => p.id === id);

    if (index === -1) {
      return of({
        data: null,
        success: false,
        message: 'Producto no encontrado',
        timestamp: new Date()
      });
    }

    this.mockProducts[index] = { ...this.mockProducts[index], ...product };

    return of({
      data: this.mockProducts[index],
      success: true,
      message: 'Producto actualizado correctamente',
      timestamp: new Date()
    });
  }

  // Eliminar producto
  deleteProduct(id: number): Observable<ApiResponse<null>> {
    const index = this.mockProducts.findIndex(p => p.id === id);

    if (index === -1) {
      return of({
        data: null,
        success: false,
        message: 'Producto no encontrado',
        timestamp: new Date()
      });
    }

    this.mockProducts.splice(index, 1);

    return of({
      data: null,
      success: true,
      message: 'Producto eliminado correctamente',
      timestamp: new Date()
    });
  }

  // Buscar productos
  searchProducts(query: string): Observable<ApiResponse<Product[]>> {
    const filtered = this.mockProducts.filter(p =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.description.toLowerCase().includes(query.toLowerCase())
    );

    return of({
      data: filtered,
      success: true,
      message: `Se encontraron ${filtered.length} productos`,
      timestamp: new Date()
    });
  }

  // Obtener productos por categoría
  getProductsByCategory(category: ProductCategory): Observable<ApiResponse<Product[]>> {
    const filtered = this.mockProducts.filter(p => p.category === category);

    return of({
      data: filtered,
      success: true,
      message: `${filtered.length} productos en ${category}`,
      timestamp: new Date()
    });
  }
}
