"use strict";
// parent: entity'yi başka bir entity'nin çocuğu yapar.
const O = Ortak;
const viewer = O.olustur();
O.baslik("parent", "Entity. Bir entity'yi diğerinin çocuğu yapar. Görünürlük (show) ebeveynden çocuklara geçer; konum ve diğer özellikler kalıtılmaz. Gruplama ve toplu gizleme için kullanılır.");

const takim = (ad, dLat, renk) => viewer.entities.add({
  name: ad,
  position: O.konum(-0.014, dLat, 150),
  label: { text: ad, fillColor: renk, showBackground: true, font: "16px sans-serif" },
});
const kirmizi = takim("Kırmızı takım", 0.004, Cesium.Color.RED);
const mavi = takim("Mavi takım", -0.004, Cesium.Color.CYAN);
const iha = [0, 1, 2].map((i) => viewer.entities.add({
  name: `İHA-${i + 1}`,
  parent: kirmizi,
  position: O.konum(-0.004 + i * 0.006, 0, 150),
  ellipsoid: { radii: new Cesium.Cartesian3(120, 120, 120), material: Cesium.Color.RED.withAlpha(0.8) },
  label: { text: `İHA-${i + 1}`, pixelOffset: new Cesium.Cartesian2(0, -30) },
}));
const boya = (e) => { e.ellipsoid.material = e.parent === mavi ? Cesium.Color.CYAN.withAlpha(0.8) : e.parent === kirmizi ? Cesium.Color.RED.withAlpha(0.8) : Cesium.Color.GRAY.withAlpha(0.8); };
iha.forEach((e, i) => O.izle(`İHA-${i + 1}.parent`, () => `${e.parent?.name ?? "undefined"} | isShowing ${e.isShowing}`));

O.grup("parent");
O.ayar(iha[1], "parent", "Entity", "İHA-2'nin ebeveynini değiştir. Rengi bağlı olduğu takıma göre güncellenir.", [
  ["*Kırmızı takım", kirmizi],
  ["Mavi takım", mavi],
  ["undefined (bağımsız)", undefined],
], () => boya(iha[1]));
O.ayar(kirmizi, "show", "boolean", "Kırmızı takımı gizle: ona bağlı bütün İHA'lar da gizlenir.", O.evetHayir(true));
O.ayar(mavi, "show", "boolean", "Mavi takımı gizle.", O.evetHayir(true));
O.eylem("Döngü kontrolü", "", "Bir entity kendi torununun çocuğu yapılamaz; Cesium hata fırlatır.", [
  ["Kırmızı takımın ebeveyni İHA-1 olsun", () => { kirmizi.parent = iha[0]; }],
]);
