'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import { X, ZoomIn } from 'lucide-react'
import { picklingPhotos } from '@/data/pickling'

export function PicklingGallery({ locale }: { locale: string }) {
  const tr = locale !== 'en'
  const dialog = useRef<HTMLDialogElement>(null)
  const [active, setActive] = useState(0)
  const [isOpen, setIsOpen] = useState(false)
  const current = picklingPhotos[active]
  function tile(index: number, comparison = false) {
    const photo = picklingPhotos[index]
    const stage = photo.stage === 'before' ? (tr ? 'Uygulama öncesi' : 'Before treatment') : photo.stage === 'after' ? (tr ? 'Uygulama sonrası' : 'After treatment') : (tr ? 'Saha uygulaması' : 'Field application')
    return <figure key={photo.src} className="overflow-hidden rounded-xl border border-border bg-white">
      <button type="button" onClick={() => { setActive(index); setIsOpen(true); dialog.current?.showModal() }} aria-label={`${tr ? 'Fotoğrafı büyüt' : 'Enlarge photo'}: ${tr ? photo.tr : photo.en}`} className={`relative block w-full cursor-zoom-in bg-light-bg focus-visible:outline-2 focus-visible:outline-brand-blue ${comparison ? 'aspect-[3/4] max-h-[34rem]' : 'aspect-[4/5]'}`}>
        <Image src={photo.src} alt={tr ? photo.tr : photo.en} fill sizes={comparison ? '(max-width: 640px) 100vw, 50vw' : '(max-width: 640px) 100vw, 33vw'} className="object-contain" />
        <ZoomIn className="absolute bottom-3 right-3 rounded-md bg-white/95 p-1 text-navy" size={28} aria-hidden="true" />
      </button>
      <figcaption className="p-4"><p className="text-xs font-semibold uppercase tracking-wide text-brand-blue">{stage}</p><p className="mt-2 text-sm leading-6 text-muted">{tr ? photo.tr : photo.en}</p></figcaption>
    </figure>
  }
  return <>
    <h3 className="mb-5 text-xl font-bold text-navy">{tr ? 'Uygulama Öncesi ve Sonrası' : 'Before and After Treatment'}</h3>
    <div className="grid gap-5 sm:grid-cols-2">{tile(0, true)}{tile(1, true)}</div>
    <h3 className="mb-5 mt-10 text-xl font-bold text-navy">{tr ? 'Saha Uygulama Galerisi' : 'Field Application Gallery'}</h3>
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{picklingPhotos.slice(2).map((_, index) => tile(index + 2))}</div>
    <dialog ref={dialog} onClose={() => setIsOpen(false)} onKeyDown={event => { if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); setActive(index => (index + (event.key === 'ArrowLeft' ? -1 : 1) + picklingPhotos.length) % picklingPhotos.length) } }} aria-label={tr ? 'Pickling saha fotoğrafı' : 'Pickling field photograph'} className="fixed inset-0 m-auto w-[calc(100%_-_2rem)] max-w-5xl overflow-auto rounded-2xl bg-navy p-0 text-white backdrop:bg-navy/85" onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
      {isOpen && <>
      <div className="flex items-center justify-between gap-4 p-4"><p className="text-sm leading-6">{tr ? current.tr : current.en}</p><button type="button" autoFocus onClick={() => dialog.current?.close()} aria-label={tr ? 'Kapat' : 'Close'} className="shrink-0 rounded-lg border border-white/30 p-2"><X size={20} /></button></div>
      <div className="relative h-[65vh]"><Image src={current.src} alt={tr ? current.tr : current.en} fill sizes="100vw" className="object-contain" /></div>
      <div className="flex items-center justify-between gap-3 p-4"><button type="button" onClick={() => setActive((active + picklingPhotos.length - 1) % picklingPhotos.length)} className="rounded-lg border border-white/30 px-4 py-2">{tr ? 'Önceki' : 'Previous'}</button><p aria-live="polite" className="text-sm">{active + 1} / {picklingPhotos.length}</p><button type="button" onClick={() => setActive((active + 1) % picklingPhotos.length)} className="rounded-lg border border-white/30 px-4 py-2">{tr ? 'Sonraki' : 'Next'}</button></div>
      </>}
    </dialog>
  </>
}
