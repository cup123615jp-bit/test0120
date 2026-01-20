import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApiHWComponent } from './api-hw.component';

describe('ApiHWComponent', () => {
  let component: ApiHWComponent;
  let fixture: ComponentFixture<ApiHWComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApiHWComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ApiHWComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
