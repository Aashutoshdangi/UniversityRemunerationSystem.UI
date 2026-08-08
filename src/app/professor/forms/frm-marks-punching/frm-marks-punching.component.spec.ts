import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FrmMarksPunchingComponent } from './frm-marks-punching.component';

describe('FrmMarksPunchingComponent', () => {
  let component: FrmMarksPunchingComponent;
  let fixture: ComponentFixture<FrmMarksPunchingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FrmMarksPunchingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FrmMarksPunchingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
