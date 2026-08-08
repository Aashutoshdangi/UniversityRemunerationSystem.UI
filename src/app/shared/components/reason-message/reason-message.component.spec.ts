import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReasonMessageComponent } from './reason-message.component';

describe('ReasonMessageComponent', () => {
  let component: ReasonMessageComponent;
  let fixture: ComponentFixture<ReasonMessageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReasonMessageComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ReasonMessageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
