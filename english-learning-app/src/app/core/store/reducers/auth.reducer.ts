import { createReducer, on } from '@ngrx/store';
import { authActions } from '../actions/auth.actions';
import { AuthResponse } from '../../models/common.model';

export interface AuthState {
  currentUser: AuthResponse | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export const initialAuthState: AuthState = {
  currentUser: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
};

export const authReducer = createReducer(
  initialAuthState,
  
  on(authActions.loginRequest, (state) => ({
    ...state,
    isLoading: true,
    error: null,
  })),
  
  on(authActions.loginSuccess, (state, { response }) => ({
    ...state,
    isLoading: false,
    isAuthenticated: true,
    currentUser: response,
    error: null,
  })),
  
  on(authActions.loginFailure, (state, { error }) => ({
    ...state,
    isLoading: false,
    isAuthenticated: false,
    error,
  })),
  
  on(authActions.registerRequest, (state) => ({
    ...state,
    isLoading: true,
    error: null,
  })),
  
  on(authActions.registerSuccess, (state, { response }) => ({
    ...state,
    isLoading: false,
    isAuthenticated: true,
    currentUser: response,
    error: null,
  })),
  
  on(authActions.registerFailure, (state, { error }) => ({
    ...state,
    isLoading: false,
    isAuthenticated: false,
    error,
  })),
  
  on(authActions.logout, () => initialAuthState),
  
  on(authActions.refreshTokenRequest, (state) => ({
    ...state,
    isLoading: true,
    error: null,
  })),
  
  on(authActions.refreshTokenSuccess, (state, { response }) => ({
    ...state,
    isLoading: false,
    currentUser: response,
    error: null,
  })),
  
  on(authActions.refreshTokenFailure, (state, { error }) => ({
    ...state,
    isLoading: false,
    error,
  })),
  
  on(authActions.clearError, (state) => ({
    ...state,
    error: null,
  }))
);
