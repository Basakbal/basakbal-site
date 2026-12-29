# basakbal.com

Mesai oyunlarının sitesi. GitHub Pages ile yayınlanır (main dalı, kök klasör).

## Yeni oyun eklemek
1. Görselleri `img/` klasörüne koy (kart görseli 16:10).
2. `js/oyunlar.js` dosyasındaki listeye bir blok daha ekle. En kolayı bir oyunu kopyalayıp değiştirmek.

Ana sayfadaki kart ve oyunun sayfası (`oyun.html?o=slug`) kendiliğinden oluşur.

## Oyun çıkınca
`js/oyunlar.js` içinde o oyunun `durum` alanını `'yayinda'` yap, `appStore` ve `googlePlay` alanlarına mağaza linklerini yaz.

Gizlilik politikası: `gizlilik.html` (Türkçe, İngilizce, Almanca). Yeni bir oyun çıkmadan önce bu sayfaya eklenmeli.
