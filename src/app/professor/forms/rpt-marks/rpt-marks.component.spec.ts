import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RptMarksComponent } from './rpt-marks.component';

describe('RptMarksComponent', () => {
  let component: RptMarksComponent;
  let fixture: ComponentFixture<RptMarksComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RptMarksComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RptMarksComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
