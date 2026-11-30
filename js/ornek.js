"use strict";
// position: entity'nin dünya üzerindeki konumu.
const O = Ortak;
const viewer = O.olustur({ zaman: 60 });
O.baslik("position", "PositionProperty | Cartesian3 | CallbackPositionProperty. Entity'nin ECEF (Dünya merkezli) koordinatlardaki konumu. Nokta, etiket, model gibi konuma bağlı tüm grafikler buradan çizilir.");

const hedef = viewer.entities.add({
  name: "Konumlu İHA",
  position: O.konum(0, 0, 200),
  point: { pixelSize: 18, color: Cesium.Color.ORANGE, outlineColor: Cesium.Color.WHITE, outlineWidth: 2 },
  label: { text: "İHA", pixelOffset: new Cesium.Cartesian2(0, -28), showBackground: true },
  path: { width: 2, leadTime: 0, trailTime: 20, material: Cesium.Color.YELLOW },
});
O.izle("Konum (lon, lat, h)", () => O.derece(hedef.position?.getValue(viewer.clock.currentTime)));
O.izle("Tür", () => hedef.position?.constructor.name ?? "undefined");

const ornekli = new Cesium.SampledPositionProperty();
[[0, -0.01, -0.005, 100], [20, 0.01, -0.005, 300], [40, 0.01, 0.008, 500], [60, -0.01, 0.008, 100]]
  .forEach(([s, a, b, h]) => ornekli.addSample(O.sn(s), O.konum(a, b, h)));

O.grup("position");
O.ayar(hedef, "position", "PositionProperty | Cartesian3", "Cartesian3 verilince Cesium bunu ConstantPositionProperty'ye çevirir. SampledPositionProperty zamanla hareket eder ve path çizer. Callback her karede yeniden hesaplanır. undefined olunca konuma bağlı grafikler kaybolur.", [
  ["*Cartesian3 (sabit, 200 m)", O.konum(0, 0, 200)],
  ["Cartesian3 (sabit, 1500 m)", O.konum(0, 0, 1500)],
  ["Cartesian3.fromDegrees(0, 0) (Gine Körfezi)", Cesium.Cartesian3.fromDegrees(0, 0, 0)],
  ["SampledPositionProperty (4 nokta)", ornekli],
  ["CallbackPositionProperty (daire)", new Cesium.CallbackPositionProperty((t, sonuc) => {
    const a = O.gecen(t) / 10;
    return Cesium.Cartesian3.clone(O.konum(Math.cos(a) * 0.008, Math.sin(a) * 0.006, 250), sonuc);
  }, false)],
  ["undefined", undefined],
]);
O.eylem("Kamera", "", "", [["Entity'ye uç", () => { viewer.flyTo(hedef); }]]);
