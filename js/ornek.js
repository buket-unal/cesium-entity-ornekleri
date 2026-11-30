"use strict";
// viewFrom: entity takip edilmeye başlandığında kameranın önerilen başlangıç ofseti.
const O = Ortak;
const viewer = O.olustur({ zaman: 60 });
O.baslik("viewFrom", "Property | Cartesian3. viewer.trackedEntity ile takip başladığında kameranın entity'ye göre (doğu, kuzey, yukarı metre) duracağı ilk konum. Takip başladıktan sonra kamerayı fareyle serbestçe çevirebilirsin.");

const yol = new Cesium.SampledPositionProperty();
for (let s = 0; s <= 60; s += 10) yol.addSample(O.sn(s), O.konum(-0.02 + s * 0.0007, 0, 400));
const ucak = viewer.entities.add({
  name: "Takip edilen İHA",
  position: yol,
  orientation: new Cesium.VelocityOrientationProperty(yol),
  model: { uri: "veri/Cesium_Air.glb", minimumPixelSize: 64 },
  viewFrom: new Cesium.Cartesian3(-300, -300, 200),
});
viewer.trackedEntity = ucak;
O.izle("viewFrom", () => {
  const v = ucak.viewFrom?.getValue(viewer.clock.currentTime);
  return v ? `(${v.x}, ${v.y}, ${v.z})` : "undefined";
});

O.grup("viewFrom");
O.ayar(ucak, "viewFrom", "Property | Cartesian3", "Her seçimden sonra takip yeniden başlatılır ki yeni ofset uygulanabilsin. undefined iken Cesium kendi varsayılan uzaklığını hesaplar.", [
  ["*(-300, -300, 200) güney-batı arka", new Cesium.Cartesian3(-300, -300, 200)],
  ["(0, 0, 1500) tam tepeden", new Cesium.Cartesian3(0, 0, 1500)],
  ["(500, 0, 0) doğu yanı", new Cesium.Cartesian3(500, 0, 0)],
  ["(0, 60, 15) çok yakın kuzey", new Cesium.Cartesian3(0, 60, 15)],
  ["undefined", undefined],
], () => { viewer.trackedEntity = undefined; viewer.trackedEntity = ucak; });
O.eylem("Kamera", "", "", [
  ["Takibi bırak", () => { viewer.trackedEntity = undefined; }],
  ["Takip et", () => { viewer.trackedEntity = ucak; }],
]);
