import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FrmNodalCreationComponent } from './frm-nodal-creation.component';

describe('FrmNodalCreationComponent', () => {
  let component: FrmNodalCreationComponent;
  let fixture: ComponentFixture<FrmNodalCreationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FrmNodalCreationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FrmNodalCreationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
