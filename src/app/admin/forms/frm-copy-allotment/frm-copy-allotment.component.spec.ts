import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FrmCopyAllotmentComponent } from './frm-copy-allotment.component';

describe('FrmCopyAllotmentComponent', () => {
  let component: FrmCopyAllotmentComponent;
  let fixture: ComponentFixture<FrmCopyAllotmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FrmCopyAllotmentComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FrmCopyAllotmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
