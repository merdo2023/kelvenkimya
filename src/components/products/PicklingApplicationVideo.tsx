type Props = { locale: string; src?: string; poster?: string; captionsSrc?: string }

export function PicklingApplicationVideo({ locale, src, poster, captionsSrc }: Props) {
  if (!src) return null
  const title = locale === 'en' ? 'Pickling Field Application Video' : 'Pickling Saha Uygulama Videosu'
  return <section className="mt-10" aria-labelledby="pickling-video-title"><h3 id="pickling-video-title" className="mb-5 text-xl font-bold text-navy">{title}</h3><video controls playsInline preload="none" poster={poster} aria-label={title} className="max-h-[75vh] w-full rounded-xl bg-navy"><source src={src} /><track kind="captions" src={captionsSrc} srcLang={locale} /></video></section>
}
