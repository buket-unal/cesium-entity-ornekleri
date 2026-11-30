"use strict";
// path: zamanla hareket eden entity'nin geçtiği/geçeceği yolu çizer.
const O = Ortak;
const viewer = O.olustur({ zaman: 120, kamera: { dLat: -0.06, h: 5000, pitch: -45 } });
O.baslik("path", "PathGraphics. Konumu zamana bağlı (SampledPositionProperty gibi) olan entity'nin izini çizer. leadTime ileriyi, trailTime geçmişi gösterir. Uçuş rotası gösterimi için.");

const yol = new Cesium.SampledPositionProperty();
for (let s = 0; s <= 120; s += 10) {
  const a = (s / 120) * Math.PI * 2;
  yol.addSample(O.sn(s), O.konum(Math.cos(a) * 0.03, Math.sin(a) * 0.02, 600 + 200 * Math.sin(a * 3)));
}
yol.setInterpolationOptions({ interpolationDegree: 3, interpolationAlgorithm: Cesium.LagrangePolynomialApproximation });

// relativeTo için ikinci, doğuya doğru giden "lider" entity
const liderYol = new Cesium.SampledPositionProperty();
liderYol.addSample(O.sn(0), O.konum(-0.03, -0.03, 600));
liderYol.addSample(O.sn(120), O.konum(0.03, -0.03, 600));
viewer.entities.add({ id: "lider", position: liderYol, point: { pixelSize: 12, color: Cesium.Color.CYAN }, label: { text: "lider", pixelOffset: new Cesium.Cartesian2(0, -20) } });

const e = viewer.entities.add({
  name: "Rota çizen İHA",
  position: yol,
  orientation: new Cesium.VelocityOrientationProperty(yol),
  model: { uri: "veri/Cesium_Air.glb", minimumPixelSize: 48 },
  path: { width: 3, leadTime: 0, trailTime: 60, material: Cesium.Color.YELLOW },
});
viewer.clock.multiplier = 3;
const p = e.path;
const parcali = new Cesium.CompositeMaterialProperty();
parcali.intervals.addInterval(new Cesium.TimeInterval({ start: O.sn(0), stop: O.sn(60), data: new Cesium.ColorMaterialProperty(Cesium.Color.RED) }));
parcali.intervals.addInterval(new Cesium.TimeInterval({ start: O.sn(60), stop: O.sn(120), data: new Cesium.ColorMaterialProperty(Cesium.Color.LIME) }));

O.grup("PathGraphics");
O.ayar(p, "show", "Property | boolean", "", O.evetHayir(true));
O.ayar(p, "leadTime", "Property | number", "Şimdiden ileriye kaç saniyelik yol çizilsin.", [["*0", 0], ["30", 30], ["120 (tüm rota)", 120]]);
O.ayar(p, "trailTime", "Property | number", "Geride kaç saniyelik iz kalsın.", [["10", 10], ["*60", 60], ["120", 120]]);
O.ayar(p, "width", "Property | number", "Piksel genişlik.", [["1", 1], ["*3", 3], ["10", 10]]);
O.ayar(p, "resolution", "Property | number", "Yol örnekleme adımı (sn). Büyük değer köşeli rota.", [["1", 1], ["*60 (varsayılan)", 60], ["20", 20]]);
O.ayar(p, "material", "MaterialProperty | Color", "Polyline malzemeleri kullanılır.", [
  ["*YELLOW", Cesium.Color.YELLOW],
  ["PolylineGlow", new Cesium.PolylineGlowMaterialProperty({ glowPower: 0.3, color: Cesium.Color.ORANGE })],
  ["PolylineOutline", new Cesium.PolylineOutlineMaterialProperty({ color: Cesium.Color.WHITE, outlineColor: Cesium.Color.BLUE, outlineWidth: 2 })],
  ["PolylineDash", new Cesium.PolylineDashMaterialProperty({ color: Cesium.Color.CYAN })],
  ["Composite (0–60 kırmızı, 60–120 yeşil)", parcali],
]);
O.ayar(p, "materialMode", "Property | PathMode", "WHOLE: tüm yola o anki tek malzeme uygulanır. PORTIONS: zamana bağlı malzemede her parça kendi zamanının rengini alır. Önce material'da Composite seç, leadTime/trailTime'ı 120 yap.",
  Cesium.PathMode ? O.enumSec(Cesium.PathMode, "WHOLE") : []);
O.ayar(p, "relativeTo", "Property | string", "Yolun hangi çerçevede çizileceği. 'lider' verilince yol, doğuya giden mavi noktaya göre çizilir (ona göre bağıl hareket).", [["*undefined (FIXED)", undefined], ["'FIXED'", "FIXED"], ["'INERTIAL'", "INERTIAL"], ["'lider' (entity id)", "lider"]]);
O.mesafeAyar(p);
