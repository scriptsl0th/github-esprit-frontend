import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssignFieldTeacherComponent } from './assign-field-teacher.component';

describe('AssignFieldTeacherComponent', () => {
  let component: AssignFieldTeacherComponent;
  let fixture: ComponentFixture<AssignFieldTeacherComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AssignFieldTeacherComponent]
    });
    fixture = TestBed.createComponent(AssignFieldTeacherComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
