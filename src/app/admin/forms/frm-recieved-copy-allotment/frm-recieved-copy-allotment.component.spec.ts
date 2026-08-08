import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FrmRecievedCopyAllotmentComponent } from './frm-recieved-copy-allotment.component';

describe('FrmRecievedCopyAllotmentComponent', () => {
  let component: FrmRecievedCopyAllotmentComponent;
  let fixture: ComponentFixture<FrmRecievedCopyAllotmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FrmRecievedCopyAllotmentComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FrmRecievedCopyAllotmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
