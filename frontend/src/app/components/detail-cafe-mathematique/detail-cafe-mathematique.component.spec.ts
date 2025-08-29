import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailCafeMathematiqueComponent } from './detail-cafe-mathematique.component';

describe('DetailCafeMathematiqueComponent', () => {
  let component: DetailCafeMathematiqueComponent;
  let fixture: ComponentFixture<DetailCafeMathematiqueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailCafeMathematiqueComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DetailCafeMathematiqueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
