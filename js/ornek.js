"use strict";
// orientation: entity'nin ECEF'e göre yönelimi (Quaternion).
const O = Ortak;
const viewer = O.olustur({ zaman: 60, kamera: { dLat: -0.012, h: 900, pitch: -30 } });
O.baslik("orientation", "Property | Quaternion. Entity'nin Dünya merkezli eksenlere göre yönü. undefined ise bulunduğu noktada doğu-kuzey-yukarı (ENU) kullanılır. Model, box, ellipsoid, cylinder gibi yönlü grafikleri döndürür.");

const merkez = O.konum(0, 0, 300);
const hpr = (h, p, r) => Cesium.Transforms.headingPitchRollQuaternion(merkez,
  new Cesium.HeadingPitchRoll(Cesium.Math.toRadians(h), Cesium.Math.toRadians(p), Cesium.Math.toRadians(r)));

const ucak = viewer.entities.add({
  name: "Yönlenen İHA",
  position: merkez,
  model: { uri: "veri/Cesium_Air.glb", minimumPixelSize: 96 },
  box: { dimensions: new Cesium.Cartesian3(30, 4, 4), material: Cesium.Color.RED.withAlpha(0.6) },
});

// Hız yönüne dönen hareket için ayrı bir yol
const yol = new Cesium.SampledPositionProperty();
for (let s = 0; s <= 60; s += 5) {
  const a = (s / 60) * Math.PI * 2;
  yol.addSample(O.sn(s), O.konum(Math.cos(a) * 0.004, Math.sin(a) * 0.003, 300 + Math.sin(a * 2) * 60));
}
yol.setInterpolationOptions({ interpolationDegree: 3, interpolationAlgorithm: Cesium.LagrangePolynomialApproximation });

O.izle("orientation", () => {
  const q = ucak.orientation?.getValue(viewer.clock.currentTime);
  return q ? `x ${q.x.toFixed(2)} y ${q.y.toFixed(2)} z ${q.z.toFixed(2)} w ${q.w.toFixed(2)}` : "undefined (ENU)";
});

O.grup("orientation");
O.ayar(ucak, "orientation", "Property | Quaternion", "Quaternion'lar Transforms.headingPitchRollQuaternion ile heading/pitch/roll açılarından üretiliyor. Kırmızı çubuk modelin x ekseni (burun) yönünü gösterir.", [
  ["*undefined (ENU)", undefined],
  ["heading 90° (doğuya göre saat yönü)", hpr(90, 0, 0)],
  ["pitch 30° (burun yukarı)", hpr(0, 30, 0)],
  ["roll 45° (yatış)", hpr(0, 0, 45)],
  ["CallbackProperty (sürekli dönen)", new Cesium.CallbackProperty((t) => hpr(O.gecen(t) * 30, 0, 0), false)],
], () => { ucak.position = merkez; });
O.eylem("Hareket", "", "VelocityOrientationProperty, konumun zamana göre türevinden yönü hesaplar: model her an gittiği yöne bakar.", [
  ["Daire çiz + VelocityOrientationProperty", () => {
    ucak.position = yol;
    ucak.orientation = new Cesium.VelocityOrientationProperty(yol);
    return "position = SampledPositionProperty, orientation = VelocityOrientationProperty";
  }],
  ["Daire çiz + orientation undefined", () => {
    ucak.position = yol;
    ucak.orientation = undefined;
    return "Model hareket ediyor ama hep aynı yöne bakıyor";
  }],
]);
