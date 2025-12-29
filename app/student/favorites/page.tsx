import { redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import FavoritesList from "@/components/student/favorites-list"

export default async function FavoritesPage() {
  const user = await getCurrentUser()

  if (!user || user.role !== "student") {
    redirect("/login")
  }

  return <FavoritesList userId={user.userId} isPremium={user.isPremium} />
}
