"use client"
import { useSelector } from "react-redux";
import PostProduuctForm from "./_component/PostProductForm";
import { useCheckAuth } from "@/app/_utlis/checkAuthStatus";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

export default function PostProductPage() {
    const { isLoggedIn } = useCheckAuth();
    const router = useRouter();
    const pathname = usePathname(); 

    useEffect(() => {
        if (!isLoggedIn) {
            router.push(`/login?callbackUrl=${encodeURIComponent(pathname)}`);
        }
    }, [isLoggedIn, router]);

    if (!isLoggedIn) {
        return null;
    }

    return <PostProduuctForm />;
}