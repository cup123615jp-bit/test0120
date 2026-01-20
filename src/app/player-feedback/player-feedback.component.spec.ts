import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlayerFeedbackComponent } from './player-feedback.component';

describe('PlayerFeedbackComponent', () => {
  let component: PlayerFeedbackComponent;
  let fixture: ComponentFixture<PlayerFeedbackComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlayerFeedbackComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlayerFeedbackComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
