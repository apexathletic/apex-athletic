# APEX ATHLETIC — Okul Projesi

Premium, siyah ve modern görünümlü spor/fitness markası web sitesi. HTML, CSS ve JavaScript ile hazırlanmıştır. Üyelik başvuruları Supabase veritabanına kaydedilir.

## 1. Marka kimliği

- **Marka:** APEX ATHLETIC
- **Sektör:** Spor, fitness ve aktif yaşam
- **Slogan:** Her gün bir adım ileri.
- **Marka yaklaşımı:** Disiplin, performans, sürdürülebilir gelişim
- **Renk paleti:** Gece siyahı `#0A0A0A`, antrasit `#111111`, beyaz `#F4F4F1`, vurgu lime `#D9FF36`.

## 2. Google Stitch tasarım adımı

Google Stitch'i aç: https://stitch.withgoogle.com/

Aşağıdaki promptu Stitch'e yapıştır. Stitch tasarımını bu projedeki bölümlerle karşılaştırıp ekran görüntülerini sunumunda kullanabilirsin.

> Create a premium, editorial-style responsive website for APEX ATHLETIC, a modern fitness and active-lifestyle brand. Use a near-black background, white typography, charcoal surfaces and a sharp lime accent (#D9FF36). Art direction: luxury sports campaign, bold condensed typography, monochrome athletic photography, generous spacing, subtle borders, strong grid. Include: sticky navigation, cinematic hero with headline “LIMITS ARE MADE TO MOVE.”, brand story, three training program cards, a campaign manifesto, concept product collection, and a membership/contact form. Mobile-first responsive layout. The design should feel polished, realistic and production-ready, not like a generic gym template.

## 3. Supabase veritabanını oluştur

1. https://supabase.com/ adresinden ücretsiz hesap aç ve yeni bir proje oluştur.
2. Proje açılınca sol menüden **SQL Editor** bölümüne gir.
3. Bu klasördeki `supabase-schema.sql` dosyasını aç, tamamını kopyala ve SQL Editor'e yapıştırıp **Run** tuşuna bas.
4. Project Settings → API bölümünden **Project URL** ve **anon/public key** değerlerini al.
5. `config.js` dosyasında örnek değerlerin yerine kendi Project URL ve anon/public key değerlerini yaz.
6. `service_role` veya `secret` anahtarını hiçbir zaman siteye koyma. Bu proje yalnızca anon/public anahtarını kullanır; güvenliği Row Level Security politikası sağlar.

## 4. Bilgisayarında test et

Bu proje derleme gerektirmeyen statik bir sitedir. `index.html` dosyasını tarayıcıda açarak tasarımı görebilirsin. Supabase formunu daha doğru test etmek için VS Code içindeki Live Server eklentisiyle çalıştır.

Formu test et: Supabase bağlantısı tamamlandıktan sonra siteye örnek bir başvuru gir. Supabase → Table Editor → `membership_requests` tablosunda kaydın oluştuğunu kontrol et.

## 5. GitHub'a yükle

1. https://github.com/ adresinde hesap aç.
2. New repository seç; adını `apex-athletic` yap ve Public seç.
3. Bu klasördeki dosyaları (klasör yapısını koruyarak) repository'ye yükle.
4. `config.js` içindeki Supabase Project URL ve anon/public key değerlerini gir. Anon key tarayıcıda görünür; güvenlik RLS politikasıyla sağlanır. Yine de hiçbir service role/secret key yükleme.
5. GitHub repository → Settings → Pages → Build and deployment → Source: **GitHub Actions** seç.
6. Aşağıdaki workflow dosyası `main` dalına yüklendiğinde yayınlama otomatik başlar.
7. Actions sekmesinde işin yeşil tik olmasını bekle. Site adresin `https://KULLANICI-ADIN.github.io/apex-athletic/` biçiminde olur.

## 6. Proje dosyaları

- `index.html`: Site içeriği ve bölümler
- `styles.css`: Responsive premium tasarım
- `app.js`: Menü ve Supabase form işlemleri
- `config.js`: Supabase bağlantı bilgileri
- `supabase-schema.sql`: Tablo ve RLS politikası
- `.github/workflows/deploy.yml`: GitHub Pages otomatik yayınlama

## 7. Sunumda anlatılacaklar

APEX ATHLETIC, hareketi ve sürdürülebilir gelişimi merkeze alan bir spor yaşam markasıdır. Web sitesi; marka tanıtımı, antrenman alanları, konsept ürün koleksiyonu ve üyelik başvuru formundan oluşur. Supabase üzerinde tutulan `membership_requests` tablosu, formdan gelen başvuruları saklar. Row Level Security sayesinde ziyaretçiler yalnızca yeni kayıt ekleyebilir; mevcut başvuruları okuyamaz veya silemez.

**Not:** Koleksiyondaki ürünler konsepttir. Site bir okul projesidir; gerçek üyelik, satış veya spor salonu hizmeti sunmaz.
