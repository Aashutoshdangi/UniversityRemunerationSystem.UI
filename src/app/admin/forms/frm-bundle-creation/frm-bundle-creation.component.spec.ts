import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FrmBundleCreationComponent } from './frm-bundle-creation.component';

describe('FrmBundleCreationComponent', () => {
  let component: FrmBundleCreationComponent;
  let fixture: ComponentFixture<FrmBundleCreationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FrmBundleCreationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FrmBundleCreationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
