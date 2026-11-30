# `viewFrom`

**Branch:** `cesium/buket-unal/viewFrom` · Entity.ConstructorOptions özelliği

## Açıklama

Property | Cartesian3. viewer.trackedEntity ile takip başladığında kameranın entity'ye göre (doğu, kuzey, yukarı metre) duracağı ilk konum. Takip başladıktan sonra kamerayı fareyle serbestçe çevirebilirsin.

Kaynak: [Entity.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions)

## Ne zaman kullanılır

Takip edilen nesneye kameranın hangi açıdan bakmaya başlayacağını belirlemek için.

## Çalıştırma

```bash
git clone https://github.com/buket-unal/cesium-entity-ornekleri.git
cd cesium-entity-ornekleri
git checkout cesium/buket-unal/viewFrom
python3 -m http.server 8000
```

Tarayıcıda `http://localhost:8000` adresini aç. Sağdaki panelden değerleri değiştir; her değişiklik alttaki **Çıktı** listesine ve tarayıcı konsoluna yazılır. Cesium ion hesabı ya da token gerekmez (harita OpenStreetMap'ten gelir). Sayfa `file://` ile açılırsa model ve tileset yüklenmez, bu yüzden yerel sunucu gerekir.

## Denenen değerler ve sonuçlar

| Seçenek | Tür | Denenen değerler | Gözlenen etki |
|---|---|---|---|
| `viewFrom` | Property \| Cartesian3 | (-300, -300, 200) güney-batı arka · (0, 0, 1500) tam tepeden · (500, 0, 0) doğu yanı · (0, 60, 15) çok yakın kuzey · undefined | Her seçimden sonra takip yeniden başlatılır ki yeni ofset uygulanabilsin. undefined iken Cesium kendi varsayılan uzaklığını hesaplar. |
| `Kamera` | - | Takibi bırak · Takip et | Değer değiştirildi; etkisi sahnede doğrudan görülür. |

## Sonuç

Her ofset, takip başladığında kamerayı farklı konuma koydu (arkadan, tepeden, yandan).

Dosyalar: `js/ornek.js` (bu özelliğin örneği), `js/ortak.js` ve `css/stil.css` (main'den gelen ortak altyapı).
