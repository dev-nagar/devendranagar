import { configureStore, combineReducers } from "@reduxjs/toolkit";
import storage from "redux-persist/lib/storage";
import {
  persistReducer as createPersistReducer,
  persistStore,
} from "redux-persist";
import createSagaMiddleware from "redux-saga";
import rootSaga from "./sagas"; // Ensure rootSaga is correctly imported
import authReducer from "./reducers/auth"; // Example, adjust based on your file structure

const rootReducer = combineReducers({
  auth: authReducer,
});

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["auth"],
};

const persistedReducer = createPersistReducer(persistConfig, rootReducer);

const sagaMiddleware = createSagaMiddleware();

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredPaths: ["registerProfessionalUser.payload.data"],
        ignoredActions: ["REGISTER_PROFESSIONAL_USER"],
      },
      immutableCheck: false, // Disable immutableCheck if needed
    }).concat(sagaMiddleware),
});

sagaMiddleware.run(rootSaga);

const persistor = persistStore(store);

export { persistor }; // Ensure this is only done once
