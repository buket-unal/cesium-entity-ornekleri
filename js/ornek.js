"use strict";
// show: entity'nin ve çocuklarının görünürlüğü.
const O = Ortak;
const viewer = O.olustur();
O.baslik("show", "boolean (varsayılan true). false olunca entity ve ona bağlı tüm çocuk entity'ler gizlenir. Entity koleksiyonda kalmaya devam eder.");

const filo = viewer.entities.add({
  name: "Filo (ebeveyn)",
  position: O.konum(0, 0.004, 100),
  label: { text: "Filo", showBackground: true },
});
const renkler = [Cesium.Color.ORANGE, Cesium.Color.CYAN, Cesium.Color.LIME];
const uyeler = renkler.map((renk, i) =>
  viewer.entities.add({
    parent: filo,
    name: `İHA-${i + 1}`,
    position: O.konum((i - 1) * 0.006, 0, 100),
    box: { dimensions: new Cesium.Cartesian3(200, 200, 200), material: renk },
    label: { text: `İHA-${i + 1}`, pixelOffset: new Cesium.Cartesian2(0, -40) },
  }),
);
O.izle("filo.show", () => filo.show);
uyeler.forEach((u, i) => O.izle(`İHA-${i + 1} show / isShowing`, () => `${u.show} / ${u.isShowing}`));

O.grup("show");
O.ayar(filo, "show", "boolean", "Ebeveyni gizlemek tüm çocukları da gizler; çocukların kendi show değeri true kalır ama isShowing false olur.", O.evetHayir(true));
O.ayar(uyeler[1], "show", "boolean", "Yalnızca İHA-2'yi gizle/göster.", O.evetHayir(true));
O.eylem("Kontrol", "", "Gizli entity hâlâ koleksiyonda mı?", [
  ["Koleksiyonu say", () => `entities.values.length = ${viewer.entities.values.length}`],
]);
