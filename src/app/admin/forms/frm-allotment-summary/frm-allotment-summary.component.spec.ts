import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FrmAllotmentSummaryComponent } from './frm-allotment-summary.component';

describe('FrmAllotmentSummaryComponent', () => {
  let component: FrmAllotmentSummaryComponent;
  let fixture: ComponentFixture<FrmAllotmentSummaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FrmAllotmentSummaryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FrmAllotmentSummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
