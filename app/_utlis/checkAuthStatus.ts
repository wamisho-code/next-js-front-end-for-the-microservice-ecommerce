// app/_hooks/useAuth.ts
"use client";
import { useSelector } from "react-redux";
import { RootState } from "../_store/store";

export function useCheckAuth() {
    const user = useSelector((state: RootState) => state.auth.user);

    // Checks if user exists AND token hasn't expired yet
    const isLoggedIn = Boolean(user && (!user.exp || user.exp * 1000 > Date.now()));

    return { isLoggedIn };
}
