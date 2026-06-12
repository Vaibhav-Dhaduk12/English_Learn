import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { AuthResponse, LoginRequest, RegisterRequest } from '../../models/common.model';

export const authActions = createActionGroup({
  source: 'Auth',
  events: {
    'Login Request': props<{ request: LoginRequest }>(),
    'Login Success': props<{ response: AuthResponse }>(),
    'Login Failure': props<{ error: string }>(),
    
    'Register Request': props<{ request: RegisterRequest }>(),
    'Register Success': props<{ response: AuthResponse }>(),
    'Register Failure': props<{ error: string }>(),
    
    'Logout': emptyProps(),
    
    'Refresh Token Request': props<{ refreshToken: string }>(),
    'Refresh Token Success': props<{ response: AuthResponse }>(),
    'Refresh Token Failure': props<{ error: string }>(),
    
    'Clear Error': emptyProps(),
  },
});
