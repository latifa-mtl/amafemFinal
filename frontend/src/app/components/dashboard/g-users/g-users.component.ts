import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { User } from '../../../models/user.model';
import { UserService } from '../../../services/user.service';

@Component({
  selector: 'app-g-users',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './g-users.component.html',
  styleUrls: ['./g-users.component.css']
})
export class GUsersComponent implements OnInit {
  users: User[] = [];
  selectedUser: User | null = null;
  userForm!: FormGroup; // Using definite assignment assertion
  isEditing = false;
  showModal = false;
  loading = false;
  error: string | null = null;
  searchTerm: string = '';

  constructor(
    private userService: UserService,
    private fb: FormBuilder
  ) {
    this.initForm();
  }

  private initForm(): void {
    this.userForm = this.fb.group({
      firstName: ['', [Validators.required]],
      lastName: ['', [Validators.required]],
      username: ['', [Validators.required]],
      password: ['', [this.isEditing ? null : Validators.required]]
        });
  }

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    console.log('Starting loadUsers()');
    this.loading = true;
    this.error = null;
    this.users = []; // Clear existing users while loading

    this.userService.getUsers().subscribe({
      next: (users) => {
        console.log('Users loaded successfully:', users);
        if (Array.isArray(users)) {
          this.users = users;
        } else {
          console.error('Received non-array users:', users);
          this.error = 'Format de données invalide';
        }
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading users:', err);
        this.error = err.message || 'Erreur lors du chargement des utilisateurs';
        this.loading = false;
      },
      complete: () => {
        console.log('loadUsers() complete. Total users:', this.users.length);
        this.loading = false;
      }
    });
  }

  openAddModal(): void {
    this.isEditing = false;
    this.selectedUser = null;
    
    // Make password required for new users
    this.userForm.get('password')?.setValidators([Validators.required]);
    this.userForm.get('password')?.updateValueAndValidity();
    this.showModal = true;
  }

  openEditModal(user: User): void {
    this.isEditing = true;
    this.selectedUser = user;
    this.userForm.patchValue({
      firstName: user.firstName,
      lastName: user.lastName,
      username: user.username
    });
    // Make password optional for editing
    this.userForm.get('password')?.clearValidators();
    this.userForm.get('password')?.updateValueAndValidity();
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.selectedUser = null;
    this.userForm.reset();
  }

  onSubmit(): void {
    if (this.userForm.valid) {
      const userData = this.userForm.value;
      
      // Only include password if it's provided
      if (!userData.password) {
        delete userData.password;
      }
      
      if (this.isEditing && this.selectedUser?.id) {
        this.userService.updateUser(this.selectedUser.id, userData).subscribe({
          next: () => {
            this.loadUsers();
            this.closeModal();
          },
          error: (err) => {
            this.error = 'Erreur lors de la mise à jour';
            console.error('Error updating user:', err);
          }
        });
      } else {
        this.userService.createUser(userData).subscribe({
          next: () => {
            this.loadUsers();
            this.closeModal();
          },
          error: (err) => {
            this.error = 'Erreur lors de la création';
            console.error('Error creating user:', err);
          }
        });
      }
    }
  }

  deleteUser(user: User): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer ${user.firstName} ${user.lastName}?`)) {
      this.userService.deleteUser(user.id!).subscribe({
        next: () => {
          this.loadUsers();
        },
        error: (err) => {
          this.error = 'Erreur lors de la suppression';
          console.error('Error deleting user:', err);
        }
      });
    }
  }

  trackByUserId(index: number, user: User): number {
    return user.id || index;
  }

  get filteredUsers(): User[] {
    const result = !this.searchTerm ? this.users : 
      this.users.filter(user =>
        user.firstName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        user.lastName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        user.username.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    console.log('Filtered users:', { 
      total: this.users.length, 
      filtered: result.length, 
      searchTerm: this.searchTerm 
    });
    return result;
  }

  getRoleClass(role: string): string {
    return role === 'ADMIN' ? 'role-admin' : 'role-user';
  }
}
