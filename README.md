# NephCase

Asistan hekimler için 3B sanal hasta ve vaka temelli eğitim simülatörü. Kolaydan zora vakalar; öykü, muayene, tetkik, doz ve karar adımları, gerekçeli geri bildirim ve kaynakça.

**Uygulama:** https://karadr79.github.io/NephCase/

## Çalıştırma

Derleme gerekmez. Dosyalar bir web sunucusundan açılır (çift tıklayarak açılmaz):

```
python3 -m http.server 8000
```

Ardından tarayıcıda `http://localhost:8000`.

## Klasörler

| Klasör | İçerik |
|---|---|
| `js/` | Simülasyon motoru, 3B sahne, ses ve hesap |
| `vaka/` | Vakalar, kötüleşme seyirleri, konu özetleri, kaynakça |
| `kitap/` | Vaka sonu okumaları |
| `ses/` | Seslendirmeler ve `dizin.json` zaman dizini |
| `lib/` | three.js ve yazı tipleri |

## Bilinmesi gerekenler

- Hesap ve ilerleme bu sürümde yalnızca kullanılan tarayıcıda saklanır; cihazlar arasında taşınmaz.
- "Uzmana danış" soruyu kullanıcının kendi Claude hesabında, yeni sekmede açar.

Eğitim amaçlıdır; hastalar kurgudur. İçerik klinik değerlendirmenin yerini tutmaz.

© 2026 Prof. Dr. Ekrem Kara. Tüm hakları saklıdır. Ayrıntı: [LICENSE](LICENSE)
