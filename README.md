# apps.temurtas.net

Temurtas Studios uygulamalarının tanıtım, gizlilik politikası ve destek sayfaları.
Düz HTML + CSS; sitenin derleme adımı yok (tarayıcı oyunu kendi projesinde derlenip buraya konur, aşağıda). GitHub Pages `main` dalının kökünden yayınlar, özel alan adı `apps.temurtas.net` (`CNAME` dosyası).

## Yapı

```
/                         Türkçe ana sayfa (uygulama listesi)
/en/                      İngilizce ana sayfa
/<uygulama>/              tanıtım (TR)
/<uygulama>/gizlilik/     gizlilik politikası (TR)
/<uygulama>/destek/       destek + SSS (TR)
/safe-and-sum/oyna/       tarayıcıda oynanan günlük kasalar (TR)
/en/<uygulama>/           tanıtım (EN)
/en/<uygulama>/privacy/   gizlilik politikası (EN)
/en/<uygulama>/support/   destek + SSS (EN)
/en/safe-and-sum/play/    tarayıcıda oynanan günlük kasalar (EN)
/assets/<uygulama>/       uygulamanın görselleri, tarayıcı oyununun dosyaları
```

## Yeni uygulama eklemek

1. `safe-and-sum/` ve `en/safe-and-sum/` klasörlerini kopyalayıp metinleri yeni uygulamaya göre değiştir.
2. Gizlilik politikası uygulamanın **gerçekte** yaptığıyla birebir uyuşmalı (reklam, analitik, hesap, ağ bağlantısı).
3. Ana sayfalara (`index.html`, `en/index.html`) bir kart ekle.
4. Simgeyi `assets/<uygulama>-icon.png` (256×256) olarak koy.

Uygulamada veri işleyen yeni bir özellik (reklam, analitik, hata raporlama) eklenirse gizlilik sayfasını **o sürüm yayınlanmadan önce** güncelle ve yürürlük tarihini değiştir.

## Tarayıcı oyunu (Safe & Sum)

`assets/safe-and-sum/oyna.js` **elle düzenlenmez**: `sayi-yolu/web/oyna.ts` dosyasından, oyunun kendi üretici ve metin dosyalarıyla derlenir.
Kasa üreticisi (`src/kasa`, `src/islem`) ya da metinleri (`src/i18n`) değişince `sayi-yolu` içinde `npm run build-web`, sonra burada commit.
Görünüm `assets/safe-and-sum/oyna.css`'te. Denemeler ziyaretçinin tarayıcısında durur (`localStorage`, `sas:` önekli); sunucu ve analitik yok.
Ekran görüntüleri `sayi-yolu/store-assets/play/phone-*.png`'den: `cwebp -q 80 -resize 540 0 <png> -o assets/safe-and-sum/ekran-<dil>-<n>.webp`.
Açılmış kasayı gösteren görsel (6.) konmadı: çekildiği günün şifresini gösteriyor.

## Mildly Alarmed görselleri

`assets/mildly-alarmed/ekran-<dil>-<n>.webp`, `kalk/store-assets/raw/raw-<dil>-<n>.png` dosyalarından: `cwebp -q 80 -resize 540 0 <png> -o <webp>`. Ham görseller `kalk/scripts/sahne-cek.sh` ile yeniden çizilir.

## Tema

Açık/koyu tema: Varsayılan olarak sistem ayarı geçerli; başlıktaki düğme tercihi `localStorage`'a (`theme`) yazar.
Her sayfanın `<head>`'inde tercihi sayfa çizilmeden uygulayan küçük bir satır içi script ve `/assets/theme.js` var;
başlıkta dil bağlantısının yanında `.theme` düğmesi. Yeni sayfa eklerken üçünü de kopyala. Renkler `assets/style.css`'in
başındaki değişkenlerde (`:root`, `[data-theme="dark"]` ve `prefers-color-scheme` bloğu aynı değerleri taşır).

## Yerelde önizleme

```bash
python3 -m http.server 4320
```
