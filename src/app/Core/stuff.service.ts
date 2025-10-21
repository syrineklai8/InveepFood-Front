import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { map, Observable } from 'rxjs';
// Interface pour la réponse du serveur
interface JwtResponse {
  token: string;
  staff: {
    id?: number;
    email: string;
    nameStaff: string;
    roleStaff: string;
    // Ajoutez ici les autres propriétés de Staff que vous utilisez
  };
}
@Injectable({
  providedIn: 'root'
})
export class StuffService {
    private apiUrl = 'http://localhost:8089/examen/auth';
      private signinUrl = 'http://localhost:8089/examen/auth/signin';
  private signupUrl = 'http://localhost:8089/examen/auth/signup';


  constructor(private http: HttpClient) { }
   // Inscription (Signup)
  signup(staffData: { 
    email: string; 
    password: string; 
    nameStaff: string; 
    roleStaff: string 
  }): Observable<string> {
    return this.http.post<string>(`${this.apiUrl}/signup`, staffData);
  }

  // Connexion (Signin)
 /* signin(credentials: { 
    email: string; 
    password: string 
  }): Observable<{ token: string, role: string }> {
    return this.http.post<{ token: string, role: string }>(`${this.apiUrl}/signin`, credentials);
  }
    */
    signin(credentials: { email: string; password: string }): Observable<JwtResponse> {
    return this.http.post<JwtResponse>(`${this.apiUrl}/signin`, credentials);
  }
  // Core/stuff.service.ts
sendPasswordResetEmail(email: string) {
  return this.http.post('http://localhost:8089/auth/forgot-password', { email }, { responseType: 'text' });
}

resetPassword(payload: { token: string, newPassword: string }) {
  return this.http.post('http://localhost:8089/auth/reset-password', payload, { responseType: 'text' });
}
countTotalStaff(): Observable<number> {
  return this.http.get<number>('http://localhost:8089/examen/staff/count-total');
}

countStaffByRole(): Observable<{ [role: string]: number }> {
  return this.http.get<{ [role: string]: number }>('http://localhost:8089/examen/staff/count-by-role');
}

// Ajouter un membre du staff
createStaff(staff: any): Observable<any> {
  return this.http.post('http://localhost:8089/examen/staff/create', staff);
}

// Mettre à jour un staff
updateStaff(id: string, staff: any): Observable<any> {
  return this.http.put(`http://localhost:8089/examen/staff/update/${id}`, staff);
}

// Supprimer un staff
deleteStaff(id: string): Observable<void> {
  return this.http.delete<void>(`http://localhost:8089/examen/staff/delete/${id}`);
}

// Lister tout le staff
getAllStaff(): Observable<any[]> {
  return this.http.get<any[]>(`http://localhost:8089/examen/staff/getall`);
}
getStaffMembers(): Observable<any[]> {
  return this.http.get<any[]>(`http://localhost:8089/examen/staff/get-staff-members`);
}


}
