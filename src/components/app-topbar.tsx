"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { LogOut, MessagesSquare } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { createClient } from "@/utils/supabase/client"

interface UserData {
  full_name: string
  avatar_url: string
  email: string
  id: string
}

const links = [
  { title: "Resumen", href: "/" },
  { title: "Mi bandeja", href: "/mi-bandeja" },
  { title: "Bitácora", href: "/bitacora" },
  { title: "Respuestas", href: "/respuestas" },
  { title: "Insumos", href: "/insumos" },
]

export function AppTopbar() {
  const supabase = createClient()
  const router = useRouter()
  const pathname = usePathname()
  const [userData, setUserData] = useState<UserData | null>(null)
  const [fallBackAvatar, setFallbackAvatar] = useState<string>("")

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const { data: { user }, error: authError } = await supabase.auth.getUser()
        if (authError) throw authError
        if (!user) return

        const { data: profile } = await supabase
          .from("users")
          .select("*")
          .eq("id", user.id)
          .single()

        if (profile) {
          setUserData(profile as UserData)
          setFallbackAvatar(profile.full_name?.[0] || "U")
        } else {
          setUserData({
            id: user.id,
            email: user.email || "",
            full_name: user.email || "Usuario",
            avatar_url: "",
          })
          setFallbackAvatar(user.email?.[0]?.toUpperCase() || "U")
        }
      } catch (error) {
        console.error("Error fetching user data:", (error as Error).message)
      }
    }

    fetchUserData()
  }, [supabase])

  const signOut = async () => {
    const { error } = await supabase.auth.signOut()
    if (!error) router.push("/sign-in")
  }

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href)

  return (
    <header className="bg-white">
    <div className="page-frame flex flex-wrap items-center gap-4 py-3">
      <div className="flex items-center gap-3">
        <div className="size-9 rounded-full bg-uzu-cian grid place-items-center">
          <MessagesSquare className="size-4.5 text-black" />
        </div>
        <div className="grid leading-tight">
          <span className="font-display font-extrabold">Atención Ciudadana</span>
          <span className="text-xs text-uzu-gris">Gobierno de Zapopan</span>
        </div>
      </div>
      <nav className="order-last w-full overflow-x-auto flex gap-1 md:order-none md:w-auto md:mx-auto">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={`min-h-11 px-4 rounded-full font-display font-bold text-sm inline-flex items-center shrink-0 ${
              isActive(l.href) ? "bg-uzu-tinta text-white" : ""
            }`}
          >
            {l.title}
          </Link>
        ))}
      </nav>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="rounded-full cursor-pointer ml-auto md:ml-0">
            <Avatar className="size-9">
              <AvatarImage src={userData?.avatar_url} alt={userData?.full_name} />
              <AvatarFallback className="bg-uzu-cian-c">{fallBackAvatar}</AvatarFallback>
            </Avatar>
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="min-w-56 rounded-lg" align="end" sideOffset={4}>
          <DropdownMenuLabel className="font-normal">
            <div className="grid text-sm leading-tight">
              <span className="truncate font-medium">{userData?.full_name}</span>
              <span className="truncate text-xs">{userData?.email}</span>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={signOut}>
            <LogOut />
            Cerrar sesión
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
    </header>
  )
}
