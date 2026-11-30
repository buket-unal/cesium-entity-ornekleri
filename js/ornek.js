"use strict";
// ellipsoid: küre/elipsoit ve onun dilimleri.
const O = Ortak;
const viewer = O.olustur({ kamera: { dLat: -0.014, h: 1200, pitch: -30 } });
O.baslik("ellipsoid", "EllipsoidGraphics. Konum merkezli küre/elipsoit. innerRadii ile içi oyulabilir; clock/cone açılarıyla dilim, kubbe ya da sensör hacmi elde edilir.");
const e = viewer.entities.add({
  name: "Elipsoit",
  position: O.konum(0, 0, 400),
  ellipsoid: { radii: new Cesium.Cartesian3(300, 300, 300), material: Cesium.Color.RED.withAlpha(0.6), outlineColor: Cesium.Color.BLACK },
});
const c = e.ellipsoid;
const d = Cesium.Math.toRadians;
O.grup("Geometri");
O.ayar(c, "show", "Property | boolean", "", O.evetHayir(true));
O.ayar(c, "radii", "Property | Cartesian3", "x, y, z yarıçapları (m).", [["*(300,300,300) küre", new Cesium.Cartesian3(300, 300, 300)], ["(500,200,200) uzun", new Cesium.Cartesian3(500, 200, 200)], ["(300,300,100) basık", new Cesium.Cartesian3(300, 300, 100)]]);
O.ayar(c, "innerRadii", "Property | Cartesian3", "İç yarıçap: içi boş kabuk. Dilim açılarıyla birlikte kullanınca kalınlık görünür.", [["*undefined", undefined], ["(200,200,200)", new Cesium.Cartesian3(200, 200, 200)]]);
O.ayar(c, "minimumClock", "Property | number", "Yatay düzlemde başlangıç açısı (radyan).", [["*0", 0], ["90°", d(90)]]);
O.ayar(c, "maximumClock", "Property | number", "Yatay düzlemde bitiş açısı. 270° → çeyreği kesilmiş küre.", [["*360°", d(360)], ["270°", d(270)], ["180°", d(180)]]);
O.ayar(c, "minimumCone", "Property | number", "Tepe noktasından (z ekseni) itibaren başlangıç açısı.", [["*0", 0], ["30°", d(30)]]);
O.ayar(c, "maximumCone", "Property | number", "90° → yarım küre (kubbe).", [["*180°", d(180)], ["90° (kubbe)", d(90)], ["45°", d(45)]]);
O.ayar(c, "stackPartitions", "Property | number", "Enlem yönünde bölüm sayısı. Düşük değer köşeli görünür.", [["4", 4], ["*64", 64]]);
O.ayar(c, "slicePartitions", "Property | number", "Boylam yönünde bölüm sayısı.", [["4", 4], ["*64", 64]]);
O.ayar(c, "subdivisions", "Property | number", "Outline çizgileri için her halkadaki nokta sayısı. Outline açıkken bak.", [["4", 4], ["*128", 128]]);
O.yukseklikRefAyar(c);
O.grup("Görünüm");
O.ayar(c, "fill", "Property | boolean", "", O.evetHayir(true));
O.ayar(c, "material", "MaterialProperty | Color", "", O.malzemeler("Color.RED (alfa 0.6)"));
O.ayar(c, "outline", "Property | boolean", "", O.evetHayir(false));
O.ayar(c, "outlineColor", "Property | Color", "", [["*BLACK", Cesium.Color.BLACK], ["YELLOW", Cesium.Color.YELLOW]]);
O.ayar(c, "outlineWidth", "Property | number", "Çoğu tarayıcıda 1'den kalın çizilmez.", [["*1", 1], ["4", 4]]);
O.golgeAyar(c);
O.mesafeAyar(c);
