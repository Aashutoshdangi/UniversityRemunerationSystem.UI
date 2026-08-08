import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FrmExamSubjectPaperComponent } from './frm-exam-subject-paper.component';

describe('FrmExamSubjectPaperComponent', () => {
  let component: FrmExamSubjectPaperComponent;
  let fixture: ComponentFixture<FrmExamSubjectPaperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FrmExamSubjectPaperComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FrmExamSubjectPaperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
