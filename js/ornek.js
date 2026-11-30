"use strict";
// tileset: entity'ye bir 3D Tiles veri seti bağlar.
const O = Ortak;
const viewer = O.olustur();
O.baslik("tileset", "Cesium3DTilesetGraphics. Entity üzerinden 3D Tiles veri seti (bina, şehir modeli vb.) yükler. Örnek veri: Cesium'un test tileset'i (Pennsylvania'da küçük bloklar), repoda veri/tileset klasöründe.");
// Not: tileset kendi koordinatlarını taşıdığı için entity'ye position VERİLMEZ.
// position verilirse tileset.modelMatrix bu konuma göre ayarlanır ve veri yanlış yere kayar.
const e = viewer.entities.add({
  name: "Örnek 3D Tiles",
  tileset: { uri: "veri/tileset/tileset.json", maximumScreenSpaceError: 16 },
});
const t = e.tileset;
const yaklas = () => viewer.camera.flyTo({ destination: Cesium.Cartesian3.fromDegrees(-75.6123, 40.0385, 260), orientation: { heading: 0, pitch: Cesium.Math.toRadians(-35), roll: 0 }, duration: 0 });
yaklas();
O.izle("Yüklenen tile sayısı", () => {
  const p = viewer.scene.primitives;
  for (let i = 0; i < p.length; i++) { const x = p.get(i); if (x instanceof Cesium.Cesium3DTileset) return `${x.statistics.selected} seçili / ${x.statistics.numberOfTilesWithContentReady} hazır`; }
  return "-";
});
O.grup("Cesium3DTilesetGraphics");
O.ayar(t, "show", "Property | boolean", "", O.evetHayir(true));
O.ayar(t, "uri", "Property | string | Resource", "tileset.json adresi. Hatalı adreste veri yüklenmez ve çıktıya hata düşer.", [["*veri/tileset/tileset.json", "veri/tileset/tileset.json"], ["olmayan.json (hatalı)", "veri/tileset/olmayan.json"]]);
O.ayar(t, "maximumScreenSpaceError", "Property | number", "Ayrıntı düzeyi. Küçük değer → daha ayrıntılı (alt tile'lar daha erken yüklenir), büyük değer → kaba ana tile. Üstteki tile sayısını izle; uzaklaşıp yakınlaşınca fark artar.", [["1 (çok ayrıntılı)", 1], ["*16 (varsayılan)", 16], ["512 (kaba)", 512]]);
O.eylem("Kamera", "", "", [["Veriye yaklaş", yaklas]]);
