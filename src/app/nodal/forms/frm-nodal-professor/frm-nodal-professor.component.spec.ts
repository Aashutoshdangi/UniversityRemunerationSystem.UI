import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FrmNodalProfessorComponent } from './frm-nodal-professor.component';

describe('FrmNodalProfessorComponent', () => {
  let component: FrmNodalProfessorComponent;
  let fixture: ComponentFixture<FrmNodalProfessorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FrmNodalProfessorComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FrmNodalProfessorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
