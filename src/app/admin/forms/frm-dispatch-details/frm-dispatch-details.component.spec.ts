import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FrmDispatchDetailsComponent } from './frm-dispatch-details.component';

describe('FrmDispatchDetailsComponent', () => {
  let component: FrmDispatchDetailsComponent;
  let fixture: ComponentFixture<FrmDispatchDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FrmDispatchDetailsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FrmDispatchDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
