"use strict";
// main branch: tüm örneklerin çıktığı ortak başlangıç sahnesi.
const viewer = Ortak.olustur();
Ortak.baslik(
  "Başlangıç sahnesi",
  "Bu ortak başlangıç branch'idir. Her Entity ConstructorOptions özelliği kendi branch'inde (cesium/<kullanici-adi>/<ozellik-adi>) bu sahnenin üzerine kurulur.",
);

const nokta = viewer.entities.add({
  name: "Kocaeli Üniversitesi",
  position: Ortak.konum(),
  point: { pixelSize: 14, color: Cesium.Color.ORANGE, outlineColor: Cesium.Color.WHITE, outlineWidth: 2 },
  label: { text: "Başlangıç", pixelOffset: new Cesium.Cartesian2(0, -24), font: "18px sans-serif" },
});

Ortak.grup("Kontrol");
Ortak.eylem("Sahne", "", "Bir özelliğin örneğini görmek için o özelliğin branch'ine geç (git checkout).", [
  ["Noktayı seç", () => { viewer.selectedEntity = nokta; }],
  ["Konumu yaz", () => `Merkez: ${Ortak.derece(nokta.position.getValue(viewer.clock.currentTime))}`],
]);
