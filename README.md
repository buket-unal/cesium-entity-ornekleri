# `point`

**Branch:** `cesium/buket-unal/point` · Entity.ConstructorOptions özelliği

## Açıklama

PointGraphics. Entity konumunda piksel boyutu sabit bir daire. Çok sayıda nesneyi (İHA, hedef, sensör) hafifçe göstermek için.

Kaynak: [PointGraphics.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/PointGraphics.html#.ConstructorOptions). Bu branch'te oradaki seçeneklerin tamamı denendi.

## Ne zaman kullanılır

Çok sayıda nesneyi hafif ve sabit boyutlu nokta olarak göstermek için.

## Çalıştırma

```bash
git clone https://github.com/buket-unal/cesium-entity-ornekleri.git
cd cesium-entity-ornekleri
git checkout cesium/buket-unal/point
python3 -m http.server 8000
```

Tarayıcıda `http://localhost:8000` adresini aç. Sağdaki panelden değerleri değiştir; her değişiklik alttaki **Çıktı** listesine ve tarayıcı konsoluna yazılır. Cesium ion hesabı ya da token gerekmez (harita OpenStreetMap'ten gelir). Sayfa `file://` ile açılırsa model ve tileset yüklenmez, bu yüzden yerel sunucu gerekir.

## Denenen değerler ve sonuçlar

| Seçenek | Tür | Denenen değerler | Gözlenen etki |
|---|---|---|---|
| `show` | Property \| boolean | true (varsayılan) · false | false olunca bu grafik çizilmez; entity koleksiyonda ve diğer grafikleri yerinde kalır. |
| `pixelSize` | Property \| number | 1 (varsayılan) · 8 · 20 · 50 | Piksel çap (varsayılan 1). |
| `color` | Property \| Color | WHITE (varsayılan) · BLACK · RED · YELLOW (alfa 0.5) · CYAN | Rengi değiştirir. |
| `outlineWidth` | Property \| number | 0 · 3 · 8 | Dış halka kalınlığı (piksel). |
| `outlineColor` | Property \| Color | BLACK · RED | outlineWidth > 0 iken görünür. |
| `heightReference` | Property \| HeightReference | NONE (varsayılan) · CLAMP_TO_GROUND · RELATIVE_TO_GROUND · CLAMP_TO_TERRAIN · RELATIVE_TO_TERRAIN · CLAMP_TO_3D_TILE · RELATIVE_TO_3D_TILE | Yüksekliğin neye göre yorumlanacağı. NONE: elipsoide göre mutlak; CLAMP_TO_*: zemine yapıştır; RELATIVE_TO_*: zeminden itibaren ölç. |
| `scaleByDistance` | Property \| NearFarScalar | undefined · 1 km→2, 10 km→0.3 | Yakınlaşıp uzaklaşarak dene. |
| `translucencyByDistance` | Property \| NearFarScalar | undefined · 1 km→1, 8 km→0 | Uzaklaştıkça saydamlaşır (NearFarScalar). |
| `distanceDisplayCondition` | Property \| DistanceDisplayCondition | undefined (varsayılan: her mesafede) · 0–2 km (yakınlaşınca görünür) · 0–20 km · 5–50 km (uzaklaşınca görünür) | Kameranın nesneye uzaklığı bu aralıktaysa nesne çizilir. Fare tekerleğiyle yakınlaşıp uzaklaşarak dene. |
| `disableDepthTestDistance` | Property \| number | undefined · POSITIVE_INFINITY | Yerin altındaki noktayı da göster. Önce düğmeyle yerin altına al. |
| `Yardımcı` | - | Yerin 300 m altına al · Geri al | Değer değiştirildi; etkisi sahnede doğrudan görülür. |
| `splitDirection` | Property \| SplitDirection | LEFT · NONE (varsayılan) · RIGHT | Ekran ortadan bölünür; LEFT/RIGHT seçince nokta yalnızca o yarıda görünür. |

## Sonuç

PointGraphics'in tüm ConstructorOptions seçenekleri panelden tek tek değiştirildi ve yukarıdaki tablodaki etkiler gözlendi. Görsel seçenekler (boyut, renk, malzeme, yükseklik) sahneyi anında değiştirdi; mesafeye bağlı seçenekler (distanceDisplayCondition, *ByDistance) yalnızca kamera yakınlaşıp uzaklaşınca fark edildi; outlineWidth gibi bazı seçenekler WebGL kısıtı nedeniyle çoğu tarayıcıda görünür fark üretmedi.

Dosyalar: `js/ornek.js` (bu özelliğin örneği), `js/ortak.js` ve `css/stil.css` (main'den gelen ortak altyapı).
