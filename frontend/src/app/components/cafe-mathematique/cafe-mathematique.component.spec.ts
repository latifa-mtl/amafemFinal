import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CafeMathematiqueComponent } from './cafe-mathematique.component';

describe('CafeMathematiqueComponent', () => {
  let component: CafeMathematiqueComponent;
  let fixture: ComponentFixture<CafeMathematiqueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CafeMathematiqueComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CafeMathematiqueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
