import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FrmNodalReceiveComponent } from './frm-nodal-receive.component';

describe('FrmNodalReceiveComponent', () => {
  let component: FrmNodalReceiveComponent;
  let fixture: ComponentFixture<FrmNodalReceiveComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FrmNodalReceiveComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FrmNodalReceiveComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
