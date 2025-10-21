import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule } from '@angular/forms';
import { Dishes } from 'src/app/Core/dishes.service';
import { CommonModule } from '@angular/common';
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

export interface RebutsData {
  dishes: Dishes[];
  orderId: string;
}

@Component({
  selector: 'app-rebuts-modal',
  templateUrl: './rebuts-modal.component.html',
  styleUrls: ['./rebuts-modal.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
      MatDialogModule // ✅ ADD THIS

  ]
})
export class RebutsModalComponent {
  form: FormGroup;

  constructor(
    public dialogRef: MatDialogRef<RebutsModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: RebutsData,
    private fb: FormBuilder
  ) {
    this.form = this.fb.group({
      dishes: this.fb.array(data.dishes.map(d => this.fb.group({
        dishId: [d.idDishes],
        name: [d.nameDishe],
        quantity: [0, Validators.min(0)]
      }))),
      comment: ['', Validators.required]
    });
  }

  get dishesControls() {
    return (this.form.get('dishes') as FormArray).controls;
  }

  save() {
    if (this.form.valid) {
      this.dialogRef.close(this.form.value);
    }
  }

  close() {
    this.dialogRef.close();
  }
}
