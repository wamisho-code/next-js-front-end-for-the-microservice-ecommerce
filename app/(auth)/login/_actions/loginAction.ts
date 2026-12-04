"use client"
import { useLoginMutation } from "@/app/_api/_authApi/authApi";
import { LoginRequestDto } from "@/app/_dtos/LoginRequestDto";
import { setCredentials } from "@/app/_store/authSlice";
import { decodeToken } from "@/app/_utlis/decodeToken";
import { useDispatch } from "react-redux";

export function useLoginSubmit(){
  const [login,{isLoading,isSuccess,isError,error}]=useLoginMutation()
  const dispatch = useDispatch();
  const  onSubmitLogin = async (data: LoginRequestDto) => {
    try {
      const { accessToken } = await login(data).unwrap();
      const user = decodeToken(accessToken);
      localStorage.setItem("accessToken", accessToken);
      dispatch(setCredentials({ token: accessToken, user }));
      
    } catch(error){
      console.log(error);
    }
  };
  return {onSubmitLogin,isLoading,isSuccess,isError,error}
}