# `model`

**Branch:** `cesium/buket-unal/model` · Entity.ConstructorOptions özelliği

## Açıklama

ModelGraphics. Entity konumuna glTF/GLB 3B model yerleştirir; orientation ile döner. Örnek model: Cesium_Air.glb (pervaneleri animasyonlu).

Kaynak: [ModelGraphics.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/ModelGraphics.html#.ConstructorOptions). Bu branch'te oradaki seçeneklerin tamamı denendi.

## Ne zaman kullanılır

Gerçekçi 3B nesneler (uçak, araç, bina) için.

## Çalıştırma

```bash
git clone https://github.com/buket-unal/cesium-entity-ornekleri.git
cd cesium-entity-ornekleri
git checkout cesium/buket-unal/model
python3 -m http.server 8000
```

Tarayıcıda `http://localhost:8000` adresini aç. Sağdaki panelden değerleri değiştir; her değişiklik alttaki **Çıktı** listesine ve tarayıcı konsoluna yazılır. Cesium ion hesabı ya da token gerekmez (harita OpenStreetMap'ten gelir). Sayfa `file://` ile açılırsa model ve tileset yüklenmez, bu yüzden yerel sunucu gerekir.

## Denenen değerler ve sonuçlar

| Seçenek | Tür | Denenen değerler | Gözlenen etki |
|---|---|---|---|
| `show` | Property \| boolean | true (varsayılan) · false | false olunca bu grafik çizilmez; entity koleksiyonda ve diğer grafikleri yerinde kalır. |
| `uri` | Property \| string \| Resource | veri/Cesium_Air.glb · olmayan.glb (hatalı) | glTF/GLB dosya yolu. Yanlış yol verilince model yüklenmez, konsolda hata görünür. |
| `scale` | Property \| number | 0.5 · 1 · 3 | Düzgün ölçek çarpanı. |
| `minimumPixelSize` | Property \| number | 0 · 64 · 128 | Uzaklaşınca model en az bu kadar piksel kalır. Uzaklaşarak dene. |
| `maximumScale` | Property \| number | undefined · 2 · 20000 | minimumPixelSize'ın büyütebileceği en büyük ölçek (üst sınır). |
| `incrementallyLoadTextures` | Property \| boolean | true (varsayılan) · false | Dokuların model göründükten sonra akışla yüklenmesine izin verir. Küçük bir modelde fark algılanmaz; büyük modellerde ilk görünme süresini etkiler. |
| `enableVerticalExaggeration` | Property \| boolean | true (varsayılan) · false | Sahnede dikey abartma 3× yapılır: true iken model yerden 3 kat yükseğe çıkar, false iken gerçek yüksekliğinde kalır. |
| `heightReference` | Property \| HeightReference | NONE (varsayılan) · CLAMP_TO_GROUND · RELATIVE_TO_GROUND · CLAMP_TO_TERRAIN · RELATIVE_TO_TERRAIN · CLAMP_TO_3D_TILE · RELATIVE_TO_3D_TILE | Yüksekliğin neye göre yorumlanacağı. NONE: elipsoide göre mutlak; CLAMP_TO_*: zemine yapıştır; RELATIVE_TO_*: zeminden itibaren ölç. |
| `runAnimations` | Property \| boolean | true (varsayılan) · false | Modeldeki glTF animasyonları (pervaneler) oynatılsın mı. |
| `clampAnimations` | Property \| boolean | true (varsayılan) · false | Animasyon bittiğinde son pozda kalsın mı. Saat animasyon süresini aşınca fark görülür. |
| `color` | Property \| Color | WHITE (varsayılan) · BLACK · RED · YELLOW (alfa 0.5) · CYAN | Modelin rengiyle karıştırılır. |
| `colorBlendMode` | Property \| ColorBlendMode | HIGHLIGHT (varsayılan) · REPLACE · MIX | HIGHLIGHT çarpar, REPLACE tamamen değiştirir, MIX colorBlendAmount oranında karıştırır. Önce RED renk seç. |
| `colorBlendAmount` | Property \| number | 0 · 0.5 · 1 | Yalnızca MIX modunda: 0 = orijinal, 1 = tamamen renk. |
| `silhouetteSize` | Property \| number | 0 · 2 · 6 | Piksel cinsinden kontur kalınlığı. |
| `silhouetteColor` | Property \| Color | RED (varsayılan) · YELLOW · CYAN (alfa 0.5) | silhouetteSize > 0 iken görünür. |
| `imageBasedLightingFactor` | Property \| Cartesian2 | (1, 1) · (0, 0) · (1, 0) | Ortam ışığının (diffuse, specular) katkısı. (0,0) → model düz ve koyulaşır. |
| `lightColor` | Property \| Color | undefined · Turuncu (3,1.5,0.5) · Mavi zayıf | Modeli aydınlatan ışığın rengi/şiddeti. undefined → sahnenin ışığı. |
| `environmentMapOptions` | PropertyBag \| Object | undefined · { enabled: false } · { brightness: 3 } · { saturation: 0 } | Modelin yansıttığı dinamik ortam haritasının ayarları (DynamicEnvironmentMapManager). brightness/saturation farkı modelin metalik yüzeylerinde görülür. |
| `shadows` | Property \| ShadowMode | DISABLED · ENABLED (varsayılan) · CAST_ONLY · RECEIVE_ONLY | Nesnenin gölge düşürüp düşürmediği / gölge alıp almadığı. Gölgeler için viewer.shadows açılır. |
| `distanceDisplayCondition` | Property \| DistanceDisplayCondition | undefined (varsayılan: her mesafede) · 0–2 km (yakınlaşınca görünür) · 0–20 km · 5–50 km (uzaklaşınca görünür) | Kameranın nesneye uzaklığı bu aralıktaysa nesne çizilir. Fare tekerleğiyle yakınlaşıp uzaklaşarak dene. |
| `nodeTransformations` | PropertyBag \| Object<string, TranslationRotationScale> | undefined · Prop ölçek ×3 · Cesium_Air 2 m yukarı | Modeldeki adlı düğümleri (node) ayrı dönüştürür. Bu modelde düğümler: Prop, Prop__2_, Cesium_Air. Pervane animasyonu düğümü ezebileceği için önce runAnimations=false yap. |
| `articulations` | PropertyBag \| Object<string, number> | undefined · { 'Kanat Yalpa': 30 } | AGI_articulations uzantılı modellerde 'eklem aşama' → değer. Bu modelde articulation yok; değer atanır ama görünür değişiklik olmaz (beklenen sonuç). |
| `clippingPlanes` | Property \| ClippingPlaneCollection | undefined · Yarıdan kes (x ekseni) · Üstten kes (z ekseni) | Düzlemlerin bir tarafını çizmez; modeli kesit olarak görmeye yarar. |
| `customShader` | Property \| CustomShader | undefined · Normal renkleri · Zamanla yanıp sönen | GLSL ile modelin görünümünü değiştirir. |

## Sonuç

ModelGraphics'in tüm ConstructorOptions seçenekleri panelden tek tek değiştirildi ve yukarıdaki tablodaki etkiler gözlendi. Görsel seçenekler (boyut, renk, malzeme, yükseklik) sahneyi anında değiştirdi; mesafeye bağlı seçenekler (distanceDisplayCondition, *ByDistance) yalnızca kamera yakınlaşıp uzaklaşınca fark edildi; outlineWidth gibi bazı seçenekler WebGL kısıtı nedeniyle çoğu tarayıcıda görünür fark üretmedi.

Dosyalar: `js/ornek.js` (bu özelliğin örneği), `js/ortak.js` ve `css/stil.css` (main'den gelen ortak altyapı).
