import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListOrdreChefComponent } from './list-ordre-chef.component';

describe('ListOrdreChefComponent', () => {
  let component: ListOrdreChefComponent;
  let fixture: ComponentFixture<ListOrdreChefComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListOrdreChefComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListOrdreChefComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
