import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';
import { OrganizationService } from '../../services/organization.service';
import { User } from '../../models/user';
import { Organization } from '../../models/organization';

@Component({
  selector: 'app-assign-field-manager',
  templateUrl: './assign-field-manager.component.html',
  styleUrls: ['./assign-field-manager.component.scss']
})
export class AssignFieldManagerComponent implements OnInit {
  users: User[] = [];
  organizations: Organization[] = [];
  selectedUserId: number | null = null;
  selectedOrganizationId: number | null = null;
  loading = false;
  success = '';
  error = '';

  constructor(private userService: UserService, private organizationService: OrganizationService) {}

  ngOnInit(): void {
    this.loadUsers();
    this.loadOrganizations();
  }

  loadUsers(): void {
    this.userService.getAllUsers().subscribe({
      next: users => { 
        this.users = users.filter(u => u.roles && u.roles.includes('FIELD_MANAGER')); 
        this.error = '';
      },
      error: err => { 
        this.error = 'Failed to load users'; 
        console.error('Error loading users:', err);
      }
    });
  }

  loadOrganizations(): void {
    this.organizationService.getAllOrganizations().subscribe({
      next: orgs => { 
        this.organizations = orgs; 
        this.error = '';
      },
      error: err => { 
        this.error = 'Failed to load organizations'; 
        console.error('Error loading organizations:', err);
      }
    });
  }

  assignFieldManager(): void {
    if (!this.selectedUserId || !this.selectedOrganizationId) {
      this.error = 'Please select both a user and an organization.';
      return;
    }
    this.loading = true;
    this.error = '';
    this.success = '';
    
    console.log('Assigning field manager:', { userId: this.selectedUserId, organizationId: this.selectedOrganizationId });
    
    this.userService.assignFieldManagerToOrganization(this.selectedUserId, this.selectedOrganizationId).subscribe({
      next: (response) => {
        console.log('Assignment successful:', response);
        console.log('Response type:', typeof response);
        console.log('Response content:', response);
        
        // Handle different response formats
        let successMessage = '✅ Field manager assigned to organization successfully! The assignment has been completed.';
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
        this.selectedOrganizationId = null;
        
        // Reload data to reflect changes
        this.loadUsers();
        this.loadOrganizations();
        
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
        this.error = err.message || 'Failed to assign field manager to organization.';
        this.loading = false;
        // Clear error message after 5 seconds
        setTimeout(() => {
          this.error = '';
        }, 5000);
      }
    });
  }
}
