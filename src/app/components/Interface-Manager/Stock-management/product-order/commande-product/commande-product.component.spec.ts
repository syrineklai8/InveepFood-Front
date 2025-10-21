import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommandeProductComponent } from './commande-product.component';

describe('CommandeProductComponent', () => {
  let component: CommandeProductComponent;
  let fixture: ComponentFixture<CommandeProductComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommandeProductComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CommandeProductComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
