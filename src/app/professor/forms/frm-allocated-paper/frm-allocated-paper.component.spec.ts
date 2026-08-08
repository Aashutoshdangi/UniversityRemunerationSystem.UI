import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FrmAllocatedPaperComponent } from './frm-allocated-paper.component';

describe('FrmAllocatedPaperComponent', () => {
  let component: FrmAllocatedPaperComponent;
  let fixture: ComponentFixture<FrmAllocatedPaperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FrmAllocatedPaperComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FrmAllocatedPaperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
