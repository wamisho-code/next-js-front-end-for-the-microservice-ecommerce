"use client"

import { logout } from "@/app/_store/authSlice"
import { useRouter } from "next/navigation"
import { useDispatch } from "react-redux"

export function logoutAction(){
    var dispatch=  useDispatch()
    var router = useRouter();
    dispatch(logout());
    router.replace("/login")
}