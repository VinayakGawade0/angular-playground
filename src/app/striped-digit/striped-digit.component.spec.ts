import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StripedDigitComponent } from './striped-digit.component';

describe('StripedDigitComponent', () => {
  let component: StripedDigitComponent;
  let fixture: ComponentFixture<StripedDigitComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StripedDigitComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StripedDigitComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
