"use strict";
// polygon: çokgen alan; delikli olabilir, hacimli yapılabilir.
const O = Ortak;
const viewer = O.olustur({ kamera: { dLat: -0.02, h: 2000, pitch: -40 } });
O.baslik("polygon", "PolygonGraphics. Köşe noktalarıyla (PolygonHierarchy) tanımlanan alan; delik (holes) içerebilir. Uçuş yasak bölgesi, görev alanı, bina tabanı gibi kullanımlar için.");
const dis = O.konumlar([[-0.01, -0.006], [0.01, -0.006], [0.012, 0.006], [-0.008, 0.008]]);
const delik = O.konumlar([[-0.003, -0.002], [0.003, -0.002], [0.003, 0.002], [-0.003, 0.002]]);
const e = viewer.entities.add({ name: "Poligon", polygon: { hierarchy: new Cesium.PolygonHierarchy(dis), material: Cesium.Color.RED.withAlpha(0.6) } });
const c = e.polygon;
O.grup("Geometri");
O.ayar(c, "show", "Property | boolean", "", O.evetHayir(true));
O.ayar(c, "hierarchy", "Property | PolygonHierarchy | Cartesian3[]", "Dış sınır ve delikler. Cartesian3 dizisi de kabul edilir.", [
  ["*Dörtgen", new Cesium.PolygonHierarchy(dis)],
  ["Ortası delikli", new Cesium.PolygonHierarchy(dis, [new Cesium.PolygonHierarchy(delik)])],
  ["Cartesian3[] (üçgen)", O.konumlar([[-0.01, -0.006], [0.01, -0.006], [0, 0.01]])],
]);
O.ayar(c, "height", "Property | number", "Sabit yükseklik (m). Verilince zemin çizimi kapanır.", [["*undefined (zemin)", undefined], ["300", 300]]);
O.yukseklikRefAyar(c);
O.ayar(c, "extrudedHeight", "Property | number", "Hacim için ikinci yüzey.", [["*undefined", undefined], ["400", 400], ["1000", 1000]]);
O.yukseklikRefAyar(c, "extrudedHeightReference", "extrudedHeight'ın neye göre ölçüleceği.");
O.ayar(c, "perPositionHeight", "Property | boolean", "true olunca her köşenin kendi yüksekliği kullanılır (eğik poligon). Bunu görmek için aşağıdaki 'Eğik köşeler' düğmesine bas.", O.evetHayir(false));
O.eylem("Yardımcı", "", "", [["Eğik köşeler (0–800 m)", () => { c.hierarchy = new Cesium.PolygonHierarchy(O.konumlar([[-0.01, -0.006, 0], [0.01, -0.006, 200], [0.012, 0.006, 800], [-0.008, 0.008, 400]])); return "hierarchy = farklı yükseklikli köşeler"; }]]);
O.ayar(c, "closeTop", "Property | boolean", "Extruded iken üst kapak.", O.evetHayir(true));
O.ayar(c, "closeBottom", "Property | boolean", "Extruded iken alt kapak.", O.evetHayir(true));
O.ayar(c, "arcType", "Property | ArcType", "Kenarların izlediği yol: GEODESIC (en kısa), RHUMB (sabit pusula), NONE (perPositionHeight'te düz çizgi). Fark büyük poligonlarda belirgin: aşağıdaki düğmeyle kıtalar arası poligon çiz.", O.enumSec(Cesium.ArcType, "GEODESIC"));
O.eylem("Yardımcı", "", "", [["Büyük poligon (Türkiye–Kanada)", () => { c.hierarchy = new Cesium.PolygonHierarchy(Cesium.Cartesian3.fromDegreesArray([29, 41, -75, 45, -75, 60, 29, 60])); viewer.camera.flyHome(0); return "Büyük poligon çizildi"; }]]);
O.ayar(c, "granularity", "Property | number", "Kenar örnekleme aralığı.", [["*RADIANS_PER_DEGREE", Cesium.Math.RADIANS_PER_DEGREE], ["0.1 (kaba)", 0.1]]);
O.ayar(c, "stRotation", "Property | number", "Dokunun dönüşü; Image/Stripe malzemesinde görünür.", [["*0", 0], ["45°", Math.PI / 4]]);
O.ayar(c, "textureCoordinates", "Property | PolygonHierarchy", "Her köşe için doku (u,v) koordinatı; Image malzemesiyle dene. Cartesian2'ler PolygonHierarchy içinde verilir.", [["*undefined (otomatik)", undefined], ["Dokunun yarısı", new Cesium.PolygonHierarchy([new Cesium.Cartesian2(0, 0), new Cesium.Cartesian2(0.5, 0), new Cesium.Cartesian2(0.5, 0.5), new Cesium.Cartesian2(0, 0.5)])]]);
O.grup("Görünüm");
O.ayar(c, "fill", "Property | boolean", "", O.evetHayir(true));
O.ayar(c, "material", "MaterialProperty | Color", "", O.malzemeler("Color.RED (alfa 0.6)"));
O.ayar(c, "outline", "Property | boolean", "height/extrudedHeight verilmişse görünür.", O.evetHayir(false));
O.ayar(c, "outlineColor", "Property | Color", "", [["*BLACK", Cesium.Color.BLACK], ["YELLOW", Cesium.Color.YELLOW]]);
O.ayar(c, "outlineWidth", "Property | number", "Çoğu tarayıcıda 1'den kalın çizilmez.", [["*1", 1], ["4", 4]]);
O.golgeAyar(c);
O.mesafeAyar(c);
O.grup("Zemine çizim (height undefined iken)");
O.siniflandirmaAyar(c);
viewer.entities.add({ polygon: { hierarchy: O.konumlar([[0, -0.012], [0.02, -0.012], [0.02, 0], [0, 0]]), material: Cesium.Color.CYAN.withAlpha(0.8), zIndex: 1 } });
O.ayar(c, "zIndex", "Property | number", "Mavi poligonun zIndex'i 1; büyük olan üstte.", [["*0", 0], ["2", 2]]);
