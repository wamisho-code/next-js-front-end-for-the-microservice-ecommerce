"use client"

import { useDeleteAccountMutation } from "@/app/_api/_authApi/authApi"
import { useRouter } from "next/router"

export function deleteAccountAction(){
    const[deleteAccount,{isLoading,isSuccess,isError,error}]=useDeleteAccountMutation()
    const router = useRouter();

}