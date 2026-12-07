"use client";

import { notifications } from "@mantine/notifications";
import { IconBell } from "@tabler/icons-react";
import { useNotificationListener } from "./notificationAction";

export default function NotificationListener() {
    useNotificationListener((n) => {
        notifications.show({
            autoClose: false,
            title: n.title,
            message: n.message,
            color: "blue",
            icon: <IconBell size={18} />,
        });
    });

    return null;
}