import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService, Product } from 'src/app/Core/product.service';
import { Router } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatProgressBarModule } from '@angular/material/progress-bar';

@Component({
  selector: 'app-list-product',
  standalone: true,
  imports: [CommonModule,  MatToolbarModule,
  MatIconModule,
  MatButtonModule,
  MatCardModule,
  MatFormFieldModule,
  MatSelectModule,
  MatChipsModule,
  MatProgressSpinnerModule],
  templateUrl: './list-product.component.html',
  styleUrls: ['./list-product.component.scss']
})
export class ListProductComponent implements OnInit {
  products: Product[] = [];
  productCategories: string[] = [];
  groupedProducts: { [key: string]: Product[] } = {};
  isLoading = true;
  error: string | null = null;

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
        this.groupProductsByCategory();
        this.isLoading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des produits';
        this.isLoading = false;
        console.error(err);
      }
    });
  }

  groupProductsByCategory(): void {
    const grouped: { [key: string]: Product[] } = {};
    this.products.forEach(product => {
      const category = product.productCategory;
      if (!grouped[category]) {
        grouped[category] = [];
      }
      grouped[category].push(product);
    });

    this.groupedProducts = grouped;
    this.productCategories = Object.keys(grouped);
  }

  deleteProduct(id: string): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      this.productService.deleteProduct(id).subscribe({
        next: () => {
          this.products = this.products.filter(p => p.idProduct !== id);
          this.groupProductsByCategory();
        },
        error: (err) => {
          console.error(err);
          alert('Erreur lors de la suppression');
        }
      });
    }
  }

  navigateToCreate(): void {
    this.router.navigate(['/create-product']);
  }
  // Ajoutez cette méthode à votre classe ListProductComponent
getProgressBarClass(quantity: number): string {
  if (quantity < 5) {
    return 'bg-danger'; // Rouge pour quantité < 5
  } else if (quantity >= 5 && quantity <= 10) {
    return 'bg-warning'; // Orange pour quantité entre 5 et 10
  } else {
    return 'bg-success'; // Vert pour quantité > 10
  }
}

getProgressBarWidth(quantity: number): string {
  // Vous pouvez ajuster cette logique selon vos besoins
  // Ici, je suppose que 20 est la quantité maximale attendue
  const max = 20;
  const percentage = Math.min((quantity / max) * 100, 100);
  return `${percentage}%`;
}
  navigateToEdit(id: string): void {
    this.router.navigate(['/edit-product', id]);
  }

  selectedCategory: string = 'All';

get filteredCategories(): string[] {
  return ['All', ...this.productCategories];
}

getFilteredProducts(category: string): Product[] {
  if (this.selectedCategory === 'All') {
    return this.groupedProducts[category] || [];
  }
  return category === this.selectedCategory ? this.groupedProducts[category] || [] : [];
}

}
