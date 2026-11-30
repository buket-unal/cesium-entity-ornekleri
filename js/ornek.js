"use strict";
// box: entity konumunda, merkezi konum olan bir kutu.
const O = Ortak;
const viewer = O.olustur({ kamera: { dLat: -0.012, h: 1200, pitch: -35 } });
O.baslik("box", "BoxGraphics. Entity konumunu merkez alan, orientation ile dönebilen dikdörtgen prizma.");
const e = viewer.entities.add({
  name: "Kutu",
  position: O.konum(0, 0, 300),
  box: { dimensions: new Cesium.Cartesian3(400, 300, 200), material: Cesium.Color.WHITE, outlineColor: Cesium.Color.BLACK },
});
const b = e.box;
O.grup("BoxGraphics");
O.ayar(b, "show", "Property | boolean", "", O.evetHayir(true));
O.ayar(b, "dimensions", "Property | Cartesian3", "Uzunluk, genişlik, yükseklik (metre).", [["*(400, 300, 200)", new Cesium.Cartesian3(400, 300, 200)], ["(100, 100, 100)", new Cesium.Cartesian3(100, 100, 100)], ["(800, 50, 500) duvar gibi", new Cesium.Cartesian3(800, 50, 500)]]);
O.yukseklikRefAyar(b, "heightReference", "Kutu 300 m yükseklikte. CLAMP_TO_GROUND kutunun merkezini yere oturtur (yarısı yerin altında kalır); RELATIVE_TO_GROUND yükseklikleri zeminden ölçer.");
O.ayar(b, "fill", "Property | boolean", "Yüzeyler dolu mu.", O.evetHayir(true));
O.ayar(b, "material", "MaterialProperty | Color", "Yüzeylerin malzemesi.", O.malzemeler());
O.ayar(b, "outline", "Property | boolean", "Kenar çizgileri. fill=false ile birlikte tel kafes görünüm verir.", O.evetHayir(false));
O.ayar(b, "outlineColor", "Property | Color", "outline açıkken çizgi rengi.", [["*BLACK (varsayılan)", Cesium.Color.BLACK], ["YELLOW", Cesium.Color.YELLOW], ["RED", Cesium.Color.RED]]);
O.ayar(b, "outlineWidth", "Property | number", "Çoğu tarayıcı/WebGL 1'den kalın çizgiyi desteklemez; fark görmüyorsan bu beklenen davranıştır.", [["*1", 1], ["5", 5]]);
O.golgeAyar(b);
O.mesafeAyar(b);
