# `description`

**Branch:** `cesium/buket-unal/description` · Entity.ConstructorOptions özelliği

## Açıklama

Property | string. Entity seçildiğinde sağ üstteki bilgi kutusunda (InfoBox) gösterilen HTML metni. Zamana bağlı Property de olabilir.

Kaynak: [Entity.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions)

## Ne zaman kullanılır

Tıklanan nesne hakkında ayrıntılı bilgi (tablo, bağlantı, resim) göstermek için.

## Çalıştırma

```bash
git clone https://github.com/buket-unal/cesium-entity-ornekleri.git
cd cesium-entity-ornekleri
git checkout cesium/buket-unal/description
python3 -m http.server 8000
```

Tarayıcıda `http://localhost:8000` adresini aç. Sağdaki panelden değerleri değiştir; her değişiklik alttaki **Çıktı** listesine ve tarayıcı konsoluna yazılır. Cesium ion hesabı ya da token gerekmez (harita OpenStreetMap'ten gelir). Sayfa `file://` ile açılırsa model ve tileset yüklenmez, bu yüzden yerel sunucu gerekir.

## Denenen değerler ve sonuçlar

| Seçenek | Tür | Denenen değerler | Gözlenen etki |
|---|---|---|---|
| `description` | Property \| string | Düz metin · HTML tablo · Bağlantı ve resim · CallbackProperty (zamana bağlı) · undefined | Her seçenekten sonra kutu yeniden açılır. undefined olunca kutu boş başlık olarak kalır. |

## Sonuç

Düz metin, HTML tablo ve resim InfoBox'ta göründü; CallbackProperty ile saniye sayacı canlı güncellendi.

Dosyalar: `js/ornek.js` (bu özelliğin örneği), `js/ortak.js` ve `css/stil.css` (main'den gelen ortak altyapı).
