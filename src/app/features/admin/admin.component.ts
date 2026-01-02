import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/auth/auth.service';
import { User } from '../../core/auth/auth.models';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';

interface AdminUser extends User {
  status: 'active' | 'disabled';
}

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, NavbarComponent],
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.scss'],
})
export class AdminComponent {
  currentUser: User | null;
  users: AdminUser[] = [
    {
      id: '1',
      email: 'admin@demo.com',
      role: 'ADMIN',
      status: 'active',
    },
    {
      id: '2',
      email: 'user@demo.com',
      role: 'USER',
      status: 'active',
    },
    {
      id: '3',
      email: 'disabled@demo.com',
      role: 'USER',
      status: 'disabled',
    },
  ];

  constructor(private authService: AuthService) {
    this.currentUser = this.authService.getUser();
  }
}
