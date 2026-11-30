# `ellipsoid`

**Branch:** `cesium/buket-unal/ellipsoid` · Entity.ConstructorOptions özelliği

## Açıklama

EllipsoidGraphics. Konum merkezli küre/elipsoit. innerRadii ile içi oyulabilir; clock/cone açılarıyla dilim, kubbe ya da sensör hacmi elde edilir.

Kaynak: [EllipsoidGraphics.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/EllipsoidGraphics.html#.ConstructorOptions). Bu branch'te oradaki seçeneklerin tamamı denendi.

## Ne zaman kullanılır

Küre, kubbe, radar/sensör kapsama hacmi için.

## Çalıştırma

```bash
git clone https://github.com/buket-unal/cesium-entity-ornekleri.git
cd cesium-entity-ornekleri
git checkout cesium/buket-unal/ellipsoid
python3 -m http.server 8000
```

Tarayıcıda `http://localhost:8000` adresini aç. Sağdaki panelden değerleri değiştir; her değişiklik alttaki **Çıktı** listesine ve tarayıcı konsoluna yazılır. Cesium ion hesabı ya da token gerekmez (harita OpenStreetMap'ten gelir). Sayfa `file://` ile açılırsa model ve tileset yüklenmez, bu yüzden yerel sunucu gerekir.

## Denenen değerler ve sonuçlar

| Seçenek | Tür | Denenen değerler | Gözlenen etki |
|---|---|---|---|
| `show` | Property \| boolean | true (varsayılan) · false | false olunca bu grafik çizilmez; entity koleksiyonda ve diğer grafikleri yerinde kalır. |
| `radii` | Property \| Cartesian3 | (300,300,300) küre · (500,200,200) uzun · (300,300,100) basık | x, y, z yarıçapları (m). |
| `innerRadii` | Property \| Cartesian3 | undefined · (200,200,200) | İç yarıçap: içi boş kabuk. Dilim açılarıyla birlikte kullanınca kalınlık görünür. |
| `minimumClock` | Property \| number | 0 · 90° | Yatay düzlemde başlangıç açısı (radyan). |
| `maximumClock` | Property \| number | 360° · 270° · 180° | Yatay düzlemde bitiş açısı. 270° → çeyreği kesilmiş küre. |
| `minimumCone` | Property \| number | 0 · 30° | Tepe noktasından (z ekseni) itibaren başlangıç açısı. |
| `maximumCone` | Property \| number | 180° · 90° (kubbe) · 45° | 90° → yarım küre (kubbe). |
| `stackPartitions` | Property \| number | 4 · 64 | Enlem yönünde bölüm sayısı. Düşük değer köşeli görünür. |
| `slicePartitions` | Property \| number | 4 · 64 | Boylam yönünde bölüm sayısı. |
| `subdivisions` | Property \| number | 4 · 128 | Outline çizgileri için her halkadaki nokta sayısı. Outline açıkken bak. |
| `heightReference` | Property \| HeightReference | NONE (varsayılan) · CLAMP_TO_GROUND · RELATIVE_TO_GROUND · CLAMP_TO_TERRAIN · RELATIVE_TO_TERRAIN · CLAMP_TO_3D_TILE · RELATIVE_TO_3D_TILE | Yüksekliğin neye göre yorumlanacağı. NONE: elipsoide göre mutlak; CLAMP_TO_*: zemine yapıştır; RELATIVE_TO_*: zeminden itibaren ölç. |
| `fill` | Property \| boolean | true (varsayılan) · false | false olunca yüzey dolgusu kaybolur; outline açıksa yalnızca kenar çizgileri kalır. |
| `material` | MaterialProperty \| Color | Color.WHITE · Color.RED (alfa 0.6) · Grid · Stripe · Checkerboard · Image (doku) | Yüzeyin rengi/deseni. Color, Grid, Stripe, Checkerboard ve Image malzemeleri denendi; desenler yüzey boyunca tekrar eder. |
| `outline` | Property \| boolean | true · false (varsayılan) | Kenar çizgilerini açar/kapatır. |
| `outlineColor` | Property \| Color | BLACK · YELLOW | outline açıkken kenar çizgisinin rengi. |
| `outlineWidth` | Property \| number | 1 · 4 | Çoğu tarayıcıda 1'den kalın çizilmez. |
| `shadows` | Property \| ShadowMode | DISABLED (varsayılan) · ENABLED · CAST_ONLY · RECEIVE_ONLY | Nesnenin gölge düşürüp düşürmediği / gölge alıp almadığı. Gölgeler için viewer.shadows açılır. |
| `distanceDisplayCondition` | Property \| DistanceDisplayCondition | undefined (varsayılan: her mesafede) · 0–2 km (yakınlaşınca görünür) · 0–20 km · 5–50 km (uzaklaşınca görünür) | Kameranın nesneye uzaklığı bu aralıktaysa nesne çizilir. Fare tekerleğiyle yakınlaşıp uzaklaşarak dene. |

## Sonuç

EllipsoidGraphics'in tüm ConstructorOptions seçenekleri panelden tek tek değiştirildi ve yukarıdaki tablodaki etkiler gözlendi. Görsel seçenekler (boyut, renk, malzeme, yükseklik) sahneyi anında değiştirdi; mesafeye bağlı seçenekler (distanceDisplayCondition, *ByDistance) yalnızca kamera yakınlaşıp uzaklaşınca fark edildi; outlineWidth gibi bazı seçenekler WebGL kısıtı nedeniyle çoğu tarayıcıda görünür fark üretmedi.

Dosyalar: `js/ornek.js` (bu özelliğin örneği), `js/ortak.js` ve `css/stil.css` (main'den gelen ortak altyapı).
