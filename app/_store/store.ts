import { configureStore } from "@reduxjs/toolkit";
import { authBaseApi } from "./baseApis/authBaseApi";
import authReducer from "./authSlice";
import { userBaseApi } from "./baseApis/userBaseApi";
import { productBaseApi } from "./baseApis/productBaseApi";
export const store= configureStore({
    reducer:{
        auth:authReducer,
        [authBaseApi.reducerPath]:authBaseApi.reducer,
        [userBaseApi.reducerPath]: userBaseApi.reducer,
        [productBaseApi.reducerPath]:productBaseApi.reducer,
    },
    middleware:(getDefaultMiddleware)=>
        getDefaultMiddleware().concat(
            authBaseApi.middleware,
            userBaseApi.middleware,
            productBaseApi.middleware,
        ),
});
export type RootState= ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;