import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FrmActiveDeactiveExamSubjectComponent } from './frm-active-deactive-exam-subject.component';

describe('FrmActiveDeactiveExamSubjectComponent', () => {
  let component: FrmActiveDeactiveExamSubjectComponent;
  let fixture: ComponentFixture<FrmActiveDeactiveExamSubjectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FrmActiveDeactiveExamSubjectComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FrmActiveDeactiveExamSubjectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
