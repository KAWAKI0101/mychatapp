import type { SagaIterator } from "redux-saga";
import { requestOtpApi, verifyOtpApi } from "../services/authService";
import { requestOtp, requestOtpFailure, requestOtpSuccess, verifyOtp, verifyOtpFailure, verifyOtpSuccess } from "./authSlice";
import type { PayloadAction } from '@reduxjs/toolkit';
import { call, put, takeLatest } from "redux-saga/effects";

const getErrorMessage = (error: unknown): string => {
        return error instanceof Error ? error.message : 'An unknown error occurred';
};

function* handleRequestOtp(action: PayloadAction<{phone:string}>,): SagaIterator{
    try{
        yield call(requestOtpApi, action.payload.phone);
        yield put(requestOtpSuccess());
    }
    catch (error:unknown) {
        yield put(requestOtpFailure(getErrorMessage(error)))
    }
}

// verify otp saga

function* handleVerifyOtp(action: PayloadAction<{phone:string, otp:string}>,): SagaIterator{
    try {
    const response = yield call(
      verifyOtpApi,
      action.payload.phone,
      action.payload.otp,
    );

    yield put(
      verifyOtpSuccess({
        accessToken: response.accessToken,
        refreshToken: response.refreshToken,
        user: response.user,
      }),
    );
  } catch (error: unknown) {
    yield put(verifyOtpFailure(getErrorMessage(error)));
  }
}


export function* authSaga(): SagaIterator{
    yield takeLatest(requestOtp.type, handleRequestOtp);
    yield takeLatest(verifyOtp.type, handleVerifyOtp);
}