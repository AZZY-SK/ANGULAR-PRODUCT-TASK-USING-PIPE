import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MachineBlog1Component } from './machine-blog1.component';

describe('MachineBlog1Component', () => {
  let component: MachineBlog1Component;
  let fixture: ComponentFixture<MachineBlog1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MachineBlog1Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MachineBlog1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
