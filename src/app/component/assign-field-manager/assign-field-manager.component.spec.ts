import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssignFieldManagerComponent } from './assign-field-manager.component';

describe('AssignFieldManagerComponent', () => {
  let component: AssignFieldManagerComponent;
  let fixture: ComponentFixture<AssignFieldManagerComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AssignFieldManagerComponent]
    });
    fixture = TestBed.createComponent(AssignFieldManagerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
