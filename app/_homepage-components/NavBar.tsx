"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSelector } from "react-redux";
import {
  ActionIcon, Anchor, Avatar, Box, Burger, Button, Container, Drawer, Group,
  Skeleton, Stack, Text, ThemeIcon, useComputedColorScheme, useMantineColorScheme,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import {
  IconMoon,
  IconShoppingBag, IconSun,
} from "@tabler/icons-react";
import { RootState } from "../_store/store";
import { useCheckAuth } from "../_utlis/checkAuthStatus";
import { useEffect, useState } from "react";

const links = [
  { label: "Home", href: "/" },
  { label: "Dashboard", href: "/dashboard" },
  //{ label: "Orders", href: "/orders" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [opened, { toggle, close }] = useDisclosure(false);
  const pathname = usePathname();
  const user = useSelector((state: RootState) => state.auth.user);
  const { setColorScheme } = useMantineColorScheme();
  const colorScheme = useComputedColorScheme("light", { getInitialValueInEffect: true });
  const [mounted, setMounted] = useState(false);
  const { isLoggedIn } = useCheckAuth();

  useEffect(() => {
    setMounted(true);
  }, []);

  const renderLink = (link: (typeof links)[number]) => {
    const active = pathname === link.href;
    return (
      <Anchor
        key={link.href}
        component={Link}
        href={link.href}
        underline="never"
        size="sm"
        fw={active ? 600 : 500}
        c={active ? "var(--mantine-primary-color-filled)" : "dimmed"}
        py={6}
        style={{
          borderBottom: `2px solid ${active ? "var(--mantine-primary-color-filled)" : "transparent"}`,
        }}
        aria-current={active ? "page" : undefined}
        onClick={close}
      >
        {link.label}
      </Anchor>
    );
  };

  return (
    <Box
      component="header"
      h={68}
      pos="sticky"
      top={0}
      style={{
        zIndex: 100,
        background: "color-mix(in srgb, var(--mantine-color-body) 80%, transparent)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--mantine-color-default-border)",
      }}
    >
      <Container size="lg" h="100%">
        <Group h="100%" justify="space-between" wrap="nowrap">
          <Group gap="xs" wrap="nowrap">
            <Burger opened={opened} onClick={toggle} hiddenFrom="md" size="sm" aria-label="Toggle menu" />
            <Link href="/" aria-label="ShopEvents home" style={{ color: "inherit", textDecoration: "none" }}>
              <Group gap={8} wrap="nowrap">
                <ThemeIcon size={36} radius="md" variant="gradient">
                  <IconShoppingBag size={20} />
                </ThemeIcon>
                <Text fw={800} size="lg" visibleFrom="xs">ShopEvents</Text>
              </Group>
            </Link>
          </Group>

          <Group gap="xl" visibleFrom="md" wrap="nowrap">
            {links.map(renderLink)}
          </Group>

          <Group gap="sm" wrap="nowrap">
            <ActionIcon
              variant="default"
              size={38}
              radius="xl"
              aria-label="Toggle color scheme"
              onClick={() => setColorScheme(colorScheme === "light" ? "dark" : "light")}
            >
              <Box darkHidden lh={0}><IconMoon size={18} /></Box>
              <Box lightHidden lh={0}><IconSun size={18} /></Box>
            </ActionIcon>

            {!mounted ? (
              <Skeleton height={38} width={38} circle />
            ) : isLoggedIn && user?.email ? (
              <Avatar component={Link} href="/profile" size={38} radius="xl" variant="gradient" aria-label="Open profile">
                {user.email.charAt(0).toUpperCase()}
              </Avatar>
            ) : (
              <Button component={Link} href="/login" radius="xl" variant="gradient">
                Login
              </Button>
            )}
          </Group>
        </Group>
      </Container>

      <Drawer opened={opened} onClose={close} title="Menu" size={260} hiddenFrom="md">
        <Stack gap="md" align="flex-start">
          {links.map(renderLink)}
        </Stack>
      </Drawer>
    </Box>
  );
}
