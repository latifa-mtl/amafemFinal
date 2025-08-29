import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GActivitiesComponent } from './g-activities.component';

describe('GActivitiesComponent', () => {
  let component: GActivitiesComponent;
  let fixture: ComponentFixture<GActivitiesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GActivitiesComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(GActivitiesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
