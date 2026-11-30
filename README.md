# `ellipse`

**Branch:** `cesium/buket-unal/ellipse` · Entity.ConstructorOptions özelliği

## Açıklama

EllipseGraphics. Entity konumunu merkez alan elips/daire. Menzil, güvenli bölge, uçuş alanı gibi yüzeyler için. extrudedHeight ile silindirik hacim olur.

Kaynak: [EllipseGraphics.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/EllipseGraphics.html#.ConstructorOptions). Bu branch'te oradaki seçeneklerin tamamı denendi.

## Ne zaman kullanılır

Menzil dairesi, güvenli bölge, etki alanı için.

## Çalıştırma

```bash
git clone https://github.com/buket-unal/cesium-entity-ornekleri.git
cd cesium-entity-ornekleri
git checkout cesium/buket-unal/ellipse
python3 -m http.server 8000
```

Tarayıcıda `http://localhost:8000` adresini aç. Sağdaki panelden değerleri değiştir; her değişiklik alttaki **Çıktı** listesine ve tarayıcı konsoluna yazılır. Cesium ion hesabı ya da token gerekmez (harita OpenStreetMap'ten gelir). Sayfa `file://` ile açılırsa model ve tileset yüklenmez, bu yüzden yerel sunucu gerekir.

## Denenen değerler ve sonuçlar

| Seçenek | Tür | Denenen değerler | Gözlenen etki |
|---|---|---|---|
| `show` | Property \| boolean | true (varsayılan) · false | false olunca bu grafik çizilmez; entity koleksiyonda ve diğer grafikleri yerinde kalır. |
| `semiMajorAxis` | Property \| number | 500 (daire) · 800 · 1500 | Büyük yarı eksen (m). semiMinorAxis'ten küçük olamaz. |
| `semiMinorAxis` | Property \| number | 200 · 500 · 800 | Küçük yarı eksen (m). |
| `rotation` | Property \| number | 0 · 45° · 90° | Kuzeyden saat yönünün tersine dönüş (radyan). |
| `height` | Property \| number | undefined (zemin) · 200 | Yüzey yüksekliği (m). Verilince zemin çizimi yerine sabit yükseklik kullanılır. |
| `heightReference` | Property \| HeightReference | NONE (varsayılan) · CLAMP_TO_GROUND · RELATIVE_TO_GROUND · CLAMP_TO_TERRAIN · RELATIVE_TO_TERRAIN · CLAMP_TO_3D_TILE · RELATIVE_TO_3D_TILE | Yüksekliğin neye göre yorumlanacağı. NONE: elipsoide göre mutlak; CLAMP_TO_*: zemine yapıştır; RELATIVE_TO_*: zeminden itibaren ölç. |
| `extrudedHeight` | Property \| number | undefined · 400 · 1000 | Verilince yüzey bu yüksekliğe kadar uzatılıp hacimli (kutu gibi) olur. |
| `extrudedHeightReference` | Property \| HeightReference | NONE (varsayılan) · CLAMP_TO_GROUND · RELATIVE_TO_GROUND · CLAMP_TO_TERRAIN · RELATIVE_TO_TERRAIN · CLAMP_TO_3D_TILE · RELATIVE_TO_3D_TILE | extrudedHeight'ın neye göre ölçüleceği. |
| `stRotation` | Property \| number | 0 · 45° · 90° | Doku (texture) koordinatlarının dönüşü. Image/Stripe malzemesi seçince etkisi görünür. |
| `granularity` | Property \| number | RADIANS_PER_DEGREE · 0.0001 · 0.002 (köşeli) | Kenar örnekleme aralığı. Büyük değerde elips köşeli görünür. |
| `numberOfVerticalLines` | Property \| number | 0 · 16 · 64 | Extruded + outline iken dikey çizgi sayısı. |
| `fill` | Property \| boolean | true (varsayılan) · false | false olunca yüzey dolgusu kaybolur; outline açıksa yalnızca kenar çizgileri kalır. |
| `material` | MaterialProperty \| Color | Color.WHITE · Color.RED (alfa 0.6) · Grid · Stripe · Checkerboard · Image (doku) | Yüzeyin rengi/deseni. Color, Grid, Stripe, Checkerboard ve Image malzemeleri denendi; desenler yüzey boyunca tekrar eder. |
| `outline` | Property \| boolean | true · false (varsayılan) | Kenar çizgisi height ya da extrudedHeight verilmişse görünür. |
| `outlineColor` | Property \| Color | BLACK · YELLOW | outline açıkken kenar çizgisinin rengi. |
| `outlineWidth` | Property \| number | 1 · 4 | Çoğu tarayıcıda 1'den kalın çizilmez. |
| `shadows` | Property \| ShadowMode | DISABLED (varsayılan) · ENABLED · CAST_ONLY · RECEIVE_ONLY | Nesnenin gölge düşürüp düşürmediği / gölge alıp almadığı. Gölgeler için viewer.shadows açılır. |
| `distanceDisplayCondition` | Property \| DistanceDisplayCondition | undefined (varsayılan: her mesafede) · 0–2 km (yakınlaşınca görünür) · 0–20 km · 5–50 km (uzaklaşınca görünür) | Kameranın nesneye uzaklığı bu aralıktaysa nesne çizilir. Fare tekerleğiyle yakınlaşıp uzaklaşarak dene. |
| `classificationType` | Property \| ClassificationType | TERRAIN · CESIUM_3D_TILE · BOTH (varsayılan) | Zemine çizilen (height verilmemiş) geometrinin neyi boyayacağı: arazi, 3D Tiles ya da ikisi. Bu sahnede 3D Tiles olmadığı için CESIUM_3D_TILE seçilince geometri kaybolur. |
| `zIndex` | Property \| number | 0 · 2 | Çakışan zemin elipslerinde büyük zIndex üstte. Mavi dairenin zIndex'i 1. |

## Sonuç

EllipseGraphics'in tüm ConstructorOptions seçenekleri panelden tek tek değiştirildi ve yukarıdaki tablodaki etkiler gözlendi. Görsel seçenekler (boyut, renk, malzeme, yükseklik) sahneyi anında değiştirdi; mesafeye bağlı seçenekler (distanceDisplayCondition, *ByDistance) yalnızca kamera yakınlaşıp uzaklaşınca fark edildi; outlineWidth gibi bazı seçenekler WebGL kısıtı nedeniyle çoğu tarayıcıda görünür fark üretmedi.

Dosyalar: `js/ornek.js` (bu özelliğin örneği), `js/ortak.js` ve `css/stil.css` (main'den gelen ortak altyapı).
