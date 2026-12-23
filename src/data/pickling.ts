import type { ProductCategory } from '@/types/locale'

export const picklingPath = '/urunlerimiz/paslanmaz-celik-pickling-kimyasallari'
export const picklingCategoryId = 'paslanmaz_celik_pickling_kimyasallari'
export const alkalenPath = '/urunlerimiz/alkalen-np-100'
export const picklingBlogSlugs = ['tank-boru-hatti-temizlik-hazirligi', 'endustriyel-kimyasal-temizlik-rehberi', 'devreye-alma-oncesi-on-temizlik-flushing']

export type PicklingProduct = {
  id: string; code: string; title: string; subtitle?: string; description: string; image: string;
  advantages?: string[]; applications?: string[]; specifications?: [string, string][];
  note: string; draft?: boolean; existingPath?: string;
}

export const picklingCopy = {
  tr: {
    title: 'Paslanmaz Çelik Pickling Kimyasalları',
    description: 'Paslanmaz çelik imalatlarında yüzey hazırlığı, yağ alma, kaynak sonrası oksitlerin giderilmesi ve kimyasal temizlik işlemlerine yönelik ürünler sunuyoruz.',
    introduction: 'Kelven Kimya olarak kimyasal ürün tedariğinin yanı sıra endüstriyel tesislerde ve imalat sahalarında profesyonel kimyasal temizlik, pickling ve pasivasyon hizmetleri gerçekleştiriyoruz.',
    metaDescription: 'Paslanmaz pickling ve dekapaj kimyasalı, kaynak izi temizleyici ve yüzey hazırlığı ürünleri. Kelven Kimya’dan kimyasal tedariki ve saha uygulama hizmeti.',
    serviceTitle: 'Endüstriyel Pickling ve Pasivasyon Hizmetleri',
    serviceIntro: 'Kelven Kimya olarak kimyasal ürün tedariğinin yanı sıra kendi teknik ekibimiz ve ekipmanlarımızla endüstriyel kimyasal temizlik hizmetleri sunuyoruz.',
    services: ['Spool boru kimyasal temizliği', 'Endüstriyel yağ alma', 'Kaynak izi temizliği', 'Pickling ve dekapaj', 'Projeye uygun pasivasyon', 'Flushing ve durulama', 'Teknik raporlama'],
    sequenceNote: 'Ürün seçimi ve gerekli işlem aşamaları; malzeme sınıfı, yüzey durumu ve proje şartnamesiyle belirlenir. Bu üç ürün zorunlu bir uygulama sırası oluşturmaz ve doğrudan birbirine karıştırılmamalıdır.',
    photoNote: 'Uygulama öncesi ve sonrası fotoğrafları farklı saha kayıtlarından seçilmiştir; birebir aynı parçanın karşılaştırması değildir. Fotoğraflar belirli bir ürüne ait performans testi olarak sunulmaz.',
    documentation: 'Mevcut teknik bülten (TDS) ve güvenlik bilgi formları (SDS/MSDS) talep üzerine paylaşılabilir. Ürün adı ve kullanım alanıyla teknik doküman talebinizi iletebilirsiniz.',
    safety: 'Yalnızca profesyonel ve endüstriyel kullanım içindir. Güncel güvenlik bilgi formundaki tehlike, kullanım, kişisel koruyucu donanım ve depolama uyarıları esas alınmalıdır. Atık çözelti ve durulama suları için uygun toplama ve atık yönetimi planlanmalıdır.',
  },
  en: {
    title: 'Stainless Steel Pickling Chemicals',
    description: 'We supply products for surface preparation, degreasing, post-weld oxide removal and chemical cleaning in stainless steel fabrication.',
    introduction: 'Alongside chemical supply, Kelven Kimya provides professional chemical cleaning, pickling and passivation services at industrial plants and fabrication sites.',
    metaDescription: 'Stainless steel pickling chemicals, weld tint removal and surface preparation products. Chemical supply and professional field application from Kelven Kimya.',
    serviceTitle: 'Industrial Pickling and Passivation Services',
    serviceIntro: 'Alongside chemical supply, Kelven Kimya provides industrial chemical cleaning services with its own technical team and equipment.',
    services: ['Spool piping chemical cleaning', 'Industrial degreasing', 'Weld tint removal', 'Pickling', 'Project-specific passivation', 'Flushing and rinsing', 'Technical reporting'],
    sequenceNote: 'Product selection and required stages depend on alloy grade, surface condition and project specifications. These three products do not constitute a mandatory treatment sequence and must not be mixed directly together.',
    photoNote: 'Before- and after-application photographs are selected from separate field records and do not compare the same component. They are not presented as performance tests for a particular product.',
    documentation: 'Available Technical Data Sheets (TDS) and Safety Data Sheets (SDS/MSDS) can be shared upon request. Include the product name and intended application in your document enquiry.',
    safety: 'For professional and industrial use only. Follow the current safety data sheet for hazards, use, personal protective equipment and storage. Plan appropriate collection and waste management for spent solutions and rinse water.',
  },
}

export function getPicklingCopy(locale: string) { return picklingCopy[locale === 'en' ? 'en' : 'tr'] }

export function getPicklingProducts(locale: string, includeDraft = false): PicklingProduct[] {
  const tr = locale !== 'en'
  const products: PicklingProduct[] = [
    {
      id: 'k711', code: 'KELVEN K-711', image: '/images/products/pickling/kelven-k711.webp',
      title: tr ? 'Noniyonik Endüstriyel Yağ Alma Kimyasalı' : 'Non-Ionic Industrial Degreasing Agent',
      description: tr ? 'Noniyonik yüzey aktif maddeler esaslı sıvı endüstriyel yüzey temizleme ve yağ alma ürünüdür. Islatma ve dispersiyon özellikleriyle sert yüzeylerdeki yağ ve kirlerin giderilmesine yardımcı olur. Ürün seçimi, yüzey malzemesi ve kirlenme türü üzerinden değerlendirilir.' : 'A liquid industrial surface cleaning and degreasing product based on non-ionic surfactants. Its wetting and dispersion properties help remove oils and dirt from hard surfaces. Selection considers surface materials and contamination type.',
      advantages: tr ? ['Noniyonik yüzey aktif madde yapısı', 'Yüzey ıslatma ve dispersiyon özellikleri', 'Sert yüzeylerde temizlik ve yağ alma', 'Kolay biyolojik parçalanabilir yapı', 'Asidik ve alkali ortamlara dayanıklılık', 'Sert su bileşenleriyle uyumluluk', 'Suyla karışabilme'] : ['Non-ionic surfactant formulation', 'Surface wetting and dispersion properties', 'Hard-surface cleaning and degreasing', 'Readily biodegradable formulation', 'Resistance to acidic and alkaline conditions', 'Compatibility with hard water constituents', 'Water miscibility'],
      note: tr ? 'Yalnızca profesyonel ve endüstriyel kullanım içindir. Oksitleyici bileşenlerle birlikte kullanılmamalıdır. Güncel SDS dikkate alınmalıdır. Ultrasonik makine ve atık su arıtma uygunluğu doğrulanmış değildir. Biyolojik parçalanabilirlik, atıkların zararsız veya doğrudan deşarja uygun olduğu anlamına gelmez.' : 'For professional and industrial use only. Do not use with oxidising components. Follow the current SDS. Suitability for ultrasonic machines or wastewater treatment is not verified. Biodegradability does not establish harmless waste or suitability for direct discharge.',
    },
    {
      id: 'k101', code: 'KELVEN K-101', image: '/images/products/pickling/kelven-k101.webp',
      title: tr ? 'Paslanmaz Çelik Pickling (Dekapaj) Kimyasalı' : 'Stainless Steel Pickling Liquid',
      subtitle: tr ? 'Sıvı Kaynak İzi ve Oksit Temizleyici' : 'Liquid Weld Tint and Oxide Remover',
      description: tr ? 'Paslanmaz çelik yüzeylerde kaynak sonrasında oluşan ısıl renklenmelerin, oksit tabakalarının ve metalik yüzey kirliliklerinin giderilmesine yönelik korozyon inhibitörleri içeren sıvı endüstriyel yüzey işlem kimyasalıdır.' : 'A liquid industrial surface treatment chemical containing corrosion inhibitors, intended for removing post-weld heat tint, oxide layers and metallic surface contamination from stainless steel.',
      applications: tr ? ['Paslanmaz çelik ızgaralar', 'Spool borular ve boru sistemleri', 'Paslanmaz tanklar', 'Kaynaklı konstrüksiyonlar', 'Isıtma elemanları', 'Endüstriyel proses ekipmanları'] : ['Stainless steel gratings', 'Spool piping and pipe systems', 'Stainless steel tanks', 'Welded structures', 'Heating elements', 'Industrial process equipment'],
      specifications: tr ? [['Fiziksel form', 'Sıvı'], ['Kimyasal karakter', 'Kuvvetli asidik'], ['pH', '0–1'], ['Ambalaj', '35 kg'], ['Raf ömrü', 'Uygun depolama koşullarında 24 ay']] : [['Physical form', 'Liquid'], ['Chemical character', 'Strongly acidic'], ['pH', '0–1'], ['Packaging', '35 kg'], ['Shelf life', '24 months under suitable storage conditions']],
      note: tr ? 'Yalnızca profesyonel ve endüstriyel kullanım içindir. Güncel SDS/MSDS içindeki tehlike ve kullanım uyarıları dikkate alınmalıdır. Uygulama koşulları ürün belgeleri ve proje gereklilikleriyle belirlenir.' : 'For professional and industrial use only. Observe hazards and use instructions in the current SDS/MSDS. Determine application conditions from product documentation and project requirements.',
    },
    {
      id: 'np100', code: 'ALKALEN NP-100', existingPath: alkalenPath, image: '/images/products/pickling/alkalen-np100.webp',
      title: tr ? 'pH Stabilizasyon ve Yüzey Pasivasyon Kimyasalı' : 'Alkaline pH Stabilisation and Surface Passivation Agent',
      description: tr ? 'Kimyasal temizlik işlemleri sonrasında pH stabilizasyonu ve metal yüzeylerin pasivasyonu amacıyla kullanılan sıvı formda alkali endüstriyel işlem kimyasalıdır.' : 'A liquid alkaline industrial treatment chemical used for pH stabilisation and metal surface passivation after chemical cleaning.',
      applications: tr ? ['Kimyasal temizlik sonrası pH stabilizasyonu', 'Endüstriyel yüzey pasivasyonu', 'Metal yüzeylerin kimyasal işlem sonrası hazırlanması'] : ['pH stabilisation after chemical cleaning', 'Industrial surface passivation', 'Preparation of metal surfaces after chemical treatment'],
      note: tr ? 'Paslanmaz çelik alaşımlarına uygunluğu, proje şartnamesi ve teknik değerlendirme doğrultusunda belirlenmelidir.' : 'Suitability for stainless steel alloys must be determined through project specifications and technical assessment.',
    },
  ]
  return products.filter(product => includeDraft || !product.draft)
}

export function picklingCatalogCategory(locale: string, includeDraft = false): ProductCategory {
  const copy = getPicklingCopy(locale)
  return { id: picklingCategoryId, title: copy.title, description: copy.description, products: getPicklingProducts(locale, includeDraft).map(product => ({ name: product.code, description: product.title })) }
}

export const picklingPhotos = [
  { src: '/images/pickling/grating-before-20261223.webp', stage: 'before', tr: 'Pickling uygulaması öncesinde paslanmaz çelik ızgaranın yüzey ve kaynak bölgeleri', en: 'Stainless steel grating surfaces and weld areas before pickling treatment' },
  { src: '/images/pickling/grating-after-20261223.webp', stage: 'after', tr: 'Pickling uygulaması sonrasında paslanmaz çelik ızgara yüzeyinin yakın görünümü', en: 'Close view of a stainless steel grating surface after pickling treatment' },
  { src: '/images/pickling/spool-field-team-20261223.webp', stage: 'after', tr: 'Uygulama sonrası paslanmaz spool boruları ve sahadaki teknik ekip', en: 'Stainless steel spool piping and technical team at the site after treatment' },
  { src: '/images/pickling/spool-preservation-20261223.webp', stage: 'after', tr: 'Uygulama sonrası uçları kapatılarak muhafaza edilen paslanmaz spool boruları', en: 'Stainless steel spool pipes stored with covered ends after treatment' },
  { src: '/images/pickling/tank-surface-work-20261223.webp', stage: 'after', tr: 'Uygulama sonrası saha kaydında tank iç yüzeyi ve teknik ekip üyesi', en: 'Tank internal surface and a technical team member in a post-treatment field record' },
] as const

// Supply the real file and any captions here when the application video is ready.
export const picklingVideo: { src?: string; poster?: string; captionsSrc?: string } = {}
