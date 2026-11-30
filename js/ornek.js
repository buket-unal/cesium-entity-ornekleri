"use strict";
// ellipse: konum merkezli elips ya da daire.
const O = Ortak;
const viewer = O.olustur({ kamera: { dLat: -0.015, h: 1800, pitch: -40 } });
O.baslik("ellipse", "EllipseGraphics. Entity konumunu merkez alan elips/daire. Menzil, güvenli bölge, uçuş alanı gibi yüzeyler için. extrudedHeight ile silindirik hacim olur.");
const e = viewer.entities.add({
  name: "Elips",
  position: O.konum(0, 0, 0),
  ellipse: { semiMajorAxis: 800, semiMinorAxis: 500, material: Cesium.Color.RED.withAlpha(0.6) },
});
const c = e.ellipse;
O.grup("Geometri");
O.ayar(c, "show", "Property | boolean", "", O.evetHayir(true));
O.ayar(c, "semiMajorAxis", "Property | number", "Büyük yarı eksen (m). semiMinorAxis'ten küçük olamaz.", [["500 (daire)", 500], ["*800", 800], ["1500", 1500]]);
O.ayar(c, "semiMinorAxis", "Property | number", "Küçük yarı eksen (m).", [["200", 200], ["*500", 500], ["800", 800]]);
O.ayar(c, "rotation", "Property | number", "Kuzeyden saat yönünün tersine dönüş (radyan).", [["*0", 0], ["45°", Math.PI / 4], ["90°", Math.PI / 2]]);
O.ayar(c, "height", "Property | number", "Yüzey yüksekliği (m). Verilince zemin çizimi yerine sabit yükseklik kullanılır.", [["*undefined (zemin)", undefined], ["200", 200]]);
O.yukseklikRefAyar(c);
O.ayar(c, "extrudedHeight", "Property | number", "", [["*undefined", undefined], ["400", 400], ["1000", 1000]]);
O.yukseklikRefAyar(c, "extrudedHeightReference", "extrudedHeight'ın neye göre ölçüleceği.");
O.ayar(c, "stRotation", "Property | number", "Doku (texture) koordinatlarının dönüşü. Image/Stripe malzemesi seçince etkisi görünür.", [["*0", 0], ["45°", Math.PI / 4], ["90°", Math.PI / 2]]);
O.ayar(c, "granularity", "Property | number", "Kenar örnekleme aralığı. Büyük değerde elips köşeli görünür.", [["*RADIANS_PER_DEGREE", Cesium.Math.RADIANS_PER_DEGREE], ["0.0001", 0.0001], ["0.002 (köşeli)", 0.002]]);
O.ayar(c, "numberOfVerticalLines", "Property | number", "Extruded + outline iken dikey çizgi sayısı.", [["0", 0], ["*16", 16], ["64", 64]]);
O.grup("Görünüm");
O.ayar(c, "fill", "Property | boolean", "", O.evetHayir(true));
O.ayar(c, "material", "MaterialProperty | Color", "", O.malzemeler("Color.RED (alfa 0.6)"));
O.ayar(c, "outline", "Property | boolean", "Kenar çizgisi height ya da extrudedHeight verilmişse görünür.", O.evetHayir(false));
O.ayar(c, "outlineColor", "Property | Color", "", [["*BLACK", Cesium.Color.BLACK], ["YELLOW", Cesium.Color.YELLOW]]);
O.ayar(c, "outlineWidth", "Property | number", "Çoğu tarayıcıda 1'den kalın çizilmez.", [["*1", 1], ["4", 4]]);
O.golgeAyar(c);
O.mesafeAyar(c);
O.grup("Zemine çizim (height undefined iken)");
O.siniflandirmaAyar(c);
viewer.entities.add({ position: O.konum(0.006, 0, 0), ellipse: { semiMajorAxis: 600, semiMinorAxis: 600, material: Cesium.Color.CYAN.withAlpha(0.8), zIndex: 1 } });
O.ayar(c, "zIndex", "Property | number", "Çakışan zemin elipslerinde büyük zIndex üstte. Mavi dairenin zIndex'i 1.", [["*0", 0], ["2", 2]]);
