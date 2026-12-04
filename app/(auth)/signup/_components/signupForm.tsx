"use client";
import Link from "next/link";
import {
  Anchor, Button, Container, Paper, PasswordInput, Stack, Text, TextInput, Title,
} from "@mantine/core";
import { IconCheck, IconLock, IconMail, IconPhone, IconUser, IconX } from "@tabler/icons-react";
import { RegisterDto } from "@/app/_dtos/RegisterDto";
import { registerSchema } from "../_schema/signup-schema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRegisterSubmit } from "../_actions/signupAction";
import { useEffect } from "react";
import { notifications } from "@mantine/notifications";
import { useRouter } from "next/navigation";
import { getErrorMessage } from "@/app/_utlis/getErrorMessage";

const errorStyles = {
  label: { marginBottom: 4 },
  error: { marginTop: 6, fontSize: "var(--mantine-font-size-xs)", fontWeight: 500 },
};

export default function SignupForm() {
  const { onSubmitRegister, isLoading, isSuccess,isError,error } = useRegisterSubmit();
  const router= useRouter()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterDto>({
    resolver: zodResolver(registerSchema),
    mode: "onTouched",
    defaultValues: { fullName: "", email: "", password: "", phone: "" },
  });
  useEffect(()=>{
    if(isSuccess){

      notifications.show({
        title:"Registration",
        message:"Registered successfully!",
        color:"green",
        icon:<IconCheck size={18}/>
      });
      router.push("/login");
    }
    if(isError){
      
      notifications.show({
        title:"Registration",
        message:getErrorMessage(error),
        color:"red",
        icon:<IconX size={18}/>
      });
    }
  },[isSuccess,isError,router,error]);

  
  return (
    <Container size={440} py={48}>
      <Paper withBorder shadow="md" radius="lg" p={{ base: "lg", sm: "xl" }}>
        <Title order={2} ta="center">Create account</Title>
        <Text c="dimmed" size="sm" ta="center" mt={4} mb="xl">
          Fill in your details to get started
        </Text>

        <form onSubmit={handleSubmit(onSubmitRegister)} noValidate>
          <Stack gap="md">
            <TextInput
              label="Full name"
              placeholder="Abebe Kebede"
              autoComplete="name"
              withAsterisk
              leftSection={<IconUser size={16} />}
              styles={errorStyles}
              error={errors.fullName?.message}
              {...register("fullName")}
            />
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
            <TextInput
              label="Phone"
              type="tel"
              placeholder="0912345678"
              autoComplete="tel"
              withAsterisk
              leftSection={<IconPhone size={16} />}
              styles={errorStyles}
              error={errors.phone?.message}
              {...register("phone")}
            />
            <PasswordInput
              label="Password"
              placeholder="At least 8 characters"
              autoComplete="new-password"
              withAsterisk
              leftSection={<IconLock size={16} />}
              styles={errorStyles}
              error={errors.password?.message}
              {...register("password")}
            />
            <Button type="submit" fullWidth mt="sm" variant="gradient" loading={isLoading}>
              Register
            </Button>
          </Stack>
        </form>

        <Text size="sm" ta="center" mt="lg">
          Already have an account?{" "}
          <Anchor component={Link} href="/login" fw={600}>Login</Anchor>
        </Text>
      </Paper>
    </Container>
  );
}
