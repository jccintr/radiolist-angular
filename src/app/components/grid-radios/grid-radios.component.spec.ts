import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GridRadiosComponent } from './grid-radios.component';

describe('GridRadiosComponent', () => {
  let component: GridRadiosComponent;
  let fixture: ComponentFixture<GridRadiosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GridRadiosComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GridRadiosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
