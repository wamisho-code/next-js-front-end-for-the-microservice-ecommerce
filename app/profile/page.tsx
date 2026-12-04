"use client";

import {
  Avatar, Button, Container, Divider, Group, SimpleGrid, Stack, Text, Title,
} from "@mantine/core";
import { IconLogout, IconTrash } from "@tabler/icons-react";
import { useFetchProfileAction } from "./_actions/fetchProfile";
import PageLoader from "../_ui_util_components/loadingPage";
import Link from "next/link";
import { useMounted } from "@mantine/hooks";



export default function ProfilePage() {
    const mounted= useMounted()

    const { profile, isLoading, isSuccess,isUninitialized, isError, error, refetch }=useFetchProfileAction()
    if(!mounted)
        return <PageLoader />;

    if (isUninitialized) {
        return (
        <Container size="lg" py={80}>
            <Stack align="center" gap="sm">
            <Title order={3}>Not logged in</Title>
            <Text c="dimmed">Please log in to view your profile.</Text>
            <Button component={Link} href="/login">Go to Login</Button>
            </Stack>
        </Container>
        );
    }

    
    if (isLoading) {
    return <PageLoader />;
    }
    if (!profile || isError || error) {
        return (
            <Container size="lg" py={80}>
            <Stack align="center" gap="sm">
                <Title order={3}>{isError ? "Couldn't load profile" : "Profile not found"}</Title>
                <Text c="dimmed">Please try again.</Text>
                <Button onClick={() => refetch()}>Retry</Button>
            </Stack>
            </Container>
        );
    }

  
    const details = [
        { label: "Full name", value: profile?.fullName },
        { label: "Email", value: profile?.email },
        { label: "Phone", value: profile?.phone },
        ];
    return (
        <Container size="lg" py={48}>
        <Group justify="space-between" gap="lg">
            <Group gap="lg">
            <Avatar size={96} radius={96} variant="gradient">
                {profile.fullName.charAt(0).toUpperCase()}
            </Avatar>
            <div>
                <Title order={2}>{profile.fullName}</Title>
                <Text c="dimmed">{profile.email}</Text>
            </div>
            </Group>

            <Button variant="default" leftSection={<IconLogout size={16} />}>
            Logout
            </Button>
        </Group>

        <Divider my={32} />

        <Title order={4} mb="lg">Personal information</Title>
        <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="xl">
            {details.map((item) => (
            <div key={item.label}>
                <Text size="sm" c="dimmed">{item.label}</Text>
                <Text fw={500} style={{ overflowWrap: "anywhere" }}>{item.value}</Text>
            </div>
            ))}
        </SimpleGrid>

        <Divider my={32} />

        <Group justify="space-between">
            <div>
            <Title order={4}>Delete account</Title>
            <Text size="sm" c="dimmed">This permanently removes your account.</Text>
            </div>
            <Button color="red" variant="light" leftSection={<IconTrash size={16} />}>
            Delete account
            </Button>
        </Group>
        </Container>
    );
    
    
}