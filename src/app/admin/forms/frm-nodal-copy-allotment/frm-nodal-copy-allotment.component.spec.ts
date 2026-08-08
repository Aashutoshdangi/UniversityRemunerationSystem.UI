import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FrmNodalCopyAllotmentComponent } from './frm-nodal-copy-allotment.component';

describe('FrmNodalCopyAllotmentComponent', () => {
  let component: FrmNodalCopyAllotmentComponent;
  let fixture: ComponentFixture<FrmNodalCopyAllotmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FrmNodalCopyAllotmentComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FrmNodalCopyAllotmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
