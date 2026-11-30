# `label`

**Branch:** `cesium/buket-unal/label` · Entity.ConstructorOptions özelliği

## Açıklama

LabelGraphics. Entity konumunda ekrana dönük metin. İsim, durum, telemetri gibi bilgileri sahne üstünde göstermek için.

Kaynak: [LabelGraphics.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/LabelGraphics.html#.ConstructorOptions). Bu branch'te oradaki seçeneklerin tamamı denendi.

## Ne zaman kullanılır

Nesnenin adını, durumunu ya da telemetrisini sahnede yazı olarak göstermek için.

## Çalıştırma

```bash
git clone https://github.com/buket-unal/cesium-entity-ornekleri.git
cd cesium-entity-ornekleri
git checkout cesium/buket-unal/label
python3 -m http.server 8000
```

Tarayıcıda `http://localhost:8000` adresini aç. Sağdaki panelden değerleri değiştir; her değişiklik alttaki **Çıktı** listesine ve tarayıcı konsoluna yazılır. Cesium ion hesabı ya da token gerekmez (harita OpenStreetMap'ten gelir). Sayfa `file://` ile açılırsa model ve tileset yüklenmez, bu yüzden yerel sunucu gerekir.

## Denenen değerler ve sonuçlar

| Seçenek | Tür | Denenen değerler | Gözlenen etki |
|---|---|---|---|
| `show` | Property \| boolean | true (varsayılan) · false | false olunca bu grafik çizilmez; entity koleksiyonda ve diğer grafikleri yerinde kalır. |
| `text` | Property \| string | 'KOUSTECH İHA-1' · Çok satırlı · CallbackProperty (saat) | \n ile çok satır yazılabilir. |
| `font` | Property \| string | 30px sans-serif (varsayılan) · bold 18px monospace · italic 44px serif | CSS font yazımı. |
| `style` | Property \| LabelStyle | FILL (varsayılan) · OUTLINE · FILL_AND_OUTLINE | Dolgu, dış çizgi ya da ikisi. |
| `fillColor` | Property \| Color | WHITE (varsayılan) · BLACK · RED · YELLOW (alfa 0.5) · CYAN | Metnin dolgu rengi. |
| `outlineColor` | Property \| Color | BLACK · RED | style FILL_AND_OUTLINE / OUTLINE iken görünür. |
| `outlineWidth` | Property \| number | 1 · 4 | Kenar çizgisinin piksel kalınlığı. Çoğu tarayıcıda 1'den kalın çizilmez. |
| `scale` | Property \| number | 0.5 · 1 · 2 | Boyut çarpanı. |
| `showBackground` | Property \| boolean | true · false (varsayılan) | Metnin arkasına kutu çizer. |
| `backgroundColor` | Property \| Color | (0.165, 0.165, 0.165, 0.8) varsayılan · BLUE | showBackground true iken. |
| `backgroundPadding` | Property \| Cartesian2 | (7, 5) · (20, 15) | Piksel iç boşluk. |
| `horizontalOrigin` | Property \| HorizontalOrigin | CENTER (varsayılan) · LEFT · RIGHT | Kırmızı nokta konumdur. |
| `verticalOrigin` | Property \| VerticalOrigin | CENTER (varsayılan) · BOTTOM · BASELINE · TOP | Resmin/metnin hangi dikey kenarının konuma denk geleceği (TOP, CENTER, BASELINE, BOTTOM). |
| `pixelOffset` | Property \| Cartesian2 | (0,0) · (0, -40) · (80, 0) | Ekran pikseli cinsinden kaydırma (x sağa, y aşağı). |
| `eyeOffset` | Property \| Cartesian3 | (0,0,0) · (0,0,-500) | Göz koordinatlarında metre ofset; z negatif olunca kameraya yaklaşır. |
| `heightReference` | Property \| HeightReference | NONE (varsayılan) · CLAMP_TO_GROUND · RELATIVE_TO_GROUND · CLAMP_TO_TERRAIN · RELATIVE_TO_TERRAIN · CLAMP_TO_3D_TILE · RELATIVE_TO_3D_TILE | Yüksekliğin neye göre yorumlanacağı. NONE: elipsoide göre mutlak; CLAMP_TO_*: zemine yapıştır; RELATIVE_TO_*: zeminden itibaren ölç. |
| `scaleByDistance` | Property \| NearFarScalar | undefined · 1 km→1.5, 10 km→0.3 | Yakınlaşıp uzaklaşarak dene. |
| `translucencyByDistance` | Property \| NearFarScalar | undefined · 1 km→1, 8 km→0 | Uzaklaştıkça saydamlaşır (NearFarScalar). |
| `pixelOffsetScaleByDistance` | Property \| NearFarScalar | undefined · 1 km→1, 8 km→0 | Önce pixelOffset'e değer ver. |
| `distanceDisplayCondition` | Property \| DistanceDisplayCondition | undefined (varsayılan: her mesafede) · 0–2 km (yakınlaşınca görünür) · 0–20 km · 5–50 km (uzaklaşınca görünür) | Kameranın nesneye uzaklığı bu aralıktaysa nesne çizilir. Fare tekerleğiyle yakınlaşıp uzaklaşarak dene. |
| `disableDepthTestDistance` | Property \| number | undefined · POSITIVE_INFINITY | Etiketin yerin altında da görünmesi için. Önce aşağıdaki düğmeyle yerin altına al. |
| `Yardımcı` | - | Konumu yerin 300 m altına al · Konumu geri al | Değer değiştirildi; etkisi sahnede doğrudan görülür. |

## Sonuç

LabelGraphics'in tüm ConstructorOptions seçenekleri panelden tek tek değiştirildi ve yukarıdaki tablodaki etkiler gözlendi. Görsel seçenekler (boyut, renk, malzeme, yükseklik) sahneyi anında değiştirdi; mesafeye bağlı seçenekler (distanceDisplayCondition, *ByDistance) yalnızca kamera yakınlaşıp uzaklaşınca fark edildi; outlineWidth gibi bazı seçenekler WebGL kısıtı nedeniyle çoğu tarayıcıda görünür fark üretmedi.

Dosyalar: `js/ornek.js` (bu özelliğin örneği), `js/ortak.js` ve `css/stil.css` (main'den gelen ortak altyapı).
