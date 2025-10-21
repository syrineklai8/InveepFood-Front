import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RebutsModalComponent } from './rebuts-modal.component';

describe('RebutsModalComponent', () => {
  let component: RebutsModalComponent;
  let fixture: ComponentFixture<RebutsModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RebutsModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RebutsModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
