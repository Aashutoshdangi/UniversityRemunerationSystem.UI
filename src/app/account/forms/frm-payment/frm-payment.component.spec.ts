import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FrmPaymentComponent } from './frm-payment.component';

describe('FrmPaymentComponent', () => {
  let component: FrmPaymentComponent;
  let fixture: ComponentFixture<FrmPaymentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FrmPaymentComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FrmPaymentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
