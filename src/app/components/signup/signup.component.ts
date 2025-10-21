import { Component } from '@angular/core';
import { StuffService } from 'src/app/Core/stuff.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-signup',
    standalone: true,
  imports: [CommonModule, FormsModule], // Ajoutez FormsModule ici
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.scss'
})
export class SignupComponent {
  staffData = {
    email: '',
    password: '',
    nameStaff: '',
    roleStaff: 'MANAGER' // Valeur par défaut
  };

  roles = ['WAITER', 'MANAGER', 'CHEF','CASHIER','DELIVERYMAN']; // Exemple de rôles disponibles

  constructor(
    private authService: StuffService,
    private router: Router
  ) {}

 /* onSubmit() {
    this.authService.signup(this.staffData).subscribe({
      next: (response) => {
        alert('Inscription réussie!');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        alert(`Erreur lors de l'inscription: ${err.error || err.message}`);
      }
    });
  }
    */
    onSubmit() {
    this.authService.signup(this.staffData).subscribe({
      next: (response) => {
        // Redirection vers la page de login après inscription réussie
        this.router.navigate(['/login']);
      },
      error: (err) => {
        alert(`Erreur lors de l'inscription: ${err.error || err.message}`);
      }
    });
  }
  navigateToLogin() {
  this.router.navigate(['/login']); // ou '/signin' selon votre route
}

}
