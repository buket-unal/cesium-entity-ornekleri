# CesiumJS Entity ConstructorOptions incelemesi

[Entity.ConstructorOptions](https://cesium.com/learn/cesiumjs/ref-doc/Entity.html#.ConstructorOptions) içindeki 28 özelliğin her biri ayrı bir branch'te, çalışan bir CesiumJS örneğiyle incelendi. Grafik türlerinde (billboard, box, polyline...) o türün kendi ConstructorOptions'larındaki seçeneklerin tamamı denendi. Görsel etkisi olmayan özellikler (id, availability, parent, properties...) panel ve konsol çıktısıyla gösterildi.

CesiumJS sürümü: 1.147.0 (jsDelivr CDN). Cesium ion token'ı gerekmez.

## Branch'ler

Hepsi bu `main` branch'inden açıldı ve `cesium/buket-unal/<ozellik-adi>` biçiminde adlandırıldı. Her branch'in README'sinde açıklama, çalıştırma adımları, denenen değerler ve sonuç var.

| Özellik | Kısaca |
|---|---|
| [`id`](../../tree/cesium/buket-unal/id) | Entity'nin koleksiyon içindeki benzersiz kimliği (string). |
| [`name`](../../tree/cesium/buket-unal/name) | Kullanıcıya gösterilen okunabilir ad (string). |
| [`availability`](../../tree/cesium/buket-unal/availability) | TimeIntervalCollection. |
| [`show`](../../tree/cesium/buket-unal/show) | boolean (varsayılan true). |
| [`trackingReferenceFrame`](../../tree/cesium/buket-unal/trackingReferenceFrame) | TrackingReferenceFrame (varsayılan AUTODETECT). |
| [`description`](../../tree/cesium/buket-unal/description) | Property \| string. |
| [`position`](../../tree/cesium/buket-unal/position) | PositionProperty \| Cartesian3 \| CallbackPositionProperty. |
| [`orientation`](../../tree/cesium/buket-unal/orientation) | Property \| Quaternion. |
| [`viewFrom`](../../tree/cesium/buket-unal/viewFrom) | Property \| Cartesian3. |
| [`parent`](../../tree/cesium/buket-unal/parent) | Entity. |
| [`billboard`](../../tree/cesium/buket-unal/billboard) | BillboardGraphics. |
| [`box`](../../tree/cesium/buket-unal/box) | BoxGraphics. |
| [`corridor`](../../tree/cesium/buket-unal/corridor) | CorridorGraphics. |
| [`cylinder`](../../tree/cesium/buket-unal/cylinder) | CylinderGraphics. |
| [`ellipse`](../../tree/cesium/buket-unal/ellipse) | EllipseGraphics. |
| [`ellipsoid`](../../tree/cesium/buket-unal/ellipsoid) | EllipsoidGraphics. |
| [`label`](../../tree/cesium/buket-unal/label) | LabelGraphics. |
| [`model`](../../tree/cesium/buket-unal/model) | ModelGraphics. |
| [`tileset`](../../tree/cesium/buket-unal/tileset) | Cesium3DTilesetGraphics. |
| [`path`](../../tree/cesium/buket-unal/path) | PathGraphics. |
| [`plane`](../../tree/cesium/buket-unal/plane) | PlaneGraphics. |
| [`point`](../../tree/cesium/buket-unal/point) | PointGraphics. |
| [`polygon`](../../tree/cesium/buket-unal/polygon) | PolygonGraphics. |
| [`polyline`](../../tree/cesium/buket-unal/polyline) | PolylineGraphics. |
| [`properties`](../../tree/cesium/buket-unal/properties) | PropertyBag \| Object. |
| [`polylineVolume`](../../tree/cesium/buket-unal/polylineVolume) | PolylineVolumeGraphics. |
| [`rectangle`](../../tree/cesium/buket-unal/rectangle) | RectangleGraphics. |
| [`wall`](../../tree/cesium/buket-unal/wall) | WallGraphics. |

## Çalıştırma

```bash
git checkout cesium/buket-unal/polyline   # istediğin özellik
python3 -m http.server 8000
```

Ardından `http://localhost:8000`. `main` branch'i yalnızca ortak başlangıç sahnesini gösterir.

## Yapı

```
index.html       sayfa iskeleti (Cesium CDN'den yüklenir)
css/stil.css     panel görünümü
js/ortak.js      tüm örneklerin kullandığı yardımcılar (viewer, panel, hazır değer listeleri)
js/ornek.js      her branch'te o özelliğin örneği
veri/            örnek model (Cesium_Air.glb), 3D Tiles verisi, resim
```

Örnek veriler CesiumGS/cesium deposundan alınmıştır (Apache 2.0).
