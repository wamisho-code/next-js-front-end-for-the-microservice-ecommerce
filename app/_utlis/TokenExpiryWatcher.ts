"use client"
import { useSelector } from "react-redux";
import { useEffect } from "react";
import { RootState, store } from "../_store/store";
import { logout } from "../_store/authSlice";

export function TokenExpiryWatcher() {
  const exp = useSelector((state: RootState) => state.auth.user?.exp);

  useEffect(() => {
    if (!exp) return;

    const timer = setTimeout(() => {
      localStorage.removeItem("accessToken");
      store.dispatch(logout());
    }, Math.max(exp * 1000 - Date.now(), 0));

    return () => clearTimeout(timer);
  }, [exp]);

  return null;
}