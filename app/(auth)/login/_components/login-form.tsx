"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Alert, Anchor, Button, Container, Paper, PasswordInput, Stack, Text, TextInput, Title,
} from "@mantine/core";
import { IconAlertCircle, IconCheck, IconLock, IconMail, IconX } from "@tabler/icons-react";
import { LoginRequestDto } from "@/app/_dtos/LoginRequestDto";
import { loginSchema } from "../_schema/login-schema";
import { useLoginMutation } from "@/app/_api/_authApi/authApi";
import { decodeToken } from "@/app/_utlis/decodeToken";
import { setCredentials } from "@/app/_store/authSlice";
import { useLoginSubmit } from "../_actions/loginAction";
import { useEffect } from "react";
import { notifications } from "@mantine/notifications";
import { getErrorMessage } from "@/app/_utlis/getErrorMessage";

const errorStyles = {
  label: { marginBottom: 4 },
  error: { marginTop: 6, fontSize: "var(--mantine-font-size-xs)", fontWeight: 500 },
};
export default function LoginForm() {
  const searchParams= useSearchParams()
  const callBackUrl= searchParams.get("callbackUrl") || "/";
  const {onSubmitLogin,isLoading,isSuccess,isError,error}= useLoginSubmit();
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginRequestDto>({
    resolver: zodResolver(loginSchema),
    mode: "onTouched",
    defaultValues: { email: "", password: "" },
  });

  useEffect(()=>{
    if(isSuccess){

      notifications.show({
        title:"Registration",
        message:"Login successfully!",
        color:"green",
        icon:<IconCheck size={18}/>
      });
      router.replace(callBackUrl);
    }
    if(isError){
      
      notifications.show({
        title:"Login",
        message:getErrorMessage(error),
        color:"red",
        icon:<IconX size={18}/>
      });
    }
  },[isSuccess,isError,error,router])

  return (
    <Container size={440} py={48}>
      <Paper withBorder shadow="md" radius="lg" p={{ base: "lg", sm: "xl" }}>
        <Title order={2} ta="center">Welcome back</Title>
        <Text c="dimmed" size="sm" ta="center" mt={4} mb="xl">
          Log in to your account
        </Text>

        <form onSubmit={handleSubmit(onSubmitLogin)} noValidate>
          <Stack gap="md">
          
            <TextInput
              label="Email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              withAsterisk
              leftSection={<IconMail size={16} />}
              styles={errorStyles}
              error={errors.email?.message}
              {...register("email")}
            />
            <PasswordInput
              label="Password"
              placeholder="Your password"
              autoComplete="current-password"
              withAsterisk
              leftSection={<IconLock size={16} />}
              styles={errorStyles}
              error={errors.password?.message}
              {...register("password")}
            />
            <Button type="submit" fullWidth mt="sm" variant="gradient" loading={isLoading}>
              Login
            </Button>
          </Stack>
        </form>

        <Text size="sm" ta="center" mt="lg">
          Don&apos;t have an account?{" "}
          <Anchor component={Link} href="/signup" fw={600}>Register</Anchor>
        </Text>
      </Paper>
    </Container>
  );
}
