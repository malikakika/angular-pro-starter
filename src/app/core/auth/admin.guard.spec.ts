import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { AdminGuard } from './admin.guard';
import { AuthService } from './auth.service';

describe('AdminGuard', () => {
  let guard: AdminGuard;
  const routerSpy = { navigate: jasmine.createSpy('navigate') };

  const authServiceMock = {
    getUser: () => ({ role: 'ADMIN' }),
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        AdminGuard,
        { provide: AuthService, useValue: authServiceMock },
        { provide: Router, useValue: routerSpy },
      ],
    });

    guard = TestBed.inject(AdminGuard);
  });

  it('should allow access for ADMIN', () => {
    expect(guard.canActivate()).toBeTrue();
  });
});
