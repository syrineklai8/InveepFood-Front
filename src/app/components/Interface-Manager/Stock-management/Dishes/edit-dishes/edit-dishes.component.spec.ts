import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditDishesComponent } from './edit-dishes.component';

describe('EditDishesComponent', () => {
  let component: EditDishesComponent;
  let fixture: ComponentFixture<EditDishesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditDishesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditDishesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
