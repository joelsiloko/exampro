import { getCurrentUser } from "@/lib/auth"
import PricingPage from "@/components/pricing/pricing-page"

export default async function Pricing() {
  const user = await getCurrentUser()

  return <PricingPage user={user} />
}
