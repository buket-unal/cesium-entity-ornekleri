# `billboard`

**Branch:** `cesium/buket-unal/billboard` · Entity.ConstructorOptions özelliği

## Açıklama

BillboardGraphics. Entity konumunda, her zaman kameraya dönük duran bir resim (ikon, işaret). Aşağıda BillboardGraphics.ConstructorOptions'daki tüm seçenekler var.

Kaynak: [BillboardGraphics.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/BillboardGraphics.html#.ConstructorOptions). Bu branch'te oradaki seçeneklerin tamamı denendi.

## Ne zaman kullanılır

İkon, işaret, sembol gibi her zaman kameraya bakan resimler için.

## Çalıştırma

```bash
git clone https://github.com/buket-unal/cesium-entity-ornekleri.git
cd cesium-entity-ornekleri
git checkout cesium/buket-unal/billboard
python3 -m http.server 8000
```

Tarayıcıda `http://localhost:8000` adresini aç. Sağdaki panelden değerleri değiştir; her değişiklik alttaki **Çıktı** listesine ve tarayıcı konsoluna yazılır. Cesium ion hesabı ya da token gerekmez (harita OpenStreetMap'ten gelir). Sayfa `file://` ile açılırsa model ve tileset yüklenmez, bu yüzden yerel sunucu gerekir.

## Denenen değerler ve sonuçlar

| Seçenek | Tür | Denenen değerler | Gözlenen etki |
|---|---|---|---|
| `show` | Property \| boolean | true (varsayılan) · false | false olunca bu grafik çizilmez; entity koleksiyonda ve diğer grafikleri yerinde kalır. |
| `image` | Property \| string \| HTMLCanvasElement | Canvas (mavi) · Canvas (yeşil) · URL: veri/kou.png · PinBuilder ikonu | URL, resim ya da canvas olabilir. |
| `scale` | Property \| number | 0.5 · 1 (varsayılan) · 2 | Resmin piksel boyutunu çarpar. |
| `color` | Property \| Color | WHITE (varsayılan) · BLACK · RED · YELLOW (alfa 0.5) · CYAN | Resmin renkleriyle çarpılır (tonlama/şeffaflık). |
| `rotation` | Property \| number | 0 (varsayılan) · 45° · 180° | Radyan, alignedAxis etrafında döndürür. |
| `alignedAxis` | Property \| Cartesian3 | Cartesian3.ZERO (varsayılan) · UNIT_Z | ZERO ise ekrana göre döner; UNIT_Z gibi bir eksen verilirse dünya eksenine hizalanır (kamerayı çevirince fark görünür). |
| `width` | Property \| number | undefined · 64 · 200 | Piksel genişlik; undefined ise resmin kendi genişliği. |
| `height` | Property \| number | undefined · 32 · 200 | Piksel yükseklik. |
| `sizeInMeters` | Property \| boolean | true · false (varsayılan) | true olunca width/height metre olarak yorumlanır; yakınlaşınca büyür, uzaklaşınca küçülür. |
| `imageSubRegion` | Property \| BoundingRectangle | undefined (tamamı) · Sol üst 64×64 · Alt şerit 128×40 | Resmin yalnızca bir bölgesini (piksel) kullan. |
| `horizontalOrigin` | Property \| HorizontalOrigin | CENTER (varsayılan) · LEFT · RIGHT | Resmin hangi kenarı konuma denk gelir (kırmızı nokta konumdur). |
| `verticalOrigin` | Property \| VerticalOrigin | CENTER (varsayılan) · BOTTOM · BASELINE · TOP | Resmin/metnin hangi dikey kenarının konuma denk geleceği (TOP, CENTER, BASELINE, BOTTOM). |
| `pixelOffset` | Property \| Cartesian2 | (0, 0) · (50, 0) · (0, -60) | Ekran pikseli cinsinden kaydırma (x sağa, y aşağı). |
| `eyeOffset` | Property \| Cartesian3 | (0,0,0) · (0, 0, -500) · (100, 0, 0) | Göz koordinatlarında metre ofset; z negatif olunca kameraya yaklaşır ve önündeki nesnelerin önüne çıkar. |
| `heightReference` | Property \| HeightReference | NONE (varsayılan) · CLAMP_TO_GROUND · RELATIVE_TO_GROUND · CLAMP_TO_TERRAIN · RELATIVE_TO_TERRAIN · CLAMP_TO_3D_TILE · RELATIVE_TO_3D_TILE | Yüksekliğin neye göre yorumlanacağı. NONE: elipsoide göre mutlak; CLAMP_TO_*: zemine yapıştır; RELATIVE_TO_*: zeminden itibaren ölç. |
| `scaleByDistance` | Property \| NearFarScalar | undefined · 1 km→1.5, 10 km→0.3 | Yakın mesafede ölçek 1.5, uzakta 0.3. Fare tekerleğiyle yakınlaş/uzaklaş. |
| `translucencyByDistance` | Property \| NearFarScalar | undefined · 1 km→1, 8 km→0 | Uzaklaştıkça saydamlaşır. |
| `pixelOffsetScaleByDistance` | Property \| NearFarScalar | undefined · 1 km→1, 8 km→0 | pixelOffset'i mesafeye göre ölçekler. Önce pixelOffset'e değer ver. |
| `distanceDisplayCondition` | Property \| DistanceDisplayCondition | undefined (varsayılan: her mesafede) · 0–2 km (yakınlaşınca görünür) · 0–20 km · 5–50 km (uzaklaşınca görünür) | Kameranın nesneye uzaklığı bu aralıktaysa nesne çizilir. Fare tekerleğiyle yakınlaşıp uzaklaşarak dene. |
| `disableDepthTestDistance` | Property \| number | undefined (0) · Number.POSITIVE_INFINITY | Bu mesafeden yakında derinlik testi kapanır; billboard yerin/nesnelerin arkasında kalsa da görünür. Konumu yerin altına almak için heightReference'ı NONE yap ve aşağıdaki düğmeyi kullan. |
| `Yardımcı` | - | Konumu yerin 300 m altına al · Konumu 100 m'ye geri al | Değer değiştirildi; etkisi sahnede doğrudan görülür. |
| `splitDirection` | Property \| SplitDirection | LEFT · NONE (varsayılan) · RIGHT | viewer.scene.splitPosition ile ekran ikiye bölününce billboard'un hangi tarafta çizileceği. Bölme çizgisi ekranın ortasına ayarlanır. |

## Sonuç

BillboardGraphics'in tüm ConstructorOptions seçenekleri panelden tek tek değiştirildi ve yukarıdaki tablodaki etkiler gözlendi. Görsel seçenekler (boyut, renk, malzeme, yükseklik) sahneyi anında değiştirdi; mesafeye bağlı seçenekler (distanceDisplayCondition, *ByDistance) yalnızca kamera yakınlaşıp uzaklaşınca fark edildi; outlineWidth gibi bazı seçenekler WebGL kısıtı nedeniyle çoğu tarayıcıda görünür fark üretmedi.

Dosyalar: `js/ornek.js` (bu özelliğin örneği), `js/ortak.js` ve `css/stil.css` (main'den gelen ortak altyapı).
