import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AsyncStateBox } from './async-state-box';

describe('AsyncStateBox', () => {
  let component: AsyncStateBox;
  let fixture: ComponentFixture<AsyncStateBox>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AsyncStateBox],
    }).compileComponents();

    fixture = TestBed.createComponent(AsyncStateBox);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
