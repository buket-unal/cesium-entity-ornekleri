"use strict";
// id: Entity'nin benzersiz kimliği. Verilmezse Cesium bir GUID üretir.
const O = Ortak;
const viewer = O.olustur();
O.baslik("id", "Entity'nin koleksiyon içindeki benzersiz kimliği (string). Verilmezse otomatik GUID atanır; aynı id ile ikinci bir entity eklenemez.");

const etiketli = (id, dLon, renk) => ({
  id,
  position: O.konum(dLon, 0, 50),
  point: { pixelSize: 16, color: renk, outlineColor: Cesium.Color.WHITE, outlineWidth: 2 },
  label: { text: id ?? "(GUID)", font: "16px sans-serif", pixelOffset: new Cesium.Cartesian2(0, -26), showBackground: true },
});

const iha = viewer.entities.add(etiketli("iha-1", -0.006, Cesium.Color.ORANGE));
O.izle("entities.values.length", () => viewer.entities.values.length);
O.izle("getById('iha-1')", () => (viewer.entities.getById("iha-1") ? "bulundu" : "yok"));

O.grup("id ile denemeler");
O.eylem("id", "string", "Farklı id durumlarını dene. Sonuç çıktı listesine yazılır; noktalara tıklayınca seçilen entity'nin id'si de yazılır.", [
  ["id vermeden ekle", () => {
    const e = viewer.entities.add(etiketli(undefined, 0.004 * (viewer.entities.values.length - 1), Cesium.Color.CYAN));
    e.label.text = e.id.slice(0, 8) + "…";
    return `Otomatik GUID üretildi: ${e.id}`;
  }],
  ["Aynı id ('iha-1') ile tekrar ekle", () => {
    viewer.entities.add(etiketli("iha-1", 0.01, Cesium.Color.RED));
  }],
  ["getById('iha-1')", () => {
    const e = viewer.entities.getById("iha-1");
    return e ? `Bulundu: ${O.derece(e.position.getValue(viewer.clock.currentTime))}` : "Bulunamadı (undefined)";
  }],
  ["'iha-1' sil (removeById)", () => `removeById('iha-1') → ${viewer.entities.removeById("iha-1")}`],
  ["'iha-1' yeniden ekle", () => { viewer.entities.add(etiketli("iha-1", -0.006, Cesium.Color.ORANGE)); return "iha-1 eklendi"; }],
  ["id değiştirmeyi dene", () => { iha.id = "yeni"; return `iha.id hâlâ: ${iha.id}`; }],
]);
