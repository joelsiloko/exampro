"use client"

import { useEffect, useState } from "react"

interface FavoritesListProps {
  userId: string
  isPremium: boolean
}

export default function FavoritesList({ userId, isPremium }: FavoritesListProps) {
  const [favorites, setFavorites] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const response = await fetch("/api/favorites/list")
        const data = await response.json()
        if (data.success) {
          setFavorites(data.favoriteIds)
        }
      } catch (error) {
        console.error("[v0] Fetch favorites error:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchFavorites()
  }, [])

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#0a0e27" }}>
      {/* Header */}
      <div className="border-b" style={{ borderColor: "#1a1f3a" }}>
        <div className="max-w-7xl mx-auto px-6 py-8">
          <h1 className="text-4xl font-bold" style={{ color: "#ffffff" }}>
            Favorite Questions
          </h1>
          <p className="mt-2" style={{ color: "#7a8dc8" }}>
            {favorites.length} questions saved
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {loading ? (
          <div style={{ color: "#7a8dc8" }}>Loading...</div>
        ) : favorites.length === 0 ? (
          <div
            className="p-12 text-center rounded-xl"
            style={{ backgroundColor: "#0f1229", border: "1px solid #1a1f3a" }}
          >
            <p style={{ color: "#7a8dc8" }} className="mb-4">
              You haven't favorited any questions yet
            </p>
            <a href="/student" style={{ color: "#14c7a3" }} className="font-semibold">
              Browse exams →
            </a>
          </div>
        ) : (
          <div className="space-y-4">
            {favorites.map((id) => (
              <div
                key={id}
                className="p-6 rounded-xl"
                style={{ backgroundColor: "#0f1229", border: "1px solid #1a1f3a" }}
              >
                <div className="flex items-center justify-between">
                  <p style={{ color: "#ffffff" }}>{id}</p>
                  {isPremium && (
                    <button style={{ color: "#14c7a3" }} className="font-semibold">
                      Export
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {isPremium && (
          <button
            className="mt-8 w-full py-3 rounded-lg font-semibold"
            style={{ backgroundColor: "#14c7a3", color: "#0a0e27" }}
          >
            Export All to PDF
          </button>
        )}
      </div>
    </div>
  )
}
