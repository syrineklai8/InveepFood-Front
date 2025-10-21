import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StaticAnalyseComponent } from './static-analyse.component';

describe('StaticAnalyseComponent', () => {
  let component: StaticAnalyseComponent;
  let fixture: ComponentFixture<StaticAnalyseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StaticAnalyseComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StaticAnalyseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
