import { Component } from '@angular/core';
import { StuffService } from 'src/app/Core/stuff.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true, // Déclaration explicite du mode standalone
  imports: [CommonModule, FormsModule, RouterModule], // Ajout de RouterModule
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  credentials = {
    email: '',
    password: ''
  };
  // ✅ Add these properties for toggle
  mode: 'staff' | 'client' = 'staff';
  constructor(private authService: StuffService, private router: Router) {}

  /*onSubmit() {
    this.authService.signin(this.credentials).subscribe({
      next: (res) => {
        localStorage.setItem('token', res.token);
        localStorage.setItem('role', res.role);

        this.router.navigate(['/dashboard']);
      },
      error: (err) => alert(`Erreur: ${err.error || err.message}`)
    });
  }
  */
 onSubmit() {
    this.authService.signin(this.credentials).subscribe({
      next: (res) => {
        // Stockage du token
        localStorage.setItem('token', res.token);
        
        // Stockage de l'objet staff complet en JSON
        localStorage.setItem('staff', JSON.stringify(res.staff));
        
        // Stockage des propriétés individuelles pour un accès facile
        localStorage.setItem('role', res.staff.roleStaff);
        localStorage.setItem('email', res.staff.email);
        localStorage.setItem('nameStaff', res.staff.nameStaff);
        this.router.navigate(['/welcome-page']);
      },
      error: (err) => {
        console.error('Login error:', err);
        alert(`Erreur: ${err.error?.message || err.message}`);
      }
    });
  }
   navigateToSignup() {
    this.router.navigate(['/Signup-client']);
  }
    // ✅ Add toggle method
  toggleMode(selectedMode: 'staff' | 'client') {
    this.mode = selectedMode;
    // Optionally, reset credentials if needed
    this.credentials = { email: '', password: '' };
  }
}