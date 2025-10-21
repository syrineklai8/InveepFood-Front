import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateOrderSupplierComponent } from './create-order-supplier.component';

describe('CreateOrderSupplierComponent', () => {
  let component: CreateOrderSupplierComponent;
  let fixture: ComponentFixture<CreateOrderSupplierComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateOrderSupplierComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateOrderSupplierComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
