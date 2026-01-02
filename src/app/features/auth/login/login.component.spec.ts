import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoginComponent } from './login.component';
import { AuthService } from '../../../core/auth/auth.service';
import { Router } from '@angular/router';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  let router: Router;

  const authServiceMock = {
    login: () =>
      of({
        accessToken: 'token',
        user: { id: '1', email: 'test@test.com', role: 'USER' },
      }),
    storeSession: jasmine.createSpy('storeSession'),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginComponent],
      providers: [
        { provide: AuthService, useValue: authServiceMock },
        provideRouter([]), 
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);

    spyOn(router, 'navigate'); 

    fixture.detectChanges();
  });

  it('should login and redirect', () => {
    component.form.setValue({
      email: 'test@test.com',
      password: 'password123',
    });

    component.submit();

    expect(authServiceMock.storeSession).toHaveBeenCalled();
    expect(router.navigate).toHaveBeenCalledWith(['/']);
  });
});
