"use client";

import { useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import { HubConnectionBuilder, LogLevel } from "@microsoft/signalr";
import type { RootState } from "@/app/_store/store";
import type { OrderPlacedNotificationMessage } from "@/app/_dtos/OrderPlacedNotificationMessage";

export function useNotificationListener(
    onReceive: (message: OrderPlacedNotificationMessage) => void,
) {
    const token = useSelector((state: RootState) => state.auth.token);

    const handlerRef = useRef(onReceive);
    useEffect(() => {
        handlerRef.current = onReceive;
    }, [onReceive]);

    useEffect(() => {
        if (!token) return;

        const connection = new HubConnectionBuilder()
            .withUrl(`${process.env.NEXT_PUBLIC_NOTIFICATION_API_URL}/hubs/notifications`, {
                accessTokenFactory: () => token,
                withCredentials: false,
            })
            .withAutomaticReconnect()
            .configureLogging(LogLevel.Warning)
            .build();

        connection.on("ReceiveNotification", (message: OrderPlacedNotificationMessage) => {
            handlerRef.current(message);
        });

        let cleanedUp = false;
        connection.start().catch((err) => {
            if (!cleanedUp) console.error("SignalR connection failed:", err);
        });

        return () => {
            cleanedUp = true;
            connection.off("ReceiveNotification");
            connection.stop();
        };
    }, [token]);
}