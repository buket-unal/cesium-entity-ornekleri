# `parent`

**Branch:** `cesium/buket-unal/parent` · Entity.ConstructorOptions özelliği

## Açıklama

Entity. Bir entity'yi diğerinin çocuğu yapar. Görünürlük (show) ebeveynden çocuklara geçer; konum ve diğer özellikler kalıtılmaz. Gruplama ve toplu gizleme için kullanılır.

Kaynak: [Entity.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions)

## Ne zaman kullanılır

Entity'leri gruplayıp topluca gizlemek/göstermek için (takımlar, katmanlar).

## Çalıştırma

```bash
git clone https://github.com/buket-unal/cesium-entity-ornekleri.git
cd cesium-entity-ornekleri
git checkout cesium/buket-unal/parent
python3 -m http.server 8000
```

Tarayıcıda `http://localhost:8000` adresini aç. Sağdaki panelden değerleri değiştir; her değişiklik alttaki **Çıktı** listesine ve tarayıcı konsoluna yazılır. Cesium ion hesabı ya da token gerekmez (harita OpenStreetMap'ten gelir). Sayfa `file://` ile açılırsa model ve tileset yüklenmez, bu yüzden yerel sunucu gerekir.

## Denenen değerler ve sonuçlar

| Seçenek | Tür | Denenen değerler | Gözlenen etki |
|---|---|---|---|
| `parent` | Entity | Kırmızı takım · Mavi takım · undefined (bağımsız) | İHA-2'nin ebeveynini değiştir. Rengi bağlı olduğu takıma göre güncellenir. |
| `show` | boolean | true (varsayılan) · false | Kırmızı takımı gizle: ona bağlı bütün İHA'lar da gizlenir. |
| `show` | boolean | true (varsayılan) · false | Mavi takımı gizle. |
| `Döngü kontrolü` | - | Kırmızı takımın ebeveyni İHA-1 olsun | Bir entity kendi torununun çocuğu yapılamaz; Cesium hata fırlatır. |

## Sonuç

Ebeveyn gizlenince bağlı çocuklar da gizlendi; ebeveyni değiştirilen İHA yeni takımın görünürlüğüne uydu; döngü oluşturma denemesi hata verdi.

Dosyalar: `js/ornek.js` (bu özelliğin örneği), `js/ortak.js` ve `css/stil.css` (main'den gelen ortak altyapı).
