import { ProfileLayout } from '@/views/ProfilePage'
import type { ReactNode } from 'react'

export default function ProfileRouteLayout({
  children,
}: {
  children: ReactNode
}) {
  return <ProfileLayout>{children}</ProfileLayout>
}
