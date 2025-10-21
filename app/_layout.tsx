import { Stack, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import "./global.css"
function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const isAuth = false;  
  
  useEffect(() => {
     setMounted(true);
   }, []);

  useEffect(() => {
    if (mounted && !isAuth) {
      router.replace("/auth");
    }
  }, [mounted, isAuth, router]);
  return <>{children}</>;
}

export default function RootLayout() {
  return (
    <AuthGuard>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </AuthGuard>
  );
}
