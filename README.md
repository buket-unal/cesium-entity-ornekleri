# `show`

**Branch:** `cesium/buket-unal/show` · Entity.ConstructorOptions özelliği

## Açıklama

boolean (varsayılan true). false olunca entity ve ona bağlı tüm çocuk entity'ler gizlenir. Entity koleksiyonda kalmaya devam eder.

Kaynak: [Entity.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions)

## Ne zaman kullanılır

Bir entity'yi ya da bir grubu silmeden geçici olarak gizlemek için.

## Çalıştırma

```bash
git clone https://github.com/buket-unal/cesium-entity-ornekleri.git
cd cesium-entity-ornekleri
git checkout cesium/buket-unal/show
python3 -m http.server 8000
```

Tarayıcıda `http://localhost:8000` adresini aç. Sağdaki panelden değerleri değiştir; her değişiklik alttaki **Çıktı** listesine ve tarayıcı konsoluna yazılır. Cesium ion hesabı ya da token gerekmez (harita OpenStreetMap'ten gelir). Sayfa `file://` ile açılırsa model ve tileset yüklenmez, bu yüzden yerel sunucu gerekir.

## Denenen değerler ve sonuçlar

| Seçenek | Tür | Denenen değerler | Gözlenen etki |
|---|---|---|---|
| `show` | boolean | true (varsayılan) · false | Ebeveyni gizlemek tüm çocukları da gizler; çocukların kendi show değeri true kalır ama isShowing false olur. |
| `show` | boolean | true (varsayılan) · false | Yalnızca İHA-2'yi gizle/göster. |
| `Kontrol` | - | Koleksiyonu say | Gizli entity hâlâ koleksiyonda mı? |

## Sonuç

Ebeveyn gizlenince tüm çocuklar gizlendi; çocukların kendi show değeri true kaldı ama isShowing false oldu. Gizli entity koleksiyondan silinmedi.

Dosyalar: `js/ornek.js` (bu özelliğin örneği), `js/ortak.js` ve `css/stil.css` (main'den gelen ortak altyapı).
