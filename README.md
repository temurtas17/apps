# apps.temurtas.net

Temurtas Studios uygulamalarının tanıtım, gizlilik politikası ve destek sayfaları.
Düz HTML + CSS; derleme adımı yok. GitHub Pages `main` dalının kökünden yayınlar, özel alan adı `apps.temurtas.net` (`CNAME` dosyası).

## Yapı

```
/                         Türkçe ana sayfa (uygulama listesi)
/en/                      İngilizce ana sayfa
/<uygulama>/              tanıtım (TR)
/<uygulama>/gizlilik/     gizlilik politikası (TR)
/<uygulama>/destek/       destek + SSS (TR)
/en/<uygulama>/           tanıtım (EN)
/en/<uygulama>/privacy/   gizlilik politikası (EN)
/en/<uygulama>/support/   destek + SSS (EN)
```

## Yeni uygulama eklemek

1. `zigsum/` ve `en/zigsum/` klasörlerini kopyalayıp metinleri yeni uygulamaya göre değiştir.
2. Gizlilik politikası uygulamanın **gerçekte** yaptığıyla birebir uyuşmalı (reklam, analitik, hesap, ağ bağlantısı).
3. Ana sayfalara (`index.html`, `en/index.html`) bir kart ekle.
4. Simgeyi `assets/<uygulama>-icon.png` (256×256) olarak koy.

Uygulamada veri işleyen yeni bir özellik (reklam, analitik, hata raporlama) eklenirse gizlilik sayfasını **o sürüm yayınlanmadan önce** güncelle ve yürürlük tarihini değiştir.

## Yerelde önizleme

```bash
python3 -m http.server 4320
```
