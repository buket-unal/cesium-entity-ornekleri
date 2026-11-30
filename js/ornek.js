"use strict";
// plane: konumda, normal vektörüyle tanımlanan sonlu düzlem.
const O = Ortak;
const viewer = O.olustur({ kamera: { dLat: -0.012, h: 900, pitch: -25 } });
O.baslik("plane", "PlaneGraphics. Entity konumunda, Plane (normal + uzaklık) ile yönü belirlenen dikdörtgen düzlem. Hedef levhası, kesit düzlemi gibi görseller için.");
const e = viewer.entities.add({
  name: "Düzlem",
  position: O.konum(0, 0, 300),
  plane: { plane: new Cesium.Plane(Cesium.Cartesian3.UNIT_Z, 0), dimensions: new Cesium.Cartesian2(400, 300), material: Cesium.Color.WHITE, outlineColor: Cesium.Color.BLACK },
});
const c = e.plane;
O.grup("PlaneGraphics");
O.ayar(c, "show", "Property | boolean", "", O.evetHayir(true));
O.ayar(c, "plane", "Property | Plane", "Normal yerel (doğu-kuzey-yukarı) eksenlerdedir. distance düzlemi normal boyunca kaydırır.", [
  ["*UNIT_Z, 0 (yatay)", new Cesium.Plane(Cesium.Cartesian3.UNIT_Z, 0)],
  ["UNIT_X, 0 (dik, doğuya bakan)", new Cesium.Plane(Cesium.Cartesian3.UNIT_X, 0)],
  ["UNIT_Y, 0 (dik, kuzeye bakan)", new Cesium.Plane(Cesium.Cartesian3.UNIT_Y, 0)],
  ["UNIT_Z, -200 (200 m yukarı)", new Cesium.Plane(Cesium.Cartesian3.UNIT_Z, -200)],
]);
O.ayar(c, "dimensions", "Property | Cartesian2", "Genişlik ve yükseklik (m).", [["*(400, 300)", new Cesium.Cartesian2(400, 300)], ["(100, 100)", new Cesium.Cartesian2(100, 100)], ["(800, 100)", new Cesium.Cartesian2(800, 100)]]);
O.ayar(c, "fill", "Property | boolean", "", O.evetHayir(true));
O.ayar(c, "material", "MaterialProperty | Color", "", O.malzemeler());
O.ayar(c, "outline", "Property | boolean", "", O.evetHayir(false));
O.ayar(c, "outlineColor", "Property | Color", "", [["*BLACK", Cesium.Color.BLACK], ["YELLOW", Cesium.Color.YELLOW]]);
O.ayar(c, "outlineWidth", "Property | number", "Çoğu tarayıcıda 1'den kalın çizilmez.", [["*1", 1], ["4", 4]]);
O.golgeAyar(c);
O.mesafeAyar(c);
