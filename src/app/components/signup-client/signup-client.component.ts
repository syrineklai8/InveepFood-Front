import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms'; 
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router'; // <-- import RouterModule

@Component({
  selector: 'app-signup-client',
  imports: [
    FormsModule ,
    MatFormFieldModule,
    MatInputModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    RouterModule // <-- add RouterModule to imports
  ],
  templateUrl: './signup-client.component.html',
  styleUrl: './signup-client.component.scss'
})
export class SignupClientComponent {
 user = {
    email: '',
    password: '',
    name: '',
    address: ''
  };

  hidePassword = true;

  constructor(private http: HttpClient, private router: Router) {}

  onSubmit() {
    this.http.post('http://localhost:8089/examen/auth/signup', this.user, { responseType: 'text' })
      .subscribe({
        next: () => {
          alert('Inscription réussie');
          this.router.navigate(['/login']);
        },
        error: err => alert('Erreur : ' + err.error)
      });
  }
}
