import { Component } from '@angular/core';
import { StuffService } from 'src/app/Core/stuff.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-create-staff',
  imports: [ CommonModule, FormsModule, RouterModule ,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatCardModule,
    MatListModule,
    MatIconModule,
    MatTableModule
  ],
  templateUrl: './create-staff.component.html',
  styleUrl: './create-staff.component.scss'
})
export class CreateStaffComponent {
 newStaff = {
    nameStaff: '',
    email: '',
    password: '',
    roleStaff: 'WAITER'
  };
  staffList: any[] = [];
  showList = false;

  roles = ['WAITER', 'CHEF', 'CASHIER','DELIVERYMAN'];

  constructor(private staffService: StuffService) {}

  ngOnInit() {
    this.loadStaff();
  }

loadStaff() {
  this.staffService.getStaffMembers().subscribe(data => {
    this.staffList = data; // déjà filtré par le backend
  });
}


  onCreateStaff() {
    this.staffService.createStaff(this.newStaff).subscribe(() => {
      this.loadStaff();
      this.newStaff = { nameStaff: '', email: '', password: '', roleStaff: 'WAITER' };
    });
  }

  deleteStaff(id: string) {
    this.staffService.deleteStaff(id).subscribe(() => {
      this.loadStaff();
    });
  }

  toggleList() {
    this.showList = !this.showList;
  }
}
