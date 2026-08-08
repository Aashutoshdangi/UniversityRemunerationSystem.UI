import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FrmUniversityNodalmapComponent } from './frm-university-nodalmap.component';

describe('FrmUniversityNodalmapComponent', () => {
  let component: FrmUniversityNodalmapComponent;
  let fixture: ComponentFixture<FrmUniversityNodalmapComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FrmUniversityNodalmapComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FrmUniversityNodalmapComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
