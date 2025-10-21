import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private router: Router) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): boolean {
    const token = localStorage.getItem('token');
    
    // Si pas de token, rediriger vers login
    if (!token) {
      this.router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
      return false;
    }

    // Vérifier les rôles si nécessaire
    const allowedRoles = route.data['role'] as Array<string>;
    
    // Si la route n'a pas de restriction de rôle, autoriser l'accès
    if (!allowedRoles) {
      return true;
    }

    const userRole = localStorage.getItem('role');
    
    // Si l'utilisateur a un rôle autorisé
    if (userRole && allowedRoles.includes(userRole)) {
      return true;
    }

    // Si le rôle n'est pas autorisé
    this.router.navigate(['/access-denied']);
    return false;
  }
}