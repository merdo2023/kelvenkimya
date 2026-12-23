import { setRequestLocale } from 'next-intl/server'
import { PicklingCategoryPage, picklingMetadata } from '@/views/PicklingCategoryPage'

type Props = { params: Promise<{ locale: string }> }
export async function generateMetadata({ params }: Props) {
  return picklingMetadata((await params).locale)
}
export default async function Page({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  return <PicklingCategoryPage locale={locale} />
}
