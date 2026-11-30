# `name`

**Branch:** `cesium/buket-unal/name` · Entity.ConstructorOptions özelliği

## Açıklama

Kullanıcıya gösterilen okunabilir ad (string). InfoBox başlığında ve seçimde kullanılır; id'den farklı olarak benzersiz olması gerekmez.

Kaynak: [Entity.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions)

## Ne zaman kullanılır

Kullanıcıya gösterilecek okunabilir ad gerektiğinde; InfoBox başlığı ve listelerde.

## Çalıştırma

```bash
git clone https://github.com/buket-unal/cesium-entity-ornekleri.git
cd cesium-entity-ornekleri
git checkout cesium/buket-unal/name
python3 -m http.server 8000
```

Tarayıcıda `http://localhost:8000` adresini aç. Sağdaki panelden değerleri değiştir; her değişiklik alttaki **Çıktı** listesine ve tarayıcı konsoluna yazılır. Cesium ion hesabı ya da token gerekmez (harita OpenStreetMap'ten gelir). Sayfa `file://` ile açılırsa model ve tileset yüklenmez, bu yüzden yerel sunucu gerekir.

## Denenen değerler ve sonuçlar

| Seçenek | Tür | Denenen değerler | Gözlenen etki |
|---|---|---|---|
| `name` | string | 'Hedef İHA' · 'KOUSTECH Alpha' · 'Çok uzun bir isim örneği: Savaşan İHA yarışma hedefi #3' · undefined | Turuncu noktanın adını değiştir; sağ üstteki bilgi kutusunun başlığı hemen güncellenir. undefined olunca başlıkta id görünür. |
| `Arama` | - | name === 'Hedef İHA' olanlar | Aynı name'e sahip entity'leri bul (name benzersiz olmadığı için birden fazla sonuç dönebilir). |

## Sonuç

name değişince bilgi kutusunun başlığı hemen değişti; undefined olunca başlıkta id göründü. Aynı name iki entity'de birden bulunabildi.

Dosyalar: `js/ornek.js` (bu özelliğin örneği), `js/ortak.js` ve `css/stil.css` (main'den gelen ortak altyapı).
