import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { StuffService } from 'src/app/Core/stuff.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.scss']
})
export class ResetPasswordComponent {
  token: string = '';
  newPassword: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private stuffService: StuffService
  ) {
    this.route.queryParams.subscribe(params => {
      this.token = params['token'];
    });
  }

  submitNewPassword() {
    const payload = { token: this.token, newPassword: this.newPassword };
    this.stuffService.resetPassword(payload).subscribe({
      next: () => {
        alert('Mot de passe mis à jour avec succès');
        this.router.navigate(['/login']);
      },
      error: (err) => alert(err.error)
    });
  }
}
