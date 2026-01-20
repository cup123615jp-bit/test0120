import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Prac0115Component } from './prac0115.component';

describe('Prac0115Component', () => {
  let component: Prac0115Component;
  let fixture: ComponentFixture<Prac0115Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Prac0115Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Prac0115Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
