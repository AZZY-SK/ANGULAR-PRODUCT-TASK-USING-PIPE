import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MachineStudent1Component } from './machine-student1.component';

describe('MachineStudent1Component', () => {
  let component: MachineStudent1Component;
  let fixture: ComponentFixture<MachineStudent1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MachineStudent1Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MachineStudent1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
