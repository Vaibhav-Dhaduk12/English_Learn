import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, mergeMap, tap } from 'rxjs/operators';
import { of } from 'rxjs';
import { authActions } from '../actions/auth.actions';
import { AuthService } from '../../services/auth.service';

@Injectable()
export class AuthEffects {
  login$ = createEffect(() =>
    this.actions$.pipe(
      ofType(authActions.loginRequest),
      mergeMap(({ request }) =>
        this.authService.login(request).pipe(
          map((response) => {
            if (response.success && response.data) {
              this.authService.setToken(response.data.token);
              return authActions.loginSuccess({ response: response.data });
            } else {
              return authActions.loginFailure({ error: response.message || 'Login failed' });
            }
          }),
          catchError((error) => of(authActions.loginFailure({ error: error.message || 'Login failed' })))
        )
      )
    )
  );

  register$ = createEffect(() =>
    this.actions$.pipe(
      ofType(authActions.registerRequest),
      mergeMap(({ request }) =>
        this.authService.register(request).pipe(
          map((response) => {
            if (response.success && response.data) {
              this.authService.setToken(response.data.token);
              return authActions.registerSuccess({ response: response.data });
            } else {
              return authActions.registerFailure({ error: response.message || 'Registration failed' });
            }
          }),
          catchError((error) => of(authActions.registerFailure({ error: error.message || 'Registration failed' })))
        )
      )
    )
  );

  refreshToken$ = createEffect(() =>
    this.actions$.pipe(
      ofType(authActions.refreshTokenRequest),
      mergeMap(({ refreshToken }) =>
        this.authService.refreshToken({ refreshToken }).pipe(
          map((response) => {
            if (response.success && response.data) {
              this.authService.setToken(response.data.token);
              return authActions.refreshTokenSuccess({ response: response.data });
            } else {
              return authActions.refreshTokenFailure({ error: response.message || 'Token refresh failed' });
            }
          }),
          catchError((error) => of(authActions.refreshTokenFailure({ error: error.message || 'Token refresh failed' })))
        )
      )
    )
  );

  logout$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(authActions.logout),
        tap(() => {
          this.authService.clearToken();
        })
      ),
    { dispatch: false }
  );

  constructor(
    private readonly actions$: Actions,
    private readonly authService: AuthService
  ) {}
}
