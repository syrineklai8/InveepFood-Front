import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListProductChefComponent } from './list-product-chef.component';

describe('ListProductChefComponent', () => {
  let component: ListProductChefComponent;
  let fixture: ComponentFixture<ListProductChefComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListProductChefComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListProductChefComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
