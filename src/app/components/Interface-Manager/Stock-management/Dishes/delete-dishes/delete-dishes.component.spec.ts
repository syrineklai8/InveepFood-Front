import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeleteDishesComponent } from './delete-dishes.component';

describe('DeleteDishesComponent', () => {
  let component: DeleteDishesComponent;
  let fixture: ComponentFixture<DeleteDishesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeleteDishesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeleteDishesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
