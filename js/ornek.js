"use strict";
// cylinder: silindir ya da koni.
const O = Ortak;
const viewer = O.olustur({ kamera: { dLat: -0.012, h: 1000, pitch: -30 } });
O.baslik("cylinder", "CylinderGraphics. Entity konumunu merkez alan silindir; üst ve alt yarıçap farklı verilerek koni/kesik koni elde edilir. Sensör konisi, kule gibi şekiller için.");
const e = viewer.entities.add({
  name: "Silindir",
  position: O.konum(0, 0, 250),
  cylinder: { length: 500, topRadius: 150, bottomRadius: 150, material: Cesium.Color.WHITE, outlineColor: Cesium.Color.BLACK },
});
const c = e.cylinder;
O.grup("Geometri");
O.ayar(c, "show", "Property | boolean", "", O.evetHayir(true));
O.ayar(c, "length", "Property | number", "Yükseklik (m). Merkez entity konumundadır.", [["200", 200], ["*500", 500], ["1000", 1000]]);
O.ayar(c, "topRadius", "Property | number", "0 verilirse koni olur.", [["0 (koni)", 0], ["50", 50], ["*150", 150], ["300", 300]]);
O.ayar(c, "bottomRadius", "Property | number", "", [["0 (ters koni)", 0], ["*150", 150], ["300", 300]]);
O.ayar(c, "slices", "Property | number", "Çevredeki kenar sayısı. 3 → üçgen prizma, 6 → altıgen.", [["3", 3], ["6", 6], ["*128 (varsayılan)", 128]]);
O.ayar(c, "numberOfVerticalLines", "Property | number", "Outline açıkken çizilen dikey çizgi sayısı. Önce outline'ı aç.", [["0", 0], ["4", 4], ["*16 (varsayılan)", 16], ["64", 64]]);
O.yukseklikRefAyar(c);
O.grup("Görünüm");
O.ayar(c, "fill", "Property | boolean", "", O.evetHayir(true));
O.ayar(c, "material", "MaterialProperty | Color", "", O.malzemeler());
O.ayar(c, "outline", "Property | boolean", "", O.evetHayir(false));
O.ayar(c, "outlineColor", "Property | Color", "", [["*BLACK", Cesium.Color.BLACK], ["YELLOW", Cesium.Color.YELLOW]]);
O.ayar(c, "outlineWidth", "Property | number", "Çoğu tarayıcıda 1'den kalın çizilmez.", [["*1", 1], ["4", 4]]);
O.golgeAyar(c);
O.mesafeAyar(c);
