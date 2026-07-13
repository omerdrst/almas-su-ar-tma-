# Almas Su Arıtma — Landing Page

Next.js 16 (App Router) + Tailwind CSS v4 + Framer Motion + Lucide React ile hazırlanmış, yüksek dönüşüm odaklı tek sayfalık landing page.

## Kurulum

```bash
npm install
npm run dev
```

Tarayıcıda `http://localhost:3000` adresini açın.

## Netlify'a Deploy Etme

Bu proje **statik export** (`output: "export"`) olarak ayarlandı, yani derlendiğinde saf HTML/CSS/JS üretir ve herhangi bir statik hosting'de (Netlify, Vercel, GitHub Pages vb.) sorunsuz çalışır.

**Önemli:** Bu klasörü/zip'i olduğu gibi (kaynak kod halinde) Netlify'ın "Deploy manually" sürükle-bırak alanına atarsanız çalışmaz — önce derlemeniz (build) gerekir. İki yöntem var:

### Yöntem 1 — GitHub üzerinden bağlama (önerilen)
1. Bu klasörü bir GitHub reposuna yükleyin.
2. Netlify → **Add new site → Import an existing project** → reposunu seçin.
3. Build ayarları otomatik `netlify.toml` dosyasından okunur:
   - Build command: `npm run build`
   - Publish directory: `out`
4. **Deploy site**'a basın, birkaç dakika içinde canlı önizleme linkiniz hazır olur.

### Yöntem 2 — Manuel sürükle-bırak
1. Bilgisayarınızda proje klasöründe:
   ```bash
   npm install
   npm run build
   ```
2. Bu komut bir **`out/`** klasörü oluşturur (statik siteniz budur).
3. Netlify'da **Deploy manually** ekranına, proje klasörünü değil, oluşan **`out` klasörünün içeriğini** sürükleyip bırakın.

## Yapı

```
app/
  layout.tsx      → Poppins & Open Sans fontları, meta bilgiler
  page.tsx        → Sayfa bölümlerinin birleştirildiği yer
  globals.css     → Marka renkleri, tipografi, kabarcık animasyonu
components/
  Header.tsx      → Sabit header, mobil menü, telefon/CTA
  Hero.tsx        → Ana başlık, alt başlık, hero görseli + kabarcık animasyonu
  Features.tsx    → "Neden Biz?" fayda kartları
  HowItWorks.tsx  → 4 adımlık süreç anlatımı
  ServiceArea.tsx → Diyarbakır ve çevre iller hizmet bölgesi
  Testimonials.tsx→ Müşteri yorumları
  CTASection.tsx  → Alt çağrı bölümü (WhatsApp + telefon)
  Footer.tsx      → Footer, iletişim bilgileri
  WhatsAppButton.tsx → Sağ altta sabit WhatsApp butonu
  ui/button.tsx   → Shadcn tarzı buton bileşeni (cva ile varyantlar)
lib/utils.ts      → cn() sınıf birleştirme yardımcı fonksiyonu
```

## Notlar

- **Ücretli/paket alanları kaldırılmıştır**: Sayfada fiyat listesi veya paket karşılaştırması yoktur; yalnızca "Fiyat Teklifi Al" ve "Ücretsiz Keşif" çağrıları bulunur.
- **WhatsApp numarası**: `0531 665 69 76` → `wa.me/905316656976` linkine dönüştürülmüştür (Header, CTA, Footer ve sağ-alt sabit buton).
- **Hizmet bölgesi**: Diyarbakır ve çevre iller (Şanlıurfa, Mardin, Batman, Siirt, Adıyaman) hero, footer ve ayrı bir bölümde vurgulanmıştır.
- **Hero görseli**: Geçici olarak Unsplash'ten bir stok görsel kullanıldı (`next/image` ile optimize edilir). Marka görsel yönergesindeki Midjourney/DALL-E prompt'u ile üretilmiş özel bir görselle `app/page.tsx` → `Hero.tsx` içindeki `src` değerini değiştirerek kolayca birebir kendi görselinizle değiştirebilirsiniz.
- **Renkler**: `app/globals.css` içindeki `@theme` bloğunda CSS değişkeni olarak tanımlıdır (`--color-primary`, `--color-secondary`, `--color-accent`, vb.), tüm bileşenlerde buradan referans alınır.
- **Statik export**: `next.config.js` içinde `output: "export"` ayarlıdır; `next/image` optimizasyonu bu yüzden `unoptimized: true` ile kapatılmıştır (statik hosting'lerde sunucu tabanlı görsel optimizasyon API'si çalışmaz). Sunucu component'i veya API route kullanılmadığı için bu ayar sayfanın tüm işlevselliğini (Framer Motion, form/etkileşimler) etkilemez — hepsi tarayıcıda (client component) çalışıyor.
- **Erişilebilirlik**: `prefers-reduced-motion` desteklenir (kabarcık animasyonu ve scroll davranışı buna göre kapanır), klavye odak halkaları (`focus-visible`) butonlarda tanımlıdır.

## Shadcn UI bileşenleri eklemek isterseniz

Bu proje shadcn'in tasarım dilini (`cva`, `cn`, radius/gölge tokenleri) manuel olarak uygular. Gerçek shadcn CLI ile ek bileşen eklemek isterseniz:

```bash
npx shadcn@latest init
npx shadcn@latest add card input
```

`components.json` oluşturulduktan sonra mevcut `lib/utils.ts` ve renk tokenlarıyla uyumlu çalışacaktır.
