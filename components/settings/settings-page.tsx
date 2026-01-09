"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"

interface SettingsPageProps {
  userId: string
  isPremium: boolean
  email: string
}

export default function SettingsPage({ userId, isPremium, email }: SettingsPageProps) {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<"account" | "preferences" | "privacy">("account")
  const [isLoading, setIsLoading] = useState(false)
  const [notificationsEnabled, setNotificationsEnabled] = useState(true)
  const [darkMode, setDarkMode] = useState(false)

  const handleLogout = async () => {
    setIsLoading(true)
    try {
      await fetch("/api/auth/logout", { method: "POST" })
      router.push("/login")
    } catch (error) {
      console.error("[v0] Logout error:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-white">
        <div className="max-w-4xl mx-auto px-6 py-8">
          <h1 className="text-3xl font-bold text-foreground">Settings</h1>
          <p className="mt-2 text-muted-foreground">Manage your account and preferences</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="grid grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="col-span-1">
            <nav className="space-y-2">
              {[
                { id: "account", label: "Account" },
                { id: "preferences", label: "Preferences" },
                { id: "privacy", label: "Privacy & Data" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as any)}
                  className={`w-full text-left px-4 py-2 rounded-lg transition ${
                    activeTab === item.id ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-secondary"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Main Content */}
          <div className="col-span-3">
            {activeTab === "account" && (
              <div className="space-y-6">
                <div className="bg-card rounded-lg border border-border p-6">
                  <h2 className="text-xl font-bold text-foreground mb-6">Account Information</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">Email</label>
                      <input
                        type="email"
                        value={email}
                        disabled
                        className="w-full px-4 py-2 rounded-lg border border-border bg-muted text-foreground"
                      />
                      <p className="text-xs text-muted-foreground mt-1">Your email address cannot be changed</p>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">Account Type</label>
                      <div className="flex items-center justify-between px-4 py-3 rounded-lg border border-border bg-card">
                        <span className="text-foreground">{isPremium ? "Premium" : "Free"}</span>
                        {!isPremium && (
                          <Link href="/pricing">
                            <button className="text-sm px-3 py-1 rounded bg-primary text-primary-foreground hover:bg-primary/90">
                              Upgrade
                            </button>
                          </Link>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">Member Since</label>
                      <input
                        type="text"
                        value={new Date().toLocaleDateString()}
                        disabled
                        className="w-full px-4 py-2 rounded-lg border border-border bg-muted text-foreground"
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-card rounded-lg border border-border p-6">
                  <h2 className="text-xl font-bold text-foreground mb-4">Danger Zone</h2>
                  <button
                    onClick={handleLogout}
                    disabled={isLoading}
                    className="w-full py-2 rounded-lg font-semibold bg-destructive text-destructive-foreground hover:bg-destructive/90 disabled:opacity-50"
                  >
                    {isLoading ? "Logging out..." : "Logout"}
                  </button>
                </div>
              </div>
            )}

            {activeTab === "preferences" && (
              <div className="space-y-6">
                <div className="bg-card rounded-lg border border-border p-6">
                  <h2 className="text-xl font-bold text-foreground mb-6">Preferences</h2>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between pb-4 border-b border-border">
                      <div>
                        <p className="font-semibold text-foreground">Email Notifications</p>
                        <p className="text-sm text-muted-foreground">Receive updates about your progress</p>
                      </div>
                      <button
                        onClick={() => setNotificationsEnabled(!notificationsEnabled)}
                        className={`w-12 h-6 rounded-full transition ${
                          notificationsEnabled ? "bg-primary" : "bg-muted"
                        }`}
                      >
                        <div
                          className={`w-5 h-5 rounded-full bg-white transition ${
                            notificationsEnabled ? "translate-x-6" : "translate-x-0.5"
                          }`}
                        />
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-foreground">Dark Mode</p>
                        <p className="text-sm text-muted-foreground">Coming soon</p>
                      </div>
                      <button
                        disabled
                        className={`w-12 h-6 rounded-full transition opacity-50 ${
                          darkMode ? "bg-primary" : "bg-muted"
                        }`}
                      >
                        <div
                          className={`w-5 h-5 rounded-full bg-white transition ${
                            darkMode ? "translate-x-6" : "translate-x-0.5"
                          }`}
                        />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "privacy" && (
              <div className="space-y-6">
                <div className="bg-card rounded-lg border border-border p-6">
                  <h2 className="text-xl font-bold text-foreground mb-6">Privacy & Data</h2>

                  <div className="space-y-4">
                    <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
                      <p className="text-sm text-blue-900">
                        Your exam results and performance data are encrypted and stored securely. You can request to
                        download all your data anytime.
                      </p>
                    </div>

                    <button className="w-full py-2 rounded-lg border border-border text-foreground hover:bg-secondary">
                      Download My Data
                    </button>

                    <button className="w-full py-2 rounded-lg border border-destructive text-destructive hover:bg-destructive/5">
                      Request Account Deletion
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
