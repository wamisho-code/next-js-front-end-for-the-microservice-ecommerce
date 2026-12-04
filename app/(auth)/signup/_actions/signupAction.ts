"use client"
import { useRegisterMutation } from "@/app/_api/_authApi/authApi";
import { RegisterDto } from "@/app/_dtos/RegisterDto";
import { notifications } from "@mantine/notifications";
export  function useRegisterSubmit(){
    const [register,{isLoading,isSuccess,isError,error}]= useRegisterMutation();
    const onSubmitRegister = async (data: RegisterDto) => {
        
        try{
            await register(data).unwrap();      
        }
        catch(error){
            console.log(`Error: ${error}`)
        }
    };
    return { onSubmitRegister, isLoading, isSuccess, isError,error };

}