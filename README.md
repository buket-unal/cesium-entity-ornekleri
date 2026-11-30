# `orientation`

**Branch:** `cesium/buket-unal/orientation` · Entity.ConstructorOptions özelliği

## Açıklama

Property | Quaternion. Entity'nin Dünya merkezli eksenlere göre yönü. undefined ise bulunduğu noktada doğu-kuzey-yukarı (ENU) kullanılır. Model, box, ellipsoid, cylinder gibi yönlü grafikleri döndürür.

Kaynak: [Entity.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions)

## Ne zaman kullanılır

Model, kutu gibi yönlü grafiklerin dönmesi gerektiğinde; özellikle uçağın gittiği yöne bakması için.

## Çalıştırma

```bash
git clone https://github.com/buket-unal/cesium-entity-ornekleri.git
cd cesium-entity-ornekleri
git checkout cesium/buket-unal/orientation
python3 -m http.server 8000
```

Tarayıcıda `http://localhost:8000` adresini aç. Sağdaki panelden değerleri değiştir; her değişiklik alttaki **Çıktı** listesine ve tarayıcı konsoluna yazılır. Cesium ion hesabı ya da token gerekmez (harita OpenStreetMap'ten gelir). Sayfa `file://` ile açılırsa model ve tileset yüklenmez, bu yüzden yerel sunucu gerekir.

## Denenen değerler ve sonuçlar

| Seçenek | Tür | Denenen değerler | Gözlenen etki |
|---|---|---|---|
| `orientation` | Property \| Quaternion | undefined (ENU) · heading 90° (doğuya göre saat yönü) · pitch 30° (burun yukarı) · roll 45° (yatış) · CallbackProperty (sürekli dönen) | Quaternion'lar Transforms.headingPitchRollQuaternion ile heading/pitch/roll açılarından üretiliyor. Kırmızı çubuk modelin x ekseni (burun) yönünü gösterir. |
| `Hareket` | - | Daire çiz + VelocityOrientationProperty · Daire çiz + orientation undefined | VelocityOrientationProperty, konumun zamana göre türevinden yönü hesaplar: model her an gittiği yöne bakar. |

## Sonuç

heading/pitch/roll değerleri modeli beklenen eksende döndürdü; VelocityOrientationProperty ile model daire boyunca hep gittiği yöne baktı, orientation undefined iken hep aynı yöne baktı.

Dosyalar: `js/ornek.js` (bu özelliğin örneği), `js/ortak.js` ve `css/stil.css` (main'den gelen ortak altyapı).
