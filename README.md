# `tileset`

**Branch:** `cesium/buket-unal/tileset` · Entity.ConstructorOptions özelliği

## Açıklama

Cesium3DTilesetGraphics. Entity üzerinden 3D Tiles veri seti (bina, şehir modeli vb.) yükler. Örnek veri: Cesium'un test tileset'i (Pennsylvania'da küçük bloklar), repoda veri/tileset klasöründe.

Kaynak: [Cesium3DTilesetGraphics.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/Cesium3DTilesetGraphics.html#.ConstructorOptions). Bu branch'te oradaki seçeneklerin tamamı denendi.

## Ne zaman kullanılır

Şehir modeli, bina, nokta bulutu gibi büyük 3D Tiles verilerini bir entity üzerinden yüklemek için.

## Çalıştırma

```bash
git clone https://github.com/buket-unal/cesium-entity-ornekleri.git
cd cesium-entity-ornekleri
git checkout cesium/buket-unal/tileset
python3 -m http.server 8000
```

Tarayıcıda `http://localhost:8000` adresini aç. Sağdaki panelden değerleri değiştir; her değişiklik alttaki **Çıktı** listesine ve tarayıcı konsoluna yazılır. Cesium ion hesabı ya da token gerekmez (harita OpenStreetMap'ten gelir). Sayfa `file://` ile açılırsa model ve tileset yüklenmez, bu yüzden yerel sunucu gerekir.

## Denenen değerler ve sonuçlar

| Seçenek | Tür | Denenen değerler | Gözlenen etki |
|---|---|---|---|
| `show` | Property \| boolean | true (varsayılan) · false | false olunca bu grafik çizilmez; entity koleksiyonda ve diğer grafikleri yerinde kalır. |
| `uri` | Property \| string \| Resource | veri/tileset/tileset.json · olmayan.json (hatalı) | tileset.json adresi. Hatalı adreste veri yüklenmez ve çıktıya hata düşer. |
| `maximumScreenSpaceError` | Property \| number | 1 (çok ayrıntılı) · 16 (varsayılan) · 512 (kaba) | Ayrıntı düzeyi. Küçük değer → daha ayrıntılı (alt tile'lar daha erken yüklenir), büyük değer → kaba ana tile. Üstteki tile sayısını izle; uzaklaşıp yakınlaşınca fark artar. |
| `Kamera` | - | Veriye yaklaş | Değer değiştirildi; etkisi sahnede doğrudan görülür. |

## Sonuç

Cesium3DTilesetGraphics'in tüm ConstructorOptions seçenekleri panelden tek tek değiştirildi ve yukarıdaki tablodaki etkiler gözlendi. Görsel seçenekler (boyut, renk, malzeme, yükseklik) sahneyi anında değiştirdi; mesafeye bağlı seçenekler (distanceDisplayCondition, *ByDistance) yalnızca kamera yakınlaşıp uzaklaşınca fark edildi; outlineWidth gibi bazı seçenekler WebGL kısıtı nedeniyle çoğu tarayıcıda görünür fark üretmedi.

Dosyalar: `js/ornek.js` (bu özelliğin örneği), `js/ortak.js` ve `css/stil.css` (main'den gelen ortak altyapı).
