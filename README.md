# `properties`

**Branch:** `cesium/buket-unal/properties` · Entity.ConstructorOptions özelliği

## Açıklama

PropertyBag | Object. Entity'ye istediğin anahtar-değer verisini ekler. Görsel etkisi yoktur; uygulama mantığında (filtreleme, renklendirme, bilgi gösterme) kullanılır. Değerler zamana bağlı Property olabilir.

Kaynak: [Entity.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions)

## Ne zaman kullanılır

Görsel olmayan uygulama verisini (takım, hız, pil) entity ile birlikte taşımak, filtrelemek, renklendirmek için.

## Çalıştırma

```bash
git clone https://github.com/buket-unal/cesium-entity-ornekleri.git
cd cesium-entity-ornekleri
git checkout cesium/buket-unal/properties
python3 -m http.server 8000
```

Tarayıcıda `http://localhost:8000` adresini aç. Sağdaki panelden değerleri değiştir; her değişiklik alttaki **Çıktı** listesine ve tarayıcı konsoluna yazılır. Cesium ion hesabı ya da token gerekmez (harita OpenStreetMap'ten gelir). Sayfa `file://` ile açılırsa model ve tileset yüklenmez, bu yüzden yerel sunucu gerekir.

## Denenen değerler ve sonuçlar

| Seçenek | Tür | Denenen değerler | Gözlenen etki |
|---|---|---|---|
| `Görsel etkisi olmayan veriyi kullan` | - | Takıma göre renklendir · hiz > 20 olanları filtrele · İHA-1 pil (zamana bağlı) · İHA-2'ye 'irtifa' ekle (addProperty) · İHA-2'den 'irtifa' sil (removeProperty) · Tıklananın properties'ini yaz | Aşağıdaki işlemler properties içindeki değerleri okuyup sahneye ya da çıktıya yansıtır. |

## Sonuç

Görsel etki yok; veri panelde ve çıktıda okundu, takıma göre renklendirme ve hıza göre filtreleme yapıldı, zamana bağlı pil değeri saatle azaldı.

Dosyalar: `js/ornek.js` (bu özelliğin örneği), `js/ortak.js` ve `css/stil.css` (main'den gelen ortak altyapı).
