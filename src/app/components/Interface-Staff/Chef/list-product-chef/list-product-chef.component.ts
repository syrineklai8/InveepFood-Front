import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService, Product } from 'src/app/Core/product.service';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';

@Component({
  selector: 'app-list-product-chef',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatProgressBarModule,
    MatDividerModule,
    MatTooltipModule,
    MatSelectModule,
    MatFormFieldModule
  ],
  templateUrl: './list-product-chef.component.html',
  styleUrl: './list-product-chef.component.scss'
})
export class ListProductChefComponent {
  products: Product[] = [];
  isLoading = true;
  error: string | null = null;
  selectedCategory: string = 'ALL';
  categories: string[] = [];

  constructor(private productService: ProductService, private router: Router) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.isLoading = true;
    this.error = null;

    this.productService.getAllProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.isLoading = false;
        this.categories = [...new Set(this.products.map(p => p.productCategory))];
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des produits';
        this.isLoading = false;
        console.error(err);
      }
    });
  }

  getColor(quantity: number): 'warn' | 'accent' | 'primary' {
    if (quantity < 5) return 'warn';
    if (quantity < 10) return 'accent';
    return 'primary';
  }

  get groupedProducts(): { [category: string]: Product[] } {
    return this.products.reduce((group, product) => {
      const category = product.productCategory;
      if (!group[category]) {
        group[category] = [];
      }
      group[category].push(product);
      return group;
    }, {} as { [category: string]: Product[] });
  }

  get filteredGroupedProducts(): { [category: string]: Product[] } {
    const grouped = this.groupedProducts;
    if (this.selectedCategory === 'ALL') return grouped;
    return {
      [this.selectedCategory]: grouped[this.selectedCategory] || []
    };
  }
}
