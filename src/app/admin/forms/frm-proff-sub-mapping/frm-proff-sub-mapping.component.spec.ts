import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FrmProffSubMappingComponent } from './frm-proff-sub-mapping.component';

describe('FrmProffSubMappingComponent', () => {
  let component: FrmProffSubMappingComponent;
  let fixture: ComponentFixture<FrmProffSubMappingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FrmProffSubMappingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FrmProffSubMappingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
