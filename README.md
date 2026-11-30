# `path`

**Branch:** `cesium/buket-unal/path` · Entity.ConstructorOptions özelliği

## Açıklama

PathGraphics. Konumu zamana bağlı (SampledPositionProperty gibi) olan entity'nin izini çizer. leadTime ileriyi, trailTime geçmişi gösterir. Uçuş rotası gösterimi için.

Kaynak: [PathGraphics.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/PathGraphics.html#.ConstructorOptions). Bu branch'te oradaki seçeneklerin tamamı denendi.

## Ne zaman kullanılır

Hareketli bir nesnenin geçtiği/geçeceği rotayı göstermek için.

## Çalıştırma

```bash
git clone https://github.com/buket-unal/cesium-entity-ornekleri.git
cd cesium-entity-ornekleri
git checkout cesium/buket-unal/path
python3 -m http.server 8000
```

Tarayıcıda `http://localhost:8000` adresini aç. Sağdaki panelden değerleri değiştir; her değişiklik alttaki **Çıktı** listesine ve tarayıcı konsoluna yazılır. Cesium ion hesabı ya da token gerekmez (harita OpenStreetMap'ten gelir). Sayfa `file://` ile açılırsa model ve tileset yüklenmez, bu yüzden yerel sunucu gerekir.

## Denenen değerler ve sonuçlar

| Seçenek | Tür | Denenen değerler | Gözlenen etki |
|---|---|---|---|
| `show` | Property \| boolean | true (varsayılan) · false | false olunca bu grafik çizilmez; entity koleksiyonda ve diğer grafikleri yerinde kalır. |
| `leadTime` | Property \| number | 0 · 30 · 120 (tüm rota) | Şimdiden ileriye kaç saniyelik yol çizilsin. |
| `trailTime` | Property \| number | 10 · 60 · 120 | Geride kaç saniyelik iz kalsın. |
| `width` | Property \| number | 1 · 3 · 10 | Piksel genişlik. |
| `resolution` | Property \| number | 1 · 60 (varsayılan) · 20 | Yol örnekleme adımı (sn). Büyük değer köşeli rota. |
| `material` | MaterialProperty \| Color | YELLOW · PolylineGlow · PolylineOutline · PolylineDash · Composite (0–60 kırmızı, 60–120 yeşil) | Polyline malzemeleri kullanılır. |
| `materialMode` | Property \| PathMode | WHOLE (varsayılan) · PORTIONS | WHOLE: tüm yola o anki tek malzeme uygulanır. PORTIONS: zamana bağlı malzemede her parça kendi zamanının rengini alır. Önce material'da Composite seç, leadTime/trailTime'ı 120 yap. |
| `relativeTo` | Property \| string | undefined (FIXED) · 'FIXED' · 'INERTIAL' · 'lider' (entity id) | Yolun hangi çerçevede çizileceği. 'lider' verilince yol, doğuya giden mavi noktaya göre çizilir (ona göre bağıl hareket). |
| `distanceDisplayCondition` | Property \| DistanceDisplayCondition | undefined (varsayılan: her mesafede) · 0–2 km (yakınlaşınca görünür) · 0–20 km · 5–50 km (uzaklaşınca görünür) | Kameranın nesneye uzaklığı bu aralıktaysa nesne çizilir. Fare tekerleğiyle yakınlaşıp uzaklaşarak dene. |

## Sonuç

PathGraphics'in tüm ConstructorOptions seçenekleri panelden tek tek değiştirildi ve yukarıdaki tablodaki etkiler gözlendi. Görsel seçenekler (boyut, renk, malzeme, yükseklik) sahneyi anında değiştirdi; mesafeye bağlı seçenekler (distanceDisplayCondition, *ByDistance) yalnızca kamera yakınlaşıp uzaklaşınca fark edildi; outlineWidth gibi bazı seçenekler WebGL kısıtı nedeniyle çoğu tarayıcıda görünür fark üretmedi.

Dosyalar: `js/ornek.js` (bu özelliğin örneği), `js/ortak.js` ve `css/stil.css` (main'den gelen ortak altyapı).
