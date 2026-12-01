import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type AuthStatus = | 'idle' | 'loading' | 'authenticated' | 'error';

export interface AuthUser {
    id: string;
    phone: string;
    name: string;
}

export interface AuthState {
    phone: string;
    accessToken: string | null;
    refreshToken: string | null;
    user: AuthUser | null;

    requestOtpStatus: AuthStatus;
    verifyOtpStatus: AuthStatus;

    otpSent: boolean;
    isAuthenticated: boolean;

    requestOtpError: string | null;
    verifyOtpError: string | null;
};

const initialState: AuthState = {
    phone: '',
    accessToken: null,
    refreshToken: null,
    user: null,

    requestOtpStatus: 'idle',
    verifyOtpStatus: 'idle',


    otpSent: false,
    isAuthenticated: false,

    requestOtpError: null,
    verifyOtpError: null
};

const authSlice = createSlice({
    name: 'auth',
    initialState,

    reducers: {
        // Request Otp
        requestOtp: (
            state,
            action: PayloadAction<{ phone: string }>,
        ) => {
            state.phone = action.payload.phone;
            state.requestOtpStatus = 'loading';
            state.requestOtpError = null;
            state.otpSent = false
        },

        requestOtpSuccess: state => {
            state.requestOtpStatus = 'idle';
            state.otpSent = true;
            state.requestOtpError = null
        },

        requestOtpFailure: (state, action: PayloadAction<string>) => {
            state.requestOtpStatus = 'error';
            state.requestOtpError = action.payload;
            state.otpSent = false
        },

        // verify Otp
        verifyOtp: (state, action: PayloadAction<{ phone: string; otp: string }>) => {
            state.phone = action.payload.phone;
            state.verifyOtpStatus = 'loading';
            state.verifyOtpError = null;
        },

        verifyOtpSuccess: (state, action: PayloadAction<{
            accessToken: string,
            refreshToken: string,
            user: AuthUser
        }>,
        ) => {
            state.accessToken = action.payload.accessToken;
            state.refreshToken = action.payload.refreshToken;
            state.user = action.payload.user;

            state.isAuthenticated = true;
            state.verifyOtpStatus = 'authenticated';
            state.verifyOtpError = null;
            state.otpSent = false
        },

        verifyOtpFailure: (
            state,
            action: PayloadAction<string>,
        ) => {
            state.verifyOtpStatus = 'error';
            state.verifyOtpError = action.payload;
        },

        clearAuthErrors: state => {
            state.requestOtpError = null;
            state.verifyOtpError = null;
            state.requestOtpStatus = 'idle';
            state.verifyOtpStatus = 'idle';
        },
        logout: () => initialState,
    }
})

export const {
    requestOtp,
    requestOtpSuccess,
    requestOtpFailure,
    verifyOtp,
    verifyOtpSuccess,
    verifyOtpFailure,
    clearAuthErrors,
    logout
} = authSlice.actions;

export default authSlice.reducer;