import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GCafeMathematiqueComponent } from './g-cafe-mathematique.component';

describe('GCafeMathematiqueComponent', () => {
  let component: GCafeMathematiqueComponent;
  let fixture: ComponentFixture<GCafeMathematiqueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GCafeMathematiqueComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(GCafeMathematiqueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
