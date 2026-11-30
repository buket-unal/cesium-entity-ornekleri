"use strict";
// trackingReferenceFrame: entity kamera tarafından takip edilirken kullanılacak referans çerçevesi.
const O = Ortak;
const viewer = O.olustur({ zaman: 120 });
O.baslik("trackingReferenceFrame", "TrackingReferenceFrame (varsayılan AUTODETECT). Kamera bu entity'yi takip ederken (trackedEntity) hangi eksen takımına göre konumlanacağını belirler. Görünür bir değişiklik yalnızca takip sırasında olur.");

// Hızlı dönen bir hedef: merkez etrafında 120 sn'de bir tur, yön sürekli değişiyor
const yol = new Cesium.SampledPositionProperty();
for (let s = 0; s <= 120; s += 5) {
  const a = (s / 120) * Math.PI * 2;
  yol.addSample(O.sn(s), O.konum(Math.cos(a) * 0.03, Math.sin(a) * 0.02, 800));
}
yol.setInterpolationOptions({ interpolationDegree: 3, interpolationAlgorithm: Cesium.LagrangePolynomialApproximation });

const hedef = viewer.entities.add({
  name: "Dairesel uçan İHA",
  position: yol,
  orientation: new Cesium.VelocityOrientationProperty(yol),
  model: { uri: "veri/Cesium_Air.glb", minimumPixelSize: 64 },
  path: { width: 2, leadTime: 0, trailTime: 30, material: Cesium.Color.YELLOW },
  trackingReferenceFrame: Cesium.TrackingReferenceFrame.AUTODETECT,
});
viewer.clock.multiplier = 4;
viewer.trackedEntity = hedef;
O.izle("trackingReferenceFrame", () => Object.keys(Cesium.TrackingReferenceFrame).find((k) => Cesium.TrackingReferenceFrame[k] === hedef.trackingReferenceFrame));

O.grup("trackingReferenceFrame");
O.ayar(hedef, "trackingReferenceFrame", "TrackingReferenceFrame", "ENU: kamera kuzeye sabit kalır, uçak dönerken kamera dönmez. VELOCITY: kamera uçağın hız yönüne bağlıdır, uçak döndükçe kamera da arkasında döner. INERTIAL: uzaya sabit (uydular için). Değişiklik takibi yeniden başlatınca uygulanır.",
  Cesium.TrackingReferenceFrame ? O.enumSec(Cesium.TrackingReferenceFrame, "AUTODETECT") : [],
  () => { viewer.trackedEntity = undefined; viewer.trackedEntity = hedef; });
O.eylem("Kamera", "", "", [
  ["Takibi bırak", () => { viewer.trackedEntity = undefined; }],
  ["Takip et", () => { viewer.trackedEntity = hedef; }],
]);
