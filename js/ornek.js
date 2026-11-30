"use strict";
// label: konuma iliştirilmiş metin.
const O = Ortak;
const viewer = O.olustur({ kamera: { dLat: -0.01, h: 1200, pitch: -40 } });
O.baslik("label", "LabelGraphics. Entity konumunda ekrana dönük metin. İsim, durum, telemetri gibi bilgileri sahne üstünde göstermek için.");
const e = viewer.entities.add({
  name: "Etiket",
  position: O.konum(0, 0, 100),
  point: { pixelSize: 6, color: Cesium.Color.RED },
  label: { text: "KOUSTECH İHA-1" },
});
const l = e.label;
O.grup("Metin");
O.ayar(l, "show", "Property | boolean", "", O.evetHayir(true));
O.ayar(l, "text", "Property | string", "\\n ile çok satır yazılabilir.", [["*'KOUSTECH İHA-1'", "KOUSTECH İHA-1"], ["Çok satırlı", "İHA-1\nİrtifa: 120 m\nHız: 22 m/s"], ["CallbackProperty (saat)", new Cesium.CallbackProperty(() => new Date().toLocaleTimeString("tr-TR"), false)]]);
O.ayar(l, "font", "Property | string", "CSS font yazımı.", [["*30px sans-serif (varsayılan)", "30px sans-serif"], ["bold 18px monospace", "bold 18px monospace"], ["italic 44px serif", "italic 44px serif"]]);
O.ayar(l, "style", "Property | LabelStyle", "Dolgu, dış çizgi ya da ikisi.", O.enumSec(Cesium.LabelStyle, "FILL"));
O.ayar(l, "fillColor", "Property | Color", "", O.renkler());
O.ayar(l, "outlineColor", "Property | Color", "style FILL_AND_OUTLINE / OUTLINE iken görünür.", [["*BLACK", Cesium.Color.BLACK], ["RED", Cesium.Color.RED]]);
O.ayar(l, "outlineWidth", "Property | number", "", [["*1", 1], ["4", 4]]);
O.ayar(l, "scale", "Property | number", "", [["0.5", 0.5], ["*1", 1], ["2", 2]]);
O.grup("Arka plan");
O.ayar(l, "showBackground", "Property | boolean", "", O.evetHayir(false));
O.ayar(l, "backgroundColor", "Property | Color", "showBackground true iken.", [["*(0.165, 0.165, 0.165, 0.8) varsayılan", new Cesium.Color(0.165, 0.165, 0.165, 0.8)], ["BLUE", Cesium.Color.BLUE]]);
O.ayar(l, "backgroundPadding", "Property | Cartesian2", "Piksel iç boşluk.", [["*(7, 5)", new Cesium.Cartesian2(7, 5)], ["(20, 15)", new Cesium.Cartesian2(20, 15)]]);
O.grup("Hizalama ve ofset");
O.ayar(l, "horizontalOrigin", "Property | HorizontalOrigin", "Kırmızı nokta konumdur.", O.enumSec(Cesium.HorizontalOrigin, "CENTER"));
O.ayar(l, "verticalOrigin", "Property | VerticalOrigin", "", O.enumSec(Cesium.VerticalOrigin, "CENTER"));
O.ayar(l, "pixelOffset", "Property | Cartesian2", "", [["*(0,0)", Cesium.Cartesian2.ZERO], ["(0, -40)", new Cesium.Cartesian2(0, -40)], ["(80, 0)", new Cesium.Cartesian2(80, 0)]]);
O.ayar(l, "eyeOffset", "Property | Cartesian3", "", [["*(0,0,0)", Cesium.Cartesian3.ZERO], ["(0,0,-500)", new Cesium.Cartesian3(0, 0, -500)]]);
O.yukseklikRefAyar(l);
O.grup("Mesafeye göre");
O.ayar(l, "scaleByDistance", "Property | NearFarScalar", "Yakınlaşıp uzaklaşarak dene.", [["*undefined", undefined], ["1 km→1.5, 10 km→0.3", new Cesium.NearFarScalar(1000, 1.5, 10000, 0.3)]]);
O.ayar(l, "translucencyByDistance", "Property | NearFarScalar", "", [["*undefined", undefined], ["1 km→1, 8 km→0", new Cesium.NearFarScalar(1000, 1, 8000, 0)]]);
O.ayar(l, "pixelOffsetScaleByDistance", "Property | NearFarScalar", "Önce pixelOffset'e değer ver.", [["*undefined", undefined], ["1 km→1, 8 km→0", new Cesium.NearFarScalar(1000, 1, 8000, 0)]]);
O.mesafeAyar(l);
O.ayar(l, "disableDepthTestDistance", "Property | number", "Etiketin yerin altında da görünmesi için. Önce aşağıdaki düğmeyle yerin altına al.", [["*undefined", undefined], ["POSITIVE_INFINITY", Number.POSITIVE_INFINITY]]);
O.eylem("Yardımcı", "", "", [["Konumu yerin 300 m altına al", () => { e.position = O.konum(0, 0, -300); }], ["Konumu geri al", () => { e.position = O.konum(0, 0, 100); }]]);
