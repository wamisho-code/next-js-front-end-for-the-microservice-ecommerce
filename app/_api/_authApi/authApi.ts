import { LoginRequestDto } from "@/app/_dtos/LoginRequestDto";
import { LoginReponseDto } from "@/app/_dtos/LoginResponse";
import { RegisterDto } from "@/app/_dtos/RegisterDto";
import { authBaseApi } from "@/app/_store/baseApis/authBaseApi";
export const authApi = authBaseApi.injectEndpoints({
    endpoints: (builder) => ({
        login: builder.mutation<LoginReponseDto, LoginRequestDto>({
            query: (loginData) => ({
                url: "/login",
                method: "POST",
                body: loginData,
            }),
        }),

        register: builder.mutation<string, RegisterDto>({
            query: (registerData) => ({
                url: "/register",
                method: "POST",
                body: registerData,
            }),
        }),
        deleteAccount:builder.mutation<boolean,number>({
            query:(id)=>({
               url: `/delete-account/${id}`,
               method:"DELETE",
            }),
            invalidatesTags:["User"]
        })
    }),
});

export const {
    useLoginMutation,
    useRegisterMutation,
    useDeleteAccountMutation
} = authApi;
