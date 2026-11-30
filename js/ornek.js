"use strict";
// billboard: konuma iliştirilmiş, her zaman kameraya bakan 2B görüntü.
const O = Ortak;
const viewer = O.olustur({ kamera: { dLat: -0.01, h: 1200, pitch: -40 } });
O.baslik("billboard", "BillboardGraphics. Entity konumunda, her zaman kameraya dönük duran bir resim (ikon, işaret). Aşağıda BillboardGraphics.ConstructorOptions'daki tüm seçenekler var.");

const e = viewer.entities.add({
  name: "Billboard",
  position: O.konum(0, 0, 100),
  point: { pixelSize: 6, color: Cesium.Color.RED }, // konumun tam yeri (referans)
  billboard: { image: O.doku() },
});
const b = e.billboard;
const kare = O.doku("KOU", "#2e7d32");

O.grup("Temel");
O.ayar(b, "show", "Property | boolean", "", O.evetHayir(true));
O.ayar(b, "image", "Property | string | HTMLCanvasElement", "URL, resim ya da canvas olabilir.", [["*Canvas (mavi)", O.doku()], ["Canvas (yeşil)", kare], ["URL: veri/kou.png", "veri/kou.png"], ["PinBuilder ikonu", new Cesium.PinBuilder().fromText("İ", Cesium.Color.ORANGE, 64).toDataURL()]]);
O.ayar(b, "scale", "Property | number", "Resmin piksel boyutunu çarpar.", [["0.5", 0.5], ["*1 (varsayılan)", 1], ["2", 2]]);
O.ayar(b, "color", "Property | Color", "Resmin renkleriyle çarpılır (tonlama/şeffaflık).", O.renkler());
O.ayar(b, "rotation", "Property | number", "Radyan, alignedAxis etrafında döndürür.", [["*0 (varsayılan)", 0], ["45°", Math.PI / 4], ["180°", Math.PI]]);
O.ayar(b, "alignedAxis", "Property | Cartesian3", "ZERO ise ekrana göre döner; UNIT_Z gibi bir eksen verilirse dünya eksenine hizalanır (kamerayı çevirince fark görünür).", [["*Cartesian3.ZERO (varsayılan)", Cesium.Cartesian3.ZERO], ["UNIT_Z", Cesium.Cartesian3.UNIT_Z]]);

O.grup("Boyut");
O.ayar(b, "width", "Property | number", "Piksel genişlik; undefined ise resmin kendi genişliği.", [["*undefined", undefined], ["64", 64], ["200", 200]]);
O.ayar(b, "height", "Property | number", "Piksel yükseklik.", [["*undefined", undefined], ["32", 32], ["200", 200]]);
O.ayar(b, "sizeInMeters", "Property | boolean", "true olunca width/height metre olarak yorumlanır; yakınlaşınca büyür, uzaklaşınca küçülür.", O.evetHayir(false));
O.ayar(b, "imageSubRegion", "Property | BoundingRectangle", "Resmin yalnızca bir bölgesini (piksel) kullan.", [["*undefined (tamamı)", undefined], ["Sol üst 64×64", new Cesium.BoundingRectangle(0, 64, 64, 64)], ["Alt şerit 128×40", new Cesium.BoundingRectangle(0, 0, 128, 40)]]);

O.grup("Hizalama ve ofset");
O.ayar(b, "horizontalOrigin", "Property | HorizontalOrigin", "Resmin hangi kenarı konuma denk gelir (kırmızı nokta konumdur).", O.enumSec(Cesium.HorizontalOrigin, "CENTER"));
O.ayar(b, "verticalOrigin", "Property | VerticalOrigin", "", O.enumSec(Cesium.VerticalOrigin, "CENTER"));
O.ayar(b, "pixelOffset", "Property | Cartesian2", "Ekran pikseli cinsinden kaydırma (x sağa, y aşağı).", [["*(0, 0)", Cesium.Cartesian2.ZERO], ["(50, 0)", new Cesium.Cartesian2(50, 0)], ["(0, -60)", new Cesium.Cartesian2(0, -60)]]);
O.ayar(b, "eyeOffset", "Property | Cartesian3", "Göz koordinatlarında metre ofset; z negatif olunca kameraya yaklaşır ve önündeki nesnelerin önüne çıkar.", [["*(0,0,0)", Cesium.Cartesian3.ZERO], ["(0, 0, -500)", new Cesium.Cartesian3(0, 0, -500)], ["(100, 0, 0)", new Cesium.Cartesian3(100, 0, 0)]]);
O.yukseklikRefAyar(b);

O.grup("Mesafeye göre");
O.ayar(b, "scaleByDistance", "Property | NearFarScalar", "Yakın mesafede ölçek 1.5, uzakta 0.3. Fare tekerleğiyle yakınlaş/uzaklaş.", [["*undefined", undefined], ["1 km→1.5, 10 km→0.3", new Cesium.NearFarScalar(1000, 1.5, 10000, 0.3)]]);
O.ayar(b, "translucencyByDistance", "Property | NearFarScalar", "Uzaklaştıkça saydamlaşır.", [["*undefined", undefined], ["1 km→1, 8 km→0", new Cesium.NearFarScalar(1000, 1, 8000, 0)]]);
O.ayar(b, "pixelOffsetScaleByDistance", "Property | NearFarScalar", "pixelOffset'i mesafeye göre ölçekler. Önce pixelOffset'e değer ver.", [["*undefined", undefined], ["1 km→1, 8 km→0", new Cesium.NearFarScalar(1000, 1, 8000, 0)]]);
O.mesafeAyar(b);
O.ayar(b, "disableDepthTestDistance", "Property | number", "Bu mesafeden yakında derinlik testi kapanır; billboard yerin/nesnelerin arkasında kalsa da görünür. Konumu yerin altına almak için heightReference'ı NONE yap ve aşağıdaki düğmeyi kullan.", [["*undefined (0)", undefined], ["Number.POSITIVE_INFINITY", Number.POSITIVE_INFINITY]]);
O.eylem("Yardımcı", "", "", [["Konumu yerin 300 m altına al", () => { e.position = O.konum(0, 0, -300); }], ["Konumu 100 m'ye geri al", () => { e.position = O.konum(0, 0, 100); }]]);
O.ayar(b, "splitDirection", "Property | SplitDirection", "viewer.scene.splitPosition ile ekran ikiye bölününce billboard'un hangi tarafta çizileceği. Bölme çizgisi ekranın ortasına ayarlanır.", O.enumSec(Cesium.SplitDirection, "NONE"), () => { viewer.scene.splitPosition = 0.5; });
