/*
  basakbal.com oyun listesi.

  YENİ OYUN EKLEMEK: Aşağıdaki listenin sonuna bir { ... } bloğu daha ekle
  (en kolayı bir oyunu kopyalayıp değiştirmek). Görselleri img/ klasörüne koy.
  Ana sayfadaki kart ve oyunun kendi sayfası (oyun.html?o=slug) kendiliğinden oluşur.

  OYUN ÇIKINCA: durum: 'yayinda' yap, appStore ve googlePlay alanlarına mağaza
  linklerini yaz. Link boşsa düğme "yakında" olarak görünür.

  Alanlar:
    slug        adreste görünen kısa ad (küçük harf, tire ile)
    ad          oyunun adı ("Mesai:" kısmı olmadan)
    durum       'yakinda' ya da 'yayinda'
    oneCikan    true ise ana sayfada en üstte geniş kart olarak çıkar (kapak 1024x500)
    kapak       geniş kart görseli (yalnızca oneCikan için)
    kart        kart görseli (16:10)
    logo        kartın ve sayfanın üstüne konan logo (isteğe bağlı)
    kisa        kartta görünen kısa tanıtım
    uzun        oyun sayfasındaki tanıtım
    gizlilik    true ise gizlilik politikası linki gösterilir
    sanat       oyun sayfasının üstündeki büyük görsel: [görsel, açıklama, 'cerceve' ya da '']
    kunye       sayfanın üstündeki kısa bilgiler: [[başlık, değer], ...]
    ozellikler  "Neler var" kartları: [[görsel, 'cover' ya da '', başlık, metin], ...]
                iki görsel yan yana için görsel: 'img/a.webp|img/b.webp'
    galeri      "Görüntüler": [[görsel, yazı], ...]
    bilgi       "Bilgiler" kutusu: [[başlık, değer], ...]
*/
window.OYUNLAR = [
  {
    slug: 'plaza-gunleri',
    ad: 'Plaza Günleri',
    durum: 'yakinda',
    oneCikan: true,
    kapak: 'img/kapak.webp',
    kart: 'img/kapak.webp',
    kartAlt: 'Mesai: Plaza Günleri tanıtım görseli: plaza girişinde koşuşturan ofis ekibi ve uçan kağıtların üstünde kedi',
    kisa: 'Kendi plazanı kat kat büyüt. Departmanları aç, masalarda işleri yetiştir, asansörle gelen misafirlerin isteklerini karşıla. Plazan büyüdükçe itibarın da artar.',
    uzun: 'Kendi plazanı kat kat büyüt. Masalarda işler büyüsün, departmanlar açılsın, asansörden gelen misafirler istediklerini alsın. Plazan büyüdükçe itibarın da artar.',
    appStore: '',
    googlePlay: '',
    gizlilik: true,
    sanat: ['img/kapak.webp', 'Mesai: Plaza Günleri tanıtım görseli: plaza girişinde koşuşturan ofis ekibi', 'cerceve'],
    kunye: [['Tür', 'Plaza kurma ve işletme'], ['Platform', 'iOS ve Android'], ['Fiyat', 'Ücretsiz'], ['Yaş', '13+']],
    ozellikler: [
      ['img/pg-masa.webp', '', 'Masalarda iş büyüt', 'Görevleri tek hareketle masalara dağıt, büyümelerini izle, hazır olunca topla.'],
      ['img/pg-it.webp', 'cover', 'Katları aç', 'İK, IT, satış, kafe ve daha fazlası. Her yeni kat plazana başka bir iş ve başka bir hikâye getirir.'],
      ['img/pg-teslim.webp', '', 'Siparişleri yetiştir', 'Çaycı tepsiyi kapar, ekip dosyaları taşır. Misafirlerin istediklerini zamanında teslim et, altın ve itibar kazan.']
    ],
    galeri: [['img/pg-kafe.webp', 'Kafe katı'], ['img/pg-ik.webp', 'İnsan kaynakları katı'], ['img/pg-satis.webp', 'Satış katı'], ['img/pg-it.webp', 'IT katı']],
    bilgi: [['Durum', 'Yakında'], ['Platform', 'iOS ve Android'], ['Fiyat', 'Ücretsiz, isteğe bağlı oyun içi satın alma'], ['Reklam', 'Yalnızca istersen, ödüllü filmler'], ['İnternet', 'Gerekmez'], ['Hesap', 'Gerekmez']]
  },
  {
    slug: 'plazayi-kurtar',
    ad: 'Plazayı Kurtar',
    durum: 'yakinda',
    kart: 'img/kart-plazayi-kurtar.webp',
    kartAlt: 'Mesai: Plazayı Kurtar oyunundan, gece manzaralı bir ofis katı',
    kisa: 'Ofis eşyalarıyla eşleştirme bulmacası. Bölüm bölüm ilerleyip katları yenile, ekibin hikâyesini aç, şehir şehir dolaş.',
    uzun: 'Ofis eşyalarıyla eşleştirme bulmacası. Bölüm bölüm ilerle, harap katları yeniden canlandır, ekibin hikâyesini aç ve şehir şehir dolaş.',
    appStore: '',
    googlePlay: '',
    gizlilik: true,
    sanat: ['img/pk-plaza.webp', 'Gece ışıkları yanan plaza ve önünde ofis ekibi ile turuncu kedi', 'cerceve'],
    kunye: [['Tür', 'Hikâyeli eşleştirme bulmacası'], ['Platform', 'iOS ve Android'], ['Fiyat', 'Ücretsiz']],
    ozellikler: [
      ['img/pk-sonra.webp', 'cover', 'Eşleştir, bölümü geç', 'Kupalar, koliler, mühürler, saatler. Ofis eşyalarını eşleştirerek her bölümün hedefini tamamla.'],
      ['img/pk-once.webp|img/pk-sonra.webp', '', 'Katları yenile', 'Bölümleri geçtikçe tozlu, unutulmuş katları adım adım sıcacık bir ofise çevir.'],
      ['img/pk-istanbul.webp|img/pk-paris.webp', '', 'Şehir şehir plazalar', "İstanbul'dan Paris'e, her şehirde yeni bir plaza ve yeni bölümler seni bekler."]
    ],
    galeri: [['img/pk-plaza.webp', 'Plaza'], ['img/pk-once.webp', 'Kat, önce'], ['img/pk-sonra.webp', 'Kat, sonra'], ['img/pk-istanbul.webp', 'İstanbul'], ['img/pk-paris.webp', 'Paris']],
    bilgi: [['Durum', 'Yakında'], ['Platform', 'iOS ve Android'], ['Fiyat', 'Ücretsiz, isteğe bağlı oyun içi satın alma']]
  },
  {
    slug: 'is-bul',
    ad: 'İş Bul',
    durum: 'yakinda',
    kart: 'img/kart-is-bul.webp',
    kartAlt: 'Mesai: İş Bul oyunundan, İstanbul manzaralı bir çalışma odası',
    logo: 'img/is-bul-logo.webp',
    kisa: 'İş arayanlar için her gün birkaç dakikalık kodlama dersleri. Mülakat sorularını kolaydan zora bulmacalarla çöz, ofisin kedisiyle serini bozma.',
    uzun: 'İş arayanlar için her gün birkaç dakikalık kodlama dersleri. Mülakatlarda sorulan soruları kolaydan zora bulmacalarla çöz, ofisin kedisiyle serini bozma.',
    appStore: '',
    googlePlay: '',
    gizlilik: true,
    sanat: ['img/ib-takim.webp', 'Mesai ekibi ve ofisin turuncu kedisi', ''],
    kunye: [['Tür', 'Kodlama mülakatına hazırlık'], ['Platform', 'iOS ve Android']],
    ozellikler: [
      ['img/ib-oda1.webp', 'cover', 'Her gün birkaç dakika', 'Kısa dersler gününe sığar. Her gün biraz çalış, ilerlemeni adım adım gör.'],
      ['img/ib-oda2.webp', 'cover', 'Kolaydan zora bulmacalar', 'Mülakat soruları bulmacaya dönüşür. Temelden başlar, zor sorulara kadar birlikte çıkarız.'],
      ['img/ib-takim.webp', '', 'Tanıdık bir ekip', 'Plazanın ekibi ve ofisin kedisi yanında. Kedi, serini bozmaman için her gün seni bekler.']
    ],
    galeri: [['img/ib-oda1.webp', 'Akşam çalışması'], ['img/ib-oda2.webp', 'Sabah çalışması'], ['img/kart-is-bul.webp', 'Çalışma köşesi']],
    bilgi: [['Durum', 'Yakında'], ['Platform', 'iOS ve Android']]
  },
  {
    slug: 'terfi',
    ad: 'Terfi',
    durum: 'yakinda',
    kart: 'img/kart-terfi.webp',
    kartAlt: 'Mesai: Terfi oyunundan, ödül heykelleri ve akvaryumu olan bir yönetim katında sevinen stajyer ve patron',
    logo: 'img/terfi-logo.webp',
    kisa: 'Stajyerlikten CEO koltuğuna uzanan bir birleştirme oyunu. Eşyaları birleştir, departman departman staj yap, basamakları tek tek çık.',
    uzun: 'Stajyerlikten CEO koltuğuna uzanan bir birleştirme oyunu. Eşyaları birleştirerek işleri bitir, seçtiğin departmanlarda staj yap ve terfileri hak ederek basamak basamak yüksel.',
    appStore: '',
    googlePlay: '',
    gizlilik: false,
    sanat: ['img/tf-ust.webp', 'Mesai: Terfi oyunundan, ödül heykelleri ve akvaryumu olan bir yönetim katı', 'cerceve'],
    kunye: [['Tür', 'Birleştirme'], ['Hedef', 'Stajyerden CEO\'ya']],
    ozellikler: [
      ['img/tf-orta.webp', 'cover', 'Birleştir, işi bitir', 'Ofis eşyalarını birleştirip daha iyilerini yap. Her birleştirme seni bir sonraki göreve yaklaştırır.'],
      ['img/tf-alt.webp', 'cover', 'Departman departman staj', 'BT, DevOps, insan kaynakları, proje yönetimi, lojistik. Hangi departmanda staj yapacağını sen seçersin.'],
      ['img/kart-terfi.webp', 'cover', 'Terfiler acele etmez', 'Uzun bir stajla başlarsın. Her yeni unvanı hak ederek alır, CEO koltuğuna adım adım yaklaşırsın.']
    ],
    galeri: [['img/kart-terfi.webp', 'Yönetim katı'], ['img/tf-orta.webp', 'Tasarım katı'], ['img/tf-alt.webp', 'Alt kat']],
    bilgi: [['Durum', 'Yakında'], ['Tür', 'Birleştirme']]
  }
];
