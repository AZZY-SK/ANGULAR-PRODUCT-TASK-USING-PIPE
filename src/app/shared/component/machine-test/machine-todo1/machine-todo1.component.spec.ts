import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MachineTodo1Component } from './machine-todo1.component';

describe('MachineTodo1Component', () => {
  let component: MachineTodo1Component;
  let fixture: ComponentFixture<MachineTodo1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MachineTodo1Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MachineTodo1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
