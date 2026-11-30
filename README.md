# `availability`

**Branch:** `cesium/buket-unal/availability` · Entity.ConstructorOptions özelliği

## Açıklama

TimeIntervalCollection. Entity yalnızca bu aralıklardaki zamanlarda geçerlidir ve çizilir. undefined ise her zaman vardır. Alttaki zaman çubuğunu izle (60 sn döngü).

Kaynak: [Entity.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions)

## Ne zaman kullanılır

Nesnenin yalnızca belli zaman aralıklarında var olması gerektiğinde (görev penceresi, uçuş süresi, geçmiş kaydın oynatılması).

## Çalıştırma

```bash
git clone https://github.com/buket-unal/cesium-entity-ornekleri.git
cd cesium-entity-ornekleri
git checkout cesium/buket-unal/availability
python3 -m http.server 8000
```

Tarayıcıda `http://localhost:8000` adresini aç. Sağdaki panelden değerleri değiştir; her değişiklik alttaki **Çıktı** listesine ve tarayıcı konsoluna yazılır. Cesium ion hesabı ya da token gerekmez (harita OpenStreetMap'ten gelir). Sayfa `file://` ile açılırsa model ve tileset yüklenmez, bu yüzden yerel sunucu gerekir.

## Denenen değerler ve sonuçlar

| Seçenek | Tür | Denenen değerler | Gözlenen etki |
|---|---|---|---|
| `availability` | TimeIntervalCollection | undefined (her zaman) · 10–40 sn · 0–15 sn ve 30–45 sn · 50–55 sn (kısa pencere) | Aralıklar saniye cinsinden saat başlangıcına göredir. Aralık dışında nokta kaybolur ve isAvailable false olur. |
| `Saat` | - | 0. sn · 20. sn · 35. sn · 52. sn · Durdur / Başlat | Saati belirli bir ana taşıyıp etkisini anında gör. |

## Sonuç

Aralık dışında nokta kayboldu ve isAvailable false oldu; birden çok aralıkla nokta iki kez görünüp kayboldu.

Dosyalar: `js/ornek.js` (bu özelliğin örneği), `js/ortak.js` ve `css/stil.css` (main'den gelen ortak altyapı).
