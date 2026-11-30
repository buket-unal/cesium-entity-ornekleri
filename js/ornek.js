"use strict";
// polyline: noktaları birleştiren çizgi.
const O = Ortak;
const viewer = O.olustur({ kamera: { dLat: -0.02, h: 2000, pitch: -40 } });
O.baslik("polyline", "PolylineGraphics. Noktaları sırayla birleştiren çizgi. Rota, sınır, bağlantı göstermek için.");
const noktalar = O.konumlar([[-0.015, -0.005, 300], [-0.005, 0.005, 600], [0.005, -0.005, 300], [0.015, 0.005, 600]]);
const e = viewer.entities.add({ name: "Çoklu çizgi", polyline: { positions: noktalar, width: 4, material: Cesium.Color.WHITE } });
const c = e.polyline;
// depthFailMaterial'i göstermek için çizginin önünde duran kutu
viewer.entities.add({ position: O.konum(-0.005, 0.0, 300), box: { dimensions: new Cesium.Cartesian3(500, 500, 900), material: Cesium.Color.GRAY } });
O.grup("Geometri");
O.ayar(c, "show", "Property | boolean", "", O.evetHayir(true));
O.ayar(c, "positions", "Property | Cartesian3[]", "Çizginin noktaları.", [["*Zikzak (havada)", noktalar], ["2 nokta", O.konumlar([[-0.015, 0, 500], [0.015, 0, 500]])], ["İstanbul–Ankara–İzmir", Cesium.Cartesian3.fromDegreesArray([28.98, 41.01, 32.85, 39.93, 27.14, 38.42])]]);
O.ayar(c, "width", "Property | number", "Piksel genişlik.", [["1", 1], ["*4", 4], ["12", 12]]);
O.ayar(c, "arcType", "Property | ArcType", "GEODESIC: Dünya üzerinde en kısa yol, RHUMB: sabit pusula açısı, NONE: uzaydan düz çizgi (yerin içinden geçebilir). Uzun mesafede fark görülür: 'İstanbul–Ankara–İzmir' konumlarını seçip uzaklaş.", O.enumSec(Cesium.ArcType, "GEODESIC"));
O.ayar(c, "granularity", "Property | number", "arcType NONE değilken ara noktaların açısal aralığı.", [["*RADIANS_PER_DEGREE", Cesium.Math.RADIANS_PER_DEGREE], ["0.05 (kaba)", 0.05]]);
O.ayar(c, "clampToGround", "Property | boolean", "true olunca yükseklikler yok sayılır, çizgi zemine yapışır.", O.evetHayir(false));
O.grup("Malzeme");
O.ayar(c, "material", "MaterialProperty | Color", "Polyline'a özel malzemeler dahil.", [
  ["*WHITE", Cesium.Color.WHITE],
  ["PolylineGlow", new Cesium.PolylineGlowMaterialProperty({ glowPower: 0.25, color: Cesium.Color.ORANGE })],
  ["PolylineOutline", new Cesium.PolylineOutlineMaterialProperty({ color: Cesium.Color.ORANGE, outlineColor: Cesium.Color.BLACK, outlineWidth: 2 })],
  ["PolylineArrow", new Cesium.PolylineArrowMaterialProperty(Cesium.Color.LIME)],
  ["PolylineDash", new Cesium.PolylineDashMaterialProperty({ color: Cesium.Color.CYAN, dashLength: 16 })],
  ["Stripe", new Cesium.StripeMaterialProperty({ evenColor: Cesium.Color.WHITE, oddColor: Cesium.Color.RED, repeat: 20 })],
]);
O.ayar(c, "depthFailMaterial", "MaterialProperty | Color", "Çizginin gri kutunun ARKASINDA kalan kısmı bu malzemeyle çizilir. undefined iken o kısım görünmez.", [["*undefined", undefined], ["RED", Cesium.Color.RED], ["PolylineDash (sarı)", new Cesium.PolylineDashMaterialProperty({ color: Cesium.Color.YELLOW })]]);
O.golgeAyar(c);
O.mesafeAyar(c);
O.grup("Zemine çizim (clampToGround true iken)");
O.siniflandirmaAyar(c);
viewer.entities.add({ polyline: { positions: O.konumlar([[0, -0.012], [0, 0.012]]), width: 14, clampToGround: true, material: Cesium.Color.CYAN, zIndex: 1 } });
O.ayar(c, "zIndex", "Property | number", "Zemine yapışık çizgiler kesişince büyük zIndex üstte. Mavi çizginin zIndex'i 1. Önce clampToGround'u true yap.", [["*0", 0], ["2", 2]]);
