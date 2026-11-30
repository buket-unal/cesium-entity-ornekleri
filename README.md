# `trackingReferenceFrame`

**Branch:** `cesium/buket-unal/trackingReferenceFrame` · Entity.ConstructorOptions özelliği

## Açıklama

TrackingReferenceFrame (varsayılan AUTODETECT). Kamera bu entity'yi takip ederken (trackedEntity) hangi eksen takımına göre konumlanacağını belirler. Görünür bir değişiklik yalnızca takip sırasında olur.

Kaynak: [Entity.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions)

## Ne zaman kullanılır

Kamera hareketli bir nesneyi takip ederken kameranın nesneyle birlikte dönüp dönmeyeceğini belirlemek için (uçak takibi, uydu takibi).

## Çalıştırma

```bash
git clone https://github.com/buket-unal/cesium-entity-ornekleri.git
cd cesium-entity-ornekleri
git checkout cesium/buket-unal/trackingReferenceFrame
python3 -m http.server 8000
```

Tarayıcıda `http://localhost:8000` adresini aç. Sağdaki panelden değerleri değiştir; her değişiklik alttaki **Çıktı** listesine ve tarayıcı konsoluna yazılır. Cesium ion hesabı ya da token gerekmez (harita OpenStreetMap'ten gelir). Sayfa `file://` ile açılırsa model ve tileset yüklenmez, bu yüzden yerel sunucu gerekir.

## Denenen değerler ve sonuçlar

| Seçenek | Tür | Denenen değerler | Gözlenen etki |
|---|---|---|---|
| `trackingReferenceFrame` | TrackingReferenceFrame | AUTODETECT (varsayılan) · ENU · INERTIAL · VELOCITY | ENU: kamera kuzeye sabit kalır, uçak dönerken kamera dönmez. VELOCITY: kamera uçağın hız yönüne bağlıdır, uçak döndükçe kamera da arkasında döner. INERTIAL: uzaya sabit (uydular için). Değişiklik takibi yeniden başlatınca uygulanır. |
| `Kamera` | - | Takibi bırak · Takip et | Değer değiştirildi; etkisi sahnede doğrudan görülür. |

## Sonuç

ENU'da kamera kuzeye sabit kaldı; VELOCITY'de uçak döndükçe kamera da arkasında döndü. Görünür fark yalnızca takip sırasında oldu.

Dosyalar: `js/ornek.js` (bu özelliğin örneği), `js/ortak.js` ve `css/stil.css` (main'den gelen ortak altyapı).
