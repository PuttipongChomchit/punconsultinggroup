import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MainEngComponent } from './main-eng.component';

describe('MainEngComponent', () => {
  let component: MainEngComponent;
  let fixture: ComponentFixture<MainEngComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MainEngComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MainEngComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
