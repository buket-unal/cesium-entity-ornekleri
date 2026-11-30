# `box`

**Branch:** `cesium/buket-unal/box` · Entity.ConstructorOptions özelliği

## Açıklama

BoxGraphics. Entity konumunu merkez alan, orientation ile dönebilen dikdörtgen prizma.

Kaynak: [BoxGraphics.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/BoxGraphics.html#.ConstructorOptions). Bu branch'te oradaki seçeneklerin tamamı denendi.

## Ne zaman kullanılır

Bina, hedef kutusu, hacim gösterimi gibi dikdörtgen prizmalar için.

## Çalıştırma

```bash
git clone https://github.com/buket-unal/cesium-entity-ornekleri.git
cd cesium-entity-ornekleri
git checkout cesium/buket-unal/box
python3 -m http.server 8000
```

Tarayıcıda `http://localhost:8000` adresini aç. Sağdaki panelden değerleri değiştir; her değişiklik alttaki **Çıktı** listesine ve tarayıcı konsoluna yazılır. Cesium ion hesabı ya da token gerekmez (harita OpenStreetMap'ten gelir). Sayfa `file://` ile açılırsa model ve tileset yüklenmez, bu yüzden yerel sunucu gerekir.

## Denenen değerler ve sonuçlar

| Seçenek | Tür | Denenen değerler | Gözlenen etki |
|---|---|---|---|
| `show` | Property \| boolean | true (varsayılan) · false | false olunca bu grafik çizilmez; entity koleksiyonda ve diğer grafikleri yerinde kalır. |
| `dimensions` | Property \| Cartesian3 | (400, 300, 200) · (100, 100, 100) · (800, 50, 500) duvar gibi | Uzunluk, genişlik, yükseklik (metre). |
| `heightReference` | Property \| HeightReference | NONE (varsayılan) · CLAMP_TO_GROUND · RELATIVE_TO_GROUND · CLAMP_TO_TERRAIN · RELATIVE_TO_TERRAIN · CLAMP_TO_3D_TILE · RELATIVE_TO_3D_TILE | Kutu 300 m yükseklikte. CLAMP_TO_GROUND kutunun merkezini yere oturtur (yarısı yerin altında kalır); RELATIVE_TO_GROUND yükseklikleri zeminden ölçer. |
| `fill` | Property \| boolean | true (varsayılan) · false | Yüzeyler dolu mu. |
| `material` | MaterialProperty \| Color | Color.WHITE · Color.RED (alfa 0.6) · Grid · Stripe · Checkerboard · Image (doku) | Yüzeylerin malzemesi. |
| `outline` | Property \| boolean | true · false (varsayılan) | Kenar çizgileri. fill=false ile birlikte tel kafes görünüm verir. |
| `outlineColor` | Property \| Color | BLACK (varsayılan) · YELLOW · RED | outline açıkken çizgi rengi. |
| `outlineWidth` | Property \| number | 1 · 5 | Çoğu tarayıcı/WebGL 1'den kalın çizgiyi desteklemez; fark görmüyorsan bu beklenen davranıştır. |
| `shadows` | Property \| ShadowMode | DISABLED (varsayılan) · ENABLED · CAST_ONLY · RECEIVE_ONLY | Nesnenin gölge düşürüp düşürmediği / gölge alıp almadığı. Gölgeler için viewer.shadows açılır. |
| `distanceDisplayCondition` | Property \| DistanceDisplayCondition | undefined (varsayılan: her mesafede) · 0–2 km (yakınlaşınca görünür) · 0–20 km · 5–50 km (uzaklaşınca görünür) | Kameranın nesneye uzaklığı bu aralıktaysa nesne çizilir. Fare tekerleğiyle yakınlaşıp uzaklaşarak dene. |

## Sonuç

BoxGraphics'in tüm ConstructorOptions seçenekleri panelden tek tek değiştirildi ve yukarıdaki tablodaki etkiler gözlendi. Görsel seçenekler (boyut, renk, malzeme, yükseklik) sahneyi anında değiştirdi; mesafeye bağlı seçenekler (distanceDisplayCondition, *ByDistance) yalnızca kamera yakınlaşıp uzaklaşınca fark edildi; outlineWidth gibi bazı seçenekler WebGL kısıtı nedeniyle çoğu tarayıcıda görünür fark üretmedi.

Dosyalar: `js/ornek.js` (bu özelliğin örneği), `js/ortak.js` ve `css/stil.css` (main'den gelen ortak altyapı).
