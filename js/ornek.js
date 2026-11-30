"use strict";
// name: kullanıcıya gösterilecek okunabilir ad. Benzersiz olmak zorunda değil.
const O = Ortak;
const viewer = O.olustur();
O.baslik("name", "Kullanıcıya gösterilen okunabilir ad (string). InfoBox başlığında ve seçimde kullanılır; id'den farklı olarak benzersiz olması gerekmez.");

const a = viewer.entities.add({
  id: "hedef-a",
  name: "Hedef İHA",
  position: O.konum(-0.004, 0, 50),
  point: { pixelSize: 18, color: Cesium.Color.ORANGE },
  description: "Noktaya tıklayınca açılan kutunun başlığı <b>name</b> değeridir.",
});
viewer.entities.add({
  id: "hedef-b",
  name: "Hedef İHA",
  position: O.konum(0.004, 0, 50),
  point: { pixelSize: 18, color: Cesium.Color.CYAN },
  description: "Bu entity ile soldaki aynı name değerine sahip ama id'leri farklı.",
});
viewer.selectedEntity = a;
O.izle("hedef-a.name", () => a.name);

O.grup("name");
O.ayar(a, "name", "string", "Turuncu noktanın adını değiştir; sağ üstteki bilgi kutusunun başlığı hemen güncellenir. undefined olunca başlıkta id görünür.", [
  ["*'Hedef İHA'", "Hedef İHA"],
  ["'KOUSTECH Alpha'", "KOUSTECH Alpha"],
  ["'Çok uzun bir isim örneği: Savaşan İHA yarışma hedefi #3'", "Çok uzun bir isim örneği: Savaşan İHA yarışma hedefi #3"],
  ["undefined", undefined],
], () => { viewer.selectedEntity = undefined; viewer.selectedEntity = a; });
O.eylem("Arama", "", "Aynı name'e sahip entity'leri bul (name benzersiz olmadığı için birden fazla sonuç dönebilir).", [
  ["name === 'Hedef İHA' olanlar", () => {
    const b = viewer.entities.values.filter((e) => e.name === "Hedef İHA").map((e) => e.id);
    return `${b.length} sonuç: ${b.join(", ") || "-"}`;
  }],
]);
