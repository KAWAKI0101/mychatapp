import { authSaga } from "../features/auth/redux/authSaga";
import type { SagaIterator } from "redux-saga";
import { all, fork } from "redux-saga/effects";

export default function* rootSaga(): SagaIterator {
  yield all([fork(authSaga)]);
}