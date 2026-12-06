"use client"
import { Anchor, Button, Container, Divider, Group, Stack, Text, Title } from "@mantine/core";
import Link from "next/link";
import { DashBoardAnalytics } from "./_component/dashboardAnalytics";
import { IconPlus } from "@tabler/icons-react";

export default function DashBoardPage(){
    return (
        <Container size="lg" py={48}>
            <Group justify="space-between" gap="lg">
                <div>
                    <Title order={2}>Dashboard</Title>
                    <Text c="dimmed">Overview of your products and sales.</Text>
                </div>

                <Button
                    component={Link}
                    href="/dashboard/post-product"
                    variant="gradient"
                    leftSection={<IconPlus size={16} />}
                >
                    Post product
                </Button>
            </Group>

            <Divider my={32} />

            <DashBoardAnalytics />
        </Container>
    );
}