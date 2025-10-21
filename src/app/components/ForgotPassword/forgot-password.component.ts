import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { StuffService } from 'src/app/Core/stuff.service';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.scss']
})
export class ForgotPasswordComponent {
  email: string = '';

  constructor(private stuffService: StuffService, private router: Router) {}

  submitEmail() {
    this.stuffService.sendPasswordResetEmail(this.email).subscribe({
      next: (res) => {
        alert(res); // Ou affiche le lien en dev
        this.router.navigate(['/login']);
      },
      error: (err) => alert(err.error)
    });
  }
}
