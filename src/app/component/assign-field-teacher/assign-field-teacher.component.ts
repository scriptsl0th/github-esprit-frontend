import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';
import { GroupsService } from '../../services/groups.service';
import { User } from '../../models/user';
import { GroupRepoDTO } from '../../models/user';

@Component({
  selector: 'app-assign-field-teacher',
  templateUrl: './assign-field-teacher.component.html',
  styleUrls: ['./assign-field-teacher.component.scss']
})
export class AssignFieldTeacherComponent implements OnInit {
  users: User[] = [];
  groups: GroupRepoDTO[] = [];
  selectedUserId: number | null = null;
  selectedGroupId: number | null = null;
  loading = false;
  success = '';
  error = '';

  constructor(private userService: UserService, private groupsService: GroupsService) {}

  ngOnInit(): void {
    this.loadUsers();
    this.loadGroups();
  }

  loadUsers(): void {
    this.userService.getAllUsers().subscribe({
      next: users => { 
        this.users = users.filter(u => u.roles && u.roles.includes('TEACHER')); 
        this.error = '';
      },
      error: err => { 
        this.error = 'Failed to load users'; 
        console.error('Error loading users:', err);
      }
    });
  }

  loadGroups(): void {
    this.groupsService.getRepositoryGroups().subscribe({
      next: groups => { 
        this.groups = groups; 
        this.error = '';
      },
      error: err => { 
        this.error = 'Failed to load groups'; 
        console.error('Error loading groups:', err);
      }
    });
  }

  assignTeacher(): void {
    if (!this.selectedUserId || !this.selectedGroupId) {
      this.error = 'Please select both a user and a group.';
      return;
    }
    this.loading = true;
    this.error = '';
    this.success = '';
    
    console.log('Assigning teacher:', { userId: this.selectedUserId, groupId: this.selectedGroupId });
    
    this.userService.assignTeacherToGroup(this.selectedUserId, this.selectedGroupId).subscribe({
      next: (response) => {
        console.log('Assignment successful:', response);
        console.log('Response type:', typeof response);
        console.log('Response content:', response);
        
        // Handle different response formats
        let successMessage = '✅ Teacher assigned to group successfully! The assignment has been completed.';
        if (response && Array.isArray(response) && response.length > 0) {
          successMessage = `✅ ${response[0]}`;
        } else if (response && typeof response === 'string') {
          successMessage = `✅ ${response}`;
        } else if (response && response.message) {
          successMessage = `✅ ${response.message}`;
        }
        
        this.success = successMessage;
        this.loading = false;
        
        // Reset form after successful assignment
        this.selectedUserId = null;
        this.selectedGroupId = null;
        
        // Reload data to reflect changes
        this.loadUsers();
        this.loadGroups();
        
        // Clear success message after 5 seconds
        setTimeout(() => {
          this.success = '';
        }, 5000);
      },
      error: (err) => {
        console.error('Assignment error:', err);
        console.error('Error details:', {
          message: err.message,
          status: err.status,
          error: err.error
        });
        this.error = err.message || 'Failed to assign teacher to group.';
        this.loading = false;
        // Clear error message after 5 seconds
        setTimeout(() => {
          this.error = '';
        }, 5000);
      }
    });
  }
}
