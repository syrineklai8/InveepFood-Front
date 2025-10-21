import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrderDishesComponent } from './order-dishes.component';

describe('OrderDishesComponent', () => {
  let component: OrderDishesComponent;
  let fixture: ComponentFixture<OrderDishesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrderDishesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OrderDishesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
