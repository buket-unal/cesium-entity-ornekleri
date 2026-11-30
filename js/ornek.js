"use strict";
// availability: entity'nin hangi zaman aralıklarında var olduğunu belirler.
const O = Ortak;
const viewer = O.olustur({ zaman: 60 });
O.baslik("availability", "TimeIntervalCollection. Entity yalnızca bu aralıklardaki zamanlarda geçerlidir ve çizilir. undefined ise her zaman vardır. Alttaki zaman çubuğunu izle (60 sn döngü).");

const aralik = (...parcalar) =>
  new Cesium.TimeIntervalCollection(parcalar.map(([b, s]) => new Cesium.TimeInterval({ start: O.sn(b), stop: O.sn(s) })));

const ucak = viewer.entities.add({
  name: "Görev penceresi olan İHA",
  position: O.konum(0, 0, 300),
  point: { pixelSize: 20, color: Cesium.Color.LIME, outlineColor: Cesium.Color.BLACK, outlineWidth: 2 },
  label: { text: "Görünür", pixelOffset: new Cesium.Cartesian2(0, -28), showBackground: true },
  availability: aralik([10, 40]),
});
O.izle("Geçen süre", () => `${O.gecen().toFixed(1)} sn`);
O.izle("isAvailable(şimdi)", () => ucak.isAvailable(viewer.clock.currentTime));
O.izle("availability", () => (ucak.availability ? ucak.availability.length + " aralık" : "undefined"));

O.grup("availability");
O.ayar(ucak, "availability", "TimeIntervalCollection", "Aralıklar saniye cinsinden saat başlangıcına göredir. Aralık dışında nokta kaybolur ve isAvailable false olur.", [
  ["undefined (her zaman)", undefined],
  ["*10–40 sn", aralik([10, 40])],
  ["0–15 sn ve 30–45 sn", aralik([0, 15], [30, 45])],
  ["50–55 sn (kısa pencere)", aralik([50, 55])],
]);
O.eylem("Saat", "", "Saati belirli bir ana taşıyıp etkisini anında gör.", [
  ["0. sn", () => { viewer.clock.currentTime = O.sn(0); }],
  ["20. sn", () => { viewer.clock.currentTime = O.sn(20); }],
  ["35. sn", () => { viewer.clock.currentTime = O.sn(35); }],
  ["52. sn", () => { viewer.clock.currentTime = O.sn(52); }],
  ["Durdur / Başlat", () => { viewer.clock.shouldAnimate = !viewer.clock.shouldAnimate; return `shouldAnimate = ${viewer.clock.shouldAnimate}`; }],
]);
