"use strict";
// properties: entity'ye iliştirilen keyfi veri (PropertyBag).
const O = Ortak;
const viewer = O.olustur({ zaman: 60 });
O.baslik("properties", "PropertyBag | Object. Entity'ye istediğin anahtar-değer verisini ekler. Görsel etkisi yoktur; uygulama mantığında (filtreleme, renklendirme, bilgi gösterme) kullanılır. Değerler zamana bağlı Property olabilir.");

const pil = new Cesium.SampledProperty(Number);
pil.addSample(O.sn(0), 100);
pil.addSample(O.sn(60), 20);

const veri = [
  { ad: "İHA-1", takim: "KOUSTECH", hiz: 22, dLon: -0.008 },
  { ad: "İHA-2", takim: "Rakip", hiz: 30, dLon: 0 },
  { ad: "İHA-3", takim: "KOUSTECH", hiz: 18, dLon: 0.008 },
];
const ihalar = veri.map((v, i) => viewer.entities.add({
  name: v.ad,
  position: O.konum(v.dLon, 0, 150),
  point: { pixelSize: 18, color: Cesium.Color.WHITE },
  label: { text: v.ad, pixelOffset: new Cesium.Cartesian2(0, -26), showBackground: true },
  properties: { takim: v.takim, hiz: v.hiz, pil: i === 0 ? pil : 80 },
}));
const t = () => viewer.clock.currentTime;
ihalar.forEach((e) => O.izle(e.name, () => JSON.stringify(e.properties.getValue(t()), (k, v) => (typeof v === "number" ? +v.toFixed(1) : v))));

O.grup("properties");
O.eylem("Görsel etkisi olmayan veriyi kullan", "", "Aşağıdaki işlemler properties içindeki değerleri okuyup sahneye ya da çıktıya yansıtır.", [
  ["Takıma göre renklendir", () => {
    ihalar.forEach((e) => { e.point.color = e.properties.takim.getValue(t()) === "KOUSTECH" ? Cesium.Color.LIME : Cesium.Color.RED; });
    return "takim === 'KOUSTECH' → yeşil, diğerleri kırmızı";
  }],
  ["hiz > 20 olanları filtrele", () => `hiz > 20: ${ihalar.filter((e) => e.properties.hiz.getValue(t()) > 20).map((e) => e.name).join(", ")}`],
  ["İHA-1 pil (zamana bağlı)", () => `İHA-1 pil = ${ihalar[0].properties.pil.getValue(t()).toFixed(1)} (SampledProperty, 100 → 20)`],
  ["İHA-2'ye 'irtifa' ekle (addProperty)", () => {
    const b = ihalar[1].properties;
    if (!b.hasProperty("irtifa")) b.addProperty("irtifa", 150);
    return `propertyNames: ${b.propertyNames.join(", ")}`;
  }],
  ["İHA-2'den 'irtifa' sil (removeProperty)", () => {
    const b = ihalar[1].properties;
    if (b.hasProperty("irtifa")) b.removeProperty("irtifa");
    return `propertyNames: ${b.propertyNames.join(", ")}`;
  }],
  ["Tıklananın properties'ini yaz", () => {
    const e = viewer.selectedEntity;
    return e?.properties ? `${e.name}: ${JSON.stringify(e.properties.getValue(t()))}` : "Önce bir noktaya tıkla";
  }],
]);
