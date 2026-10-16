import { useMutation } from "@tanstack/react-query"
import { useAuth } from "@/contexts/auth"

export const useSignout = () => {
  const { signout } = useAuth()

  return useMutation({
    mutationFn: signout,
  })
}
