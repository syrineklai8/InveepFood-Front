import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LandingLayoutComponentComponent } from './landing-layout-component.component';

describe('LandingLayoutComponentComponent', () => {
  let component: LandingLayoutComponentComponent;
  let fixture: ComponentFixture<LandingLayoutComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LandingLayoutComponentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LandingLayoutComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
