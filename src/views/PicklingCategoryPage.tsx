import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import { Container } from '@/components/common/Container'
import { PicklingGallery } from '@/components/products/PicklingGallery'
import { PicklingApplicationVideo } from '@/components/products/PicklingApplicationVideo'
import { Link } from '@/i18n/navigation'
import { getLocalePath, type AppLocale } from '@/i18n/routing'
import { siteUrl } from '@/lib/site'
import { buildContentMetadata } from '@/lib/metadata'
import { getPicklingCopy, getPicklingProducts, picklingPath, picklingBlogSlugs, picklingVideo, type PicklingProduct } from '@/data/pickling'
import { getProjects } from '@/data/localeCatalog'
import { getBlogPosts } from '@/data/blogPosts'

export function picklingMetadata(locale: string) {
  const t = getPicklingCopy(locale)
  const meta = buildContentMetadata(locale, t.title, t.metaDescription, picklingPath)
  return { ...meta, robots: { index: true, follow: true }, openGraph: { ...meta.openGraph, images: [{ url: '/images/pickling/stainless-spool-field.webp', width: 1600, height: 900, alt: t.title }] }, twitter: { ...meta.twitter, images: ['/images/pickling/stainless-spool-field.webp'] } }
}

function requestUrl(base: string, product: string, request: string, tr: boolean) {
  const url = new URL(base)
  url.searchParams.set('text', tr ? `Merhaba, ${product} için ${request.toLocaleLowerCase('tr-TR')} konusunda bilgi almak istiyorum.` : `Hello, I would like information about ${request.toLowerCase()} for ${product}.`)
  return url.toString()
}

function ProductCard({ product, tr, whatsapp }: { product: PicklingProduct; tr: boolean; whatsapp: string }) {
  return <article id={product.id} className="flex h-full scroll-mt-28 flex-col rounded-2xl border border-border bg-white p-6 sm:p-7">
    <div className="relative mb-5 aspect-[3/2] overflow-hidden rounded-xl bg-[#f7f7fc]"><Image src={product.image} alt={tr ? `${product.code} etiketli mavi ürün bidonu` : `Blue product container labelled ${product.code}`} fill sizes="(max-width: 1023px) 100vw, 33vw" className="object-contain" /></div>
    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">{product.code}</p>
    <h3 className="mt-3 text-xl font-bold leading-snug text-navy">{product.title}</h3>
    {product.subtitle && <p className="mt-3 text-sm font-semibold text-brand-blue">{product.subtitle}</p>}
    {product.draft && <p className="mt-4 w-fit rounded-lg bg-amber-50 px-3 py-2 text-xs font-semibold leading-5 text-amber-900">{tr ? 'Yerel önizleme · Canlı yayın için taslak' : 'Local preview · Draft for live publication'}</p>}
    <p className="mt-4 text-sm leading-7 text-muted">{product.description}</p>
    <details className="mt-5 border-t border-border pt-4"><summary className="cursor-pointer text-sm font-semibold text-brand-blue">{tr ? 'Ürün detaylarını incele' : 'Explore product details'}</summary><div className="mt-5 space-y-5 text-sm leading-7 text-muted">
      {product.advantages && <div><h4 className="mb-2 font-bold text-navy">{tr ? 'Ürün avantajları' : 'Product advantages'}</h4><ul className="list-disc space-y-1 pl-5">{product.advantages.map(item => <li key={item}>{item}</li>)}</ul></div>}
      {product.applications && <div><h4 className="mb-2 font-bold text-navy">{tr ? 'Kullanım alanları' : 'Applications'}</h4><ul className="list-disc space-y-1 pl-5">{product.applications.map(item => <li key={item}>{item}</li>)}</ul></div>}
      {product.specifications && <div><h4 className="mb-2 font-bold text-navy">{tr ? 'Teknik özellikler' : 'Technical properties'}</h4><dl className="divide-y divide-border">{product.specifications.map(([key, value]) => <div key={key} className="grid grid-cols-[1fr_1.2fr] gap-3 py-2"><dt className="font-semibold text-navy">{key}</dt><dd>{value}</dd></div>)}</dl></div>}
    </div></details>
    <p className="mt-5 rounded-xl bg-light-bg p-4 text-xs leading-6 text-navy">{product.note}</p>
    <div className="mt-auto pt-6"><a href={requestUrl(whatsapp, product.code, tr ? 'Fiyat Teklifi Al' : 'Request a Quotation', tr)} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-center rounded-xl bg-brand-blue px-4 py-3 text-center text-sm font-semibold text-white">{tr ? 'Fiyat Teklifi Al' : 'Request a Quotation'}</a><a href={requestUrl(whatsapp, product.code, tr ? 'Teknik Doküman Talebi' : 'Technical Document Request', tr)} target="_blank" rel="noopener noreferrer" className="mt-3 block py-2 text-center text-sm font-semibold text-brand-blue underline underline-offset-4">{tr ? 'Teknik Doküman Talep Et' : 'Request Technical Documents'}</a>{product.existingPath && <Link href={product.existingPath} className="mt-2 block py-2 text-center text-sm font-semibold text-brand-blue underline underline-offset-4">{tr ? 'Mevcut ürün sayfası' : 'Existing product page'}</Link>}</div>
  </article>
}

export async function PicklingCategoryPage({ locale }: { locale: string }) {
  const tr = locale !== 'en'
  const t = getPicklingCopy(locale)
  const products = getPicklingProducts(locale, process.env.NODE_ENV === 'development')
  const published = getPicklingProducts(locale)
  const whatsapp = (await getTranslations({ locale, namespace: 'whatsapp' }))('href')
  const projects = await getProjects(locale as AppLocale)
  // Only this existing completed record explicitly covers stainless spools and tank cleaning.
  const reference = projects.find(project => project.id === 'gtg-int-projesi-0')
  const posts = getBlogPosts(locale).filter(post => picklingBlogSlugs.includes(post.slug))
  const url = siteUrl + getLocalePath(locale, picklingPath)
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'CollectionPage', name: t.title, description: t.metaDescription, url, inLanguage: locale, mainEntity: { '@type': 'ItemList', numberOfItems: published.length, itemListElement: published.map((product, index) => ({ '@type': 'ListItem', position: index + 1, name: product.code, url: url + '#' + product.id })) } },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: tr ? 'Ana Sayfa' : 'Home', item: siteUrl + getLocalePath(locale, '/') }, { '@type': 'ListItem', position: 2, name: tr ? 'Ürünlerimiz' : 'Our Products', item: siteUrl + getLocalePath(locale, '/urunlerimiz') }, { '@type': 'ListItem', position: 3, name: t.title, item: url }] },
    { '@type': 'Service', name: t.serviceTitle, description: t.serviceIntro, url: url + '#hizmetler', provider: { '@id': siteUrl + '/#organization' } },
  ] }
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\u003c') }} />
    <section className="bg-navy pb-10 pt-28 text-white sm:pb-14 sm:pt-32"><Container>
      <nav aria-label={tr ? 'Sayfa yolu' : 'Breadcrumb'} className="mb-7 flex flex-wrap gap-2 text-xs leading-6 text-white/80"><Link href="/">{tr ? 'Ana Sayfa' : 'Home'}</Link><span aria-hidden="true">/</span><Link href="/urunlerimiz">{tr ? 'Ürünlerimiz' : 'Our Products'}</Link><span aria-hidden="true">/</span><span aria-current="page">{t.title}</span></nav>
      <div className="grid items-center gap-8 lg:grid-cols-[1.3fr_0.7fr]"><div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/80">{tr ? 'Kimyasal Tedariki · Saha Hizmetleri' : 'Chemical Supply · Field Services'}</p><h1 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">{t.title}</h1><p className="mt-5 max-w-3xl leading-8 text-white/85">{t.description}</p><p className="mt-3 max-w-3xl text-sm leading-7 text-white/80">{t.introduction}</p><div className="mt-6 flex flex-wrap gap-3"><a href="#urunler" className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-navy">{tr ? 'Ürünleri İncele' : 'Explore Products'}</a><a href="#iletisim" className="rounded-xl border border-white/35 px-5 py-3 text-sm font-semibold">{tr ? 'Teknik Destek' : 'Technical Support'}</a></div></div><aside className="rounded-2xl border border-white/20 bg-white/5 p-6"><h2 className="text-lg font-semibold">{tr ? 'Teknik Değerlendirme İçin' : 'For a Technical Assessment'}</h2><ul className="mt-4 space-y-3 text-sm leading-7 text-white/85">{(tr ? ['Malzeme sınıfı ve yüzey durumu', 'Ekipman ölçüleri ve uygulama alanı', 'Saha koşulları ve planlanan takvim'] : ['Alloy grade and surface condition', 'Equipment dimensions and application area', 'Site conditions and planned schedule']).map(item => <li key={item} className="border-b border-white/10 pb-3 last:border-0 last:pb-0">{item}</li>)}</ul><a href="#uygulamalar" className="mt-5 inline-block text-sm font-semibold text-white underline underline-offset-4">{tr ? 'Gerçek saha fotoğraflarını inceleyin' : 'Explore our field photographs'} →</a></aside></div>
    </Container></section>
    <Container>
      <nav aria-label={tr ? 'Sayfa bölümleri' : 'Page sections'} className="flex flex-wrap gap-x-6 gap-y-3 border-b border-border py-6 text-sm font-semibold text-brand-blue">{[['urunler', tr ? 'Ürünler' : 'Products'], ['uygulamalar', tr ? 'Pickling Uygulamalarımız' : 'Our Pickling Applications'], ['hizmetler', tr ? 'Hizmetlerimiz' : 'Services'], ['referanslar', tr ? 'Referanslar' : 'References'], ['dokumanlar', tr ? 'Dokümanlar' : 'Documents'], ['teknik-yazilar', tr ? 'Teknik Yazılar' : 'Technical Articles']].map(([id, label]) => <a key={id} href={'#' + id} className="underline-offset-4 hover:underline">{label}</a>)}</nav>
      <section id="urunler" className="scroll-mt-28 py-10 sm:py-14"><h2 className="text-2xl font-bold text-navy">{tr ? 'Yüzey İşlem Ürünleri' : 'Surface Treatment Products'}</h2><div className={`mt-6 grid items-start gap-5 ${products.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'}`}>{products.map(product => <ProductCard key={product.id} product={product} tr={tr} whatsapp={whatsapp} />)}</div><p className="mt-5 rounded-xl border border-border bg-white p-4 text-sm leading-7 text-muted">{t.sequenceNote}</p></section>
      <section id="uygulamalar" className="scroll-mt-28 border-t border-border py-10 sm:py-14"><h2 className="text-2xl font-bold text-navy">{tr ? 'Pickling Uygulamalarımız' : 'Our Pickling Applications'}</h2><p className="mb-6 mt-3 max-w-4xl text-sm leading-7 text-muted">{t.photoNote}</p><PicklingGallery locale={locale} /><PicklingApplicationVideo locale={locale} {...picklingVideo} /></section>
      <section id="hizmetler" className="scroll-mt-28 border-t border-border py-10 sm:py-14"><div className="grid gap-7 lg:grid-cols-2"><div><h2 className="text-2xl font-bold text-navy">{t.serviceTitle}</h2><p className="mt-4 leading-8 text-muted">{t.serviceIntro}</p><Link href="/hizmetlerimiz" className="mt-5 inline-block font-semibold text-brand-blue underline underline-offset-4">{tr ? 'Mevcut hizmetlerimizi inceleyin' : 'Explore our services'} →</Link></div><ul className="grid gap-3 sm:grid-cols-2">{t.services.map(item => <li key={item} className="rounded-xl border border-border bg-white p-4 text-sm font-medium leading-6 text-navy">{item}</li>)}</ul></div></section>
      <section id="referanslar" className="scroll-mt-28 border-t border-border py-10 sm:py-14"><h2 className="text-2xl font-bold text-navy">{tr ? 'Referans Uygulamalarımız' : 'Reference Applications'}</h2>{reference && <article className="mt-6 grid gap-6 rounded-2xl border border-border bg-white p-6 md:grid-cols-[0.5fr_1fr]"><div><p className="text-xs font-semibold uppercase tracking-wide text-brand-blue">{reference.location}</p><h3 className="mt-3 text-xl font-bold text-navy">{reference.projectName}</h3>{reference.date && <p className="mt-2 text-sm text-muted">{reference.date}</p>}</div><div><p className="text-sm leading-7 text-muted">{reference.description}</p><p className="mt-3 text-xs leading-6 text-muted">{tr ? 'Mevcut proje kaydıdır; burada listelenen ürünlerin kullanıldığını veya ölçülmüş bir performans sonucunu göstermez.' : 'This is an existing project record; it does not establish use of the products listed here or a measured performance outcome.'}</p><Link href={'/projelerimiz#' + reference.id} className="mt-4 inline-block text-sm font-semibold text-brand-blue underline underline-offset-4">{tr ? 'Proje kapsamını inceleyin' : 'Explore the project scope'} →</Link></div></article>}</section>
      <section id="dokumanlar" className="scroll-mt-28 border-t border-border py-10 sm:py-14"><h2 className="text-2xl font-bold text-navy">{tr ? 'Teknik Dokümantasyon ve Güvenlik' : 'Technical Documentation and Safety'}</h2><div className="mt-5 grid gap-6 md:grid-cols-2"><p className="text-sm leading-8 text-muted">{t.documentation}</p><p className="rounded-xl border border-brand-blue/20 bg-white p-5 text-sm leading-7 text-navy">{t.safety}</p></div></section>
      <section id="teknik-yazilar" className="scroll-mt-28 border-t border-border py-10 sm:py-14"><h2 className="text-2xl font-bold text-navy">{tr ? 'İlgili Teknik Yazılar' : 'Related Technical Articles'}</h2><div className="mt-6 grid gap-4 md:grid-cols-3">{posts.map(post => <Link key={post.slug} href={'/blog/' + post.slug} className="rounded-xl border border-border bg-white p-5 text-sm font-semibold leading-7 text-brand-blue">{post.title} →</Link>)}</div></section>
      <section id="iletisim" className="mb-12 scroll-mt-28 rounded-2xl bg-navy p-6 text-white sm:p-8"><div className="grid gap-7 lg:grid-cols-2"><div><h2 className="text-2xl font-bold">{tr ? 'Ürün ve Uygulama Talebinizi Paylaşın' : 'Discuss Product Supply and Field Application'}</h2><p className="mt-4 text-sm leading-7 text-white/80">{tr ? 'Malzeme sınıfını, yüzey fotoğraflarını, ekipman ölçülerini ve saha konumunu paylaşarak ürün seçimi veya uygulama kapsamı için teknik değerlendirme talep edebilirsiniz.' : 'Share alloy grade, surface photographs, equipment dimensions and site location to request a technical assessment for product selection or application scope.'}</p><Link href="/iletisim" className="mt-4 inline-block text-sm font-semibold text-white underline underline-offset-4">{tr ? 'Telefon ve e-posta ile iletişime geçin' : 'Contact us by phone or email'}</Link></div><div className="grid gap-3 sm:grid-cols-2">{(tr ? ['Fiyat Teklifi Al', 'Numune Talep Et', 'Teknik Destek', 'Uygulama Hizmeti Talep Et'] : ['Request a Quotation', 'Request a Sample', 'Technical Support', 'Request Application Service']).map(label => <a key={label} href={requestUrl(whatsapp, t.title, label, tr)} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-center rounded-xl border border-white/30 bg-white px-4 py-3 text-center text-sm font-semibold text-navy">{label}</a>)}</div></div></section>
    </Container>
  </>
}
