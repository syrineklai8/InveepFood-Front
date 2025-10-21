import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrderForDeliveryComponent } from './order-for-delivery.component';

describe('OrderForDeliveryComponent', () => {
  let component: OrderForDeliveryComponent;
  let fixture: ComponentFixture<OrderForDeliveryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrderForDeliveryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OrderForDeliveryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
