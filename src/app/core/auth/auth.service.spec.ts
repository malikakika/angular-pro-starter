import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';
import { provideHttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    environment.mockAuth = true;

    TestBed.configureTestingModule({
      providers: [AuthService, provideHttpClient()],
    });

    service = TestBed.inject(AuthService);
    localStorage.clear();
  });

  it('should login with mock auth', (done) => {
    service.login({ email: 'test@test.com', password: '12345678' })
      .subscribe(res => {
        expect(res.accessToken).toBeTruthy();
        expect(res.user.email).toBe('test@test.com');
        done();
      });
  });

  it('should store and retrieve user session', () => {
    service.storeSession({
      accessToken: 'token',
      user: { id: '1', email: 'a@a.com', role: 'ADMIN' },
    });

    const user = service.getUser();
    expect(user?.role).toBe('ADMIN');
  });
});
