import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LvlcalculatorComponent } from './lvlcalculator.component';

describe('LvlcalculatorComponent', () => {
  let component: LvlcalculatorComponent;
  let fixture: ComponentFixture<LvlcalculatorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LvlcalculatorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LvlcalculatorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
