# `position`

**Branch:** `cesium/buket-unal/position` · Entity.ConstructorOptions özelliği

## Açıklama

PositionProperty | Cartesian3 | CallbackPositionProperty. Entity'nin ECEF (Dünya merkezli) koordinatlardaki konumu. Nokta, etiket, model gibi konuma bağlı tüm grafikler buradan çizilir.

Kaynak: [Entity.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions)

## Ne zaman kullanılır

Konuma bağlı her grafik (point, label, model, box...) ve hareketli nesneler için.

## Çalıştırma

```bash
git clone https://github.com/buket-unal/cesium-entity-ornekleri.git
cd cesium-entity-ornekleri
git checkout cesium/buket-unal/position
python3 -m http.server 8000
```

Tarayıcıda `http://localhost:8000` adresini aç. Sağdaki panelden değerleri değiştir; her değişiklik alttaki **Çıktı** listesine ve tarayıcı konsoluna yazılır. Cesium ion hesabı ya da token gerekmez (harita OpenStreetMap'ten gelir). Sayfa `file://` ile açılırsa model ve tileset yüklenmez, bu yüzden yerel sunucu gerekir.

## Denenen değerler ve sonuçlar

| Seçenek | Tür | Denenen değerler | Gözlenen etki |
|---|---|---|---|
| `position` | PositionProperty \| Cartesian3 | Cartesian3 (sabit, 200 m) · Cartesian3 (sabit, 1500 m) · Cartesian3.fromDegrees(0, 0) (Gine Körfezi) · SampledPositionProperty (4 nokta) · CallbackPositionProperty (daire) · undefined | Cartesian3 verilince Cesium bunu ConstantPositionProperty'ye çevirir. SampledPositionProperty zamanla hareket eder ve path çizer. Callback her karede yeniden hesaplanır. undefined olunca konuma bağlı grafikler kaybolur. |
| `Kamera` | - | Entity'ye uç | Değer değiştirildi; etkisi sahnede doğrudan görülür. |

## Sonuç

Sabit Cartesian3 noktayı yerinde tuttu; SampledPositionProperty ile nokta 4 nokta arasında hareket edip iz bıraktı; Callback ile daire çizdi; undefined olunca nokta ve etiket kayboldu.

Dosyalar: `js/ornek.js` (bu özelliğin örneği), `js/ortak.js` ve `css/stil.css` (main'den gelen ortak altyapı).
