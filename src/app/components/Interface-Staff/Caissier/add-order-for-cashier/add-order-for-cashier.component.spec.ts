import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddOrderForCashierComponent } from './add-order-for-cashier.component';

describe('AddOrderForCashierComponent', () => {
  let component: AddOrderForCashierComponent;
  let fixture: ComponentFixture<AddOrderForCashierComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddOrderForCashierComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddOrderForCashierComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
