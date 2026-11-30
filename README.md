# `id`

**Branch:** `cesium/buket-unal/id` · Entity.ConstructorOptions özelliği

## Açıklama

Entity'nin koleksiyon içindeki benzersiz kimliği (string). Verilmezse otomatik GUID atanır; aynı id ile ikinci bir entity eklenemez.

Kaynak: [Entity.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions)

## Ne zaman kullanılır

Entity'yi daha sonra bulmak, güncellemek ya da silmek gerektiğinde (ör. hakem sunucusundan gelen İHA numarasını id yapmak).

## Çalıştırma

```bash
git clone https://github.com/buket-unal/cesium-entity-ornekleri.git
cd cesium-entity-ornekleri
git checkout cesium/buket-unal/id
python3 -m http.server 8000
```

Tarayıcıda `http://localhost:8000` adresini aç. Sağdaki panelden değerleri değiştir; her değişiklik alttaki **Çıktı** listesine ve tarayıcı konsoluna yazılır. Cesium ion hesabı ya da token gerekmez (harita OpenStreetMap'ten gelir). Sayfa `file://` ile açılırsa model ve tileset yüklenmez, bu yüzden yerel sunucu gerekir.

## Denenen değerler ve sonuçlar

| Seçenek | Tür | Denenen değerler | Gözlenen etki |
|---|---|---|---|
| `id` | string | id vermeden ekle · Aynı id ('iha-1') ile tekrar ekle · getById('iha-1') · 'iha-1' sil (removeById) · 'iha-1' yeniden ekle · id değiştirmeyi dene | Farklı id durumlarını dene. Sonuç çıktı listesine yazılır; noktalara tıklayınca seçilen entity'nin id'si de yazılır. |

## Sonuç

id verilmeyince GUID üretildi; aynı id ile ikinci ekleme `An entity with id iha-1 already exists` hatası verdi; id sonradan değiştirilemedi (salt okunur).

Dosyalar: `js/ornek.js` (bu özelliğin örneği), `js/ortak.js` ve `css/stil.css` (main'den gelen ortak altyapı).
