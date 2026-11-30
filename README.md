# `polyline`

**Branch:** `cesium/buket-unal/polyline` · Entity.ConstructorOptions özelliği

## Açıklama

PolylineGraphics. Noktaları sırayla birleştiren çizgi. Rota, sınır, bağlantı göstermek için.

Kaynak: [PolylineGraphics.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/PolylineGraphics.html#.ConstructorOptions). Bu branch'te oradaki seçeneklerin tamamı denendi.

## Ne zaman kullanılır

Rota, sınır, bağlantı çizgisi gibi çizgiler için.

## Çalıştırma

```bash
git clone https://github.com/buket-unal/cesium-entity-ornekleri.git
cd cesium-entity-ornekleri
git checkout cesium/buket-unal/polyline
python3 -m http.server 8000
```

Tarayıcıda `http://localhost:8000` adresini aç. Sağdaki panelden değerleri değiştir; her değişiklik alttaki **Çıktı** listesine ve tarayıcı konsoluna yazılır. Cesium ion hesabı ya da token gerekmez (harita OpenStreetMap'ten gelir). Sayfa `file://` ile açılırsa model ve tileset yüklenmez, bu yüzden yerel sunucu gerekir.

## Denenen değerler ve sonuçlar

| Seçenek | Tür | Denenen değerler | Gözlenen etki |
|---|---|---|---|
| `show` | Property \| boolean | true (varsayılan) · false | false olunca bu grafik çizilmez; entity koleksiyonda ve diğer grafikleri yerinde kalır. |
| `positions` | Property \| Cartesian3[] | Zikzak (havada) · 2 nokta · İstanbul–Ankara–İzmir | Çizginin noktaları. |
| `width` | Property \| number | 1 · 4 · 12 | Piksel genişlik. |
| `arcType` | Property \| ArcType | NONE · GEODESIC (varsayılan) · RHUMB | GEODESIC: Dünya üzerinde en kısa yol, RHUMB: sabit pusula açısı, NONE: uzaydan düz çizgi (yerin içinden geçebilir). Uzun mesafede fark görülür: 'İstanbul–Ankara–İzmir' konumlarını seçip uzaklaş. |
| `granularity` | Property \| number | RADIANS_PER_DEGREE · 0.05 (kaba) | arcType NONE değilken ara noktaların açısal aralığı. |
| `clampToGround` | Property \| boolean | true · false (varsayılan) | true olunca yükseklikler yok sayılır, çizgi zemine yapışır. |
| `material` | MaterialProperty \| Color | WHITE · PolylineGlow · PolylineOutline · PolylineArrow · PolylineDash · Stripe | Polyline'a özel malzemeler dahil. |
| `depthFailMaterial` | MaterialProperty \| Color | undefined · RED · PolylineDash (sarı) | Çizginin gri kutunun ARKASINDA kalan kısmı bu malzemeyle çizilir. undefined iken o kısım görünmez. |
| `shadows` | Property \| ShadowMode | DISABLED (varsayılan) · ENABLED · CAST_ONLY · RECEIVE_ONLY | Nesnenin gölge düşürüp düşürmediği / gölge alıp almadığı. Gölgeler için viewer.shadows açılır. |
| `distanceDisplayCondition` | Property \| DistanceDisplayCondition | undefined (varsayılan: her mesafede) · 0–2 km (yakınlaşınca görünür) · 0–20 km · 5–50 km (uzaklaşınca görünür) | Kameranın nesneye uzaklığı bu aralıktaysa nesne çizilir. Fare tekerleğiyle yakınlaşıp uzaklaşarak dene. |
| `classificationType` | Property \| ClassificationType | TERRAIN · CESIUM_3D_TILE · BOTH (varsayılan) | Zemine çizilen (height verilmemiş) geometrinin neyi boyayacağı: arazi, 3D Tiles ya da ikisi. Bu sahnede 3D Tiles olmadığı için CESIUM_3D_TILE seçilince geometri kaybolur. |
| `zIndex` | Property \| number | 0 · 2 | Zemine yapışık çizgiler kesişince büyük zIndex üstte. Mavi çizginin zIndex'i 1. Önce clampToGround'u true yap. |

## Sonuç

PolylineGraphics'in tüm ConstructorOptions seçenekleri panelden tek tek değiştirildi ve yukarıdaki tablodaki etkiler gözlendi. Görsel seçenekler (boyut, renk, malzeme, yükseklik) sahneyi anında değiştirdi; mesafeye bağlı seçenekler (distanceDisplayCondition, *ByDistance) yalnızca kamera yakınlaşıp uzaklaşınca fark edildi; outlineWidth gibi bazı seçenekler WebGL kısıtı nedeniyle çoğu tarayıcıda görünür fark üretmedi.

Dosyalar: `js/ornek.js` (bu özelliğin örneği), `js/ortak.js` ve `css/stil.css` (main'den gelen ortak altyapı).
