# `polylineVolume`

**Branch:** `cesium/buket-unal/polylineVolume` · Entity.ConstructorOptions özelliği

## Açıklama

PolylineVolumeGraphics. 2B bir kesit şeklini (shape) çizgi boyunca süpürerek boru/tünel benzeri hacim üretir. Boru hattı, kablo, tünel görselleştirme için.

Kaynak: [PolylineVolumeGraphics.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/PolylineVolumeGraphics.html#.ConstructorOptions). Bu branch'te oradaki seçeneklerin tamamı denendi.

## Ne zaman kullanılır

Boru hattı, kablo, tünel gibi bir yol boyunca uzanan hacimler için.

## Çalıştırma

```bash
git clone https://github.com/buket-unal/cesium-entity-ornekleri.git
cd cesium-entity-ornekleri
git checkout cesium/buket-unal/polylineVolume
python3 -m http.server 8000
```

Tarayıcıda `http://localhost:8000` adresini aç. Sağdaki panelden değerleri değiştir; her değişiklik alttaki **Çıktı** listesine ve tarayıcı konsoluna yazılır. Cesium ion hesabı ya da token gerekmez (harita OpenStreetMap'ten gelir). Sayfa `file://` ile açılırsa model ve tileset yüklenmez, bu yüzden yerel sunucu gerekir.

## Denenen değerler ve sonuçlar

| Seçenek | Tür | Denenen değerler | Gözlenen etki |
|---|---|---|---|
| `show` | Property \| boolean | true (varsayılan) · false | false olunca bu grafik çizilmez; entity koleksiyonda ve diğer grafikleri yerinde kalır. |
| `positions` | Property \| Cartesian3[] | Zikzak · Düz | Süpürme yolu. |
| `shape` | Property \| Cartesian2[] | Daire r=80 · Kare 150×150 · Yıldız | Kesit şekli (metre, yerel 2B). |
| `cornerType` | Property \| CornerType | ROUNDED (varsayılan) · MITERED · BEVELED | Dönüşlerdeki köşe biçimi. |
| `granularity` | Property \| number | RADIANS_PER_DEGREE · 0.001 (kaba) | Yol boyunca örnekleme aralığı. |
| `fill` | Property \| boolean | true (varsayılan) · false | false olunca yüzey dolgusu kaybolur; outline açıksa yalnızca kenar çizgileri kalır. |
| `material` | MaterialProperty \| Color | Color.WHITE · Color.RED (alfa 0.6) · Grid · Stripe · Checkerboard · Image (doku) | Yüzeyin rengi/deseni. Color, Grid, Stripe, Checkerboard ve Image malzemeleri denendi; desenler yüzey boyunca tekrar eder. |
| `outline` | Property \| boolean | true · false (varsayılan) | Kenar çizgilerini açar/kapatır. |
| `outlineColor` | Property \| Color | BLACK · YELLOW | outline açıkken kenar çizgisinin rengi. |
| `outlineWidth` | Property \| number | 1 · 4 | Çoğu tarayıcıda 1'den kalın çizilmez. |
| `shadows` | Property \| ShadowMode | DISABLED (varsayılan) · ENABLED · CAST_ONLY · RECEIVE_ONLY | Nesnenin gölge düşürüp düşürmediği / gölge alıp almadığı. Gölgeler için viewer.shadows açılır. |
| `distanceDisplayCondition` | Property \| DistanceDisplayCondition | undefined (varsayılan: her mesafede) · 0–2 km (yakınlaşınca görünür) · 0–20 km · 5–50 km (uzaklaşınca görünür) | Kameranın nesneye uzaklığı bu aralıktaysa nesne çizilir. Fare tekerleğiyle yakınlaşıp uzaklaşarak dene. |

## Sonuç

PolylineVolumeGraphics'in tüm ConstructorOptions seçenekleri panelden tek tek değiştirildi ve yukarıdaki tablodaki etkiler gözlendi. Görsel seçenekler (boyut, renk, malzeme, yükseklik) sahneyi anında değiştirdi; mesafeye bağlı seçenekler (distanceDisplayCondition, *ByDistance) yalnızca kamera yakınlaşıp uzaklaşınca fark edildi; outlineWidth gibi bazı seçenekler WebGL kısıtı nedeniyle çoğu tarayıcıda görünür fark üretmedi.

Dosyalar: `js/ornek.js` (bu özelliğin örneği), `js/ortak.js` ve `css/stil.css` (main'den gelen ortak altyapı).
