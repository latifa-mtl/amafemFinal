import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GAdhesionComponent } from './g-adhesion.component';

describe('GAdhesionComponent', () => {
  let component: GAdhesionComponent;
  let fixture: ComponentFixture<GAdhesionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GAdhesionComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(GAdhesionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
