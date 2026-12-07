import { BookOpen, CalendarDays, Clock, HandCoins, Phone, Users } from "lucide-react"

import type { WheelItem } from "@/lib/site-data"

export const WHEEL_ICONS: Record<WheelItem["icon"], typeof Clock> = {
  clock: Clock,
  heart: HandCoins,
  calendar: CalendarDays,
  book: BookOpen,
  users: Users,
  phone: Phone,
}
