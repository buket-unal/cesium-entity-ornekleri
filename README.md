# `corridor`

**Branch:** `cesium/buket-unal/corridor` · Entity.ConstructorOptions özelliği

## Açıklama

CorridorGraphics. Verilen noktalar boyunca width genişliğinde şerit. Yükseklik verilmezse zemine çizilir; extrudedHeight ile hacimli olur. Uçuş koridoru, yol gibi alanlar için.

Kaynak: [CorridorGraphics.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/CorridorGraphics.html#.ConstructorOptions). Bu branch'te oradaki seçeneklerin tamamı denendi.

## Ne zaman kullanılır

Uçuş koridoru, yol, belirli genişlikte rota alanı için.

## Çalıştırma

```bash
git clone https://github.com/buket-unal/cesium-entity-ornekleri.git
cd cesium-entity-ornekleri
git checkout cesium/buket-unal/corridor
python3 -m http.server 8000
```

Tarayıcıda `http://localhost:8000` adresini aç. Sağdaki panelden değerleri değiştir; her değişiklik alttaki **Çıktı** listesine ve tarayıcı konsoluna yazılır. Cesium ion hesabı ya da token gerekmez (harita OpenStreetMap'ten gelir). Sayfa `file://` ile açılırsa model ve tileset yüklenmez, bu yüzden yerel sunucu gerekir.

## Denenen değerler ve sonuçlar

| Seçenek | Tür | Denenen değerler | Gözlenen etki |
|---|---|---|---|
| `show` | Property \| boolean | true (varsayılan) · false | false olunca bu grafik çizilmez; entity koleksiyonda ve diğer grafikleri yerinde kalır. |
| `positions` | Property \| Cartesian3[] | 4 noktalı zikzak · 2 noktalı düz · Keskin dönüşlü | Koridorun orta çizgisi. |
| `width` | Property \| number | 100 · 300 · 800 | Metre cinsinden genişlik. |
| `cornerType` | Property \| CornerType | ROUNDED (varsayılan) · MITERED · BEVELED | Dönüşlerde köşe şekli. ROUNDED yuvarlak, MITERED sivri, BEVELED kesik. |
| `height` | Property \| number | undefined (zemin) · 0 · 300 | Elipsoide göre yükseklik (m). Verilince koridor zeminden ayrılır; classificationType ve zIndex etkisizleşir. |
| `heightReference` | Property \| HeightReference | NONE (varsayılan) · CLAMP_TO_GROUND · RELATIVE_TO_GROUND · CLAMP_TO_TERRAIN · RELATIVE_TO_TERRAIN · CLAMP_TO_3D_TILE · RELATIVE_TO_3D_TILE | Yüksekliğin neye göre yorumlanacağı. NONE: elipsoide göre mutlak; CLAMP_TO_*: zemine yapıştır; RELATIVE_TO_*: zeminden itibaren ölç. |
| `extrudedHeight` | Property \| number | undefined · 400 · 1000 | Hacim için ikinci yüzey yüksekliği. |
| `extrudedHeightReference` | Property \| HeightReference | NONE (varsayılan) · CLAMP_TO_GROUND · RELATIVE_TO_GROUND · CLAMP_TO_TERRAIN · RELATIVE_TO_TERRAIN · CLAMP_TO_3D_TILE · RELATIVE_TO_3D_TILE | extrudedHeight'ın neye göre ölçüleceği. |
| `granularity` | Property \| number | RADIANS_PER_DEGREE (varsayılan) · 0.0001 (ince) · 0.01 (kaba) | Noktalar arası açısal örnekleme (radyan). Büyük değer = kaba geometri. Fark, yuvarlak köşelerde belirgindir. |
| `fill` | Property \| boolean | true (varsayılan) · false | false olunca yüzey dolgusu kaybolur; outline açıksa yalnızca kenar çizgileri kalır. |
| `material` | MaterialProperty \| Color | Color.WHITE · Color.RED (alfa 0.6) · Grid · Stripe · Checkerboard · Image (doku) | Yüzeyin rengi/deseni. Color, Grid, Stripe, Checkerboard ve Image malzemeleri denendi; desenler yüzey boyunca tekrar eder. |
| `outline` | Property \| boolean | true · false (varsayılan) | Kenar çizgisi yalnızca height ya da extrudedHeight verilmişse çizilir. |
| `outlineColor` | Property \| Color | BLACK · YELLOW | outline açıkken kenar çizgisinin rengi. |
| `outlineWidth` | Property \| number | 1 · 4 | Çoğu tarayıcıda 1'den kalın çizilmez. |
| `shadows` | Property \| ShadowMode | DISABLED (varsayılan) · ENABLED · CAST_ONLY · RECEIVE_ONLY | Nesnenin gölge düşürüp düşürmediği / gölge alıp almadığı. Gölgeler için viewer.shadows açılır. |
| `distanceDisplayCondition` | Property \| DistanceDisplayCondition | undefined (varsayılan: her mesafede) · 0–2 km (yakınlaşınca görünür) · 0–20 km · 5–50 km (uzaklaşınca görünür) | Kameranın nesneye uzaklığı bu aralıktaysa nesne çizilir. Fare tekerleğiyle yakınlaşıp uzaklaşarak dene. |
| `classificationType` | Property \| ClassificationType | TERRAIN · CESIUM_3D_TILE · BOTH (varsayılan) | Zemine çizilen (height verilmemiş) geometrinin neyi boyayacağı: arazi, 3D Tiles ya da ikisi. Bu sahnede 3D Tiles olmadığı için CESIUM_3D_TILE seçilince geometri kaybolur. |
| `zIndex` | Property \| number | 0 · 2 | Zemine çizilen iki koridor üst üste gelince büyük zIndex üstte görünür. Mavi koridorun zIndex'i 1. |

## Sonuç

CorridorGraphics'in tüm ConstructorOptions seçenekleri panelden tek tek değiştirildi ve yukarıdaki tablodaki etkiler gözlendi. Görsel seçenekler (boyut, renk, malzeme, yükseklik) sahneyi anında değiştirdi; mesafeye bağlı seçenekler (distanceDisplayCondition, *ByDistance) yalnızca kamera yakınlaşıp uzaklaşınca fark edildi; outlineWidth gibi bazı seçenekler WebGL kısıtı nedeniyle çoğu tarayıcıda görünür fark üretmedi.

Dosyalar: `js/ornek.js` (bu özelliğin örneği), `js/ortak.js` ve `css/stil.css` (main'den gelen ortak altyapı).
