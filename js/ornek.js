"use strict";
// model: glTF/GLB 3B model.
const O = Ortak;
const viewer = O.olustur({ zaman: 20, kamera: { dLat: -0.0012, h: 330, pitch: -15 } });
O.baslik("model", "ModelGraphics. Entity konumuna glTF/GLB 3B model yerleştirir; orientation ile döner. Örnek model: Cesium_Air.glb (pervaneleri animasyonlu).");
const merkez = O.konum(0, 0, 300);
const e = viewer.entities.add({
  name: "Cesium Air",
  position: merkez,
  orientation: Cesium.Transforms.headingPitchRollQuaternion(merkez, new Cesium.HeadingPitchRoll(Cesium.Math.toRadians(-60), 0, 0)),
  model: { uri: "veri/Cesium_Air.glb" },
});
const m = e.model;
const d = Cesium.Math.toRadians;
O.grup("Yükleme ve boyut");
O.ayar(m, "show", "Property | boolean", "", O.evetHayir(true));
O.ayar(m, "uri", "Property | string | Resource", "glTF/GLB dosya yolu. Yanlış yol verilince model yüklenmez, konsolda hata görünür.", [["*veri/Cesium_Air.glb", "veri/Cesium_Air.glb"], ["olmayan.glb (hatalı)", "veri/olmayan.glb"]]);
O.ayar(m, "scale", "Property | number", "Düzgün ölçek çarpanı.", [["0.5", 0.5], ["*1", 1], ["3", 3]]);
O.ayar(m, "minimumPixelSize", "Property | number", "Uzaklaşınca model en az bu kadar piksel kalır. Uzaklaşarak dene.", [["*0", 0], ["64", 64], ["128", 128]]);
O.ayar(m, "maximumScale", "Property | number", "minimumPixelSize'ın büyütebileceği en büyük ölçek (üst sınır).", [["*undefined", undefined], ["2", 2], ["20000", 20000]]);
O.ayar(m, "incrementallyLoadTextures", "Property | boolean", "Dokuların model göründükten sonra akışla yüklenmesine izin verir. Küçük bir modelde fark algılanmaz; büyük modellerde ilk görünme süresini etkiler.", O.evetHayir(true));
O.ayar(m, "enableVerticalExaggeration", "Property | boolean", "Sahnede dikey abartma 3× yapılır: true iken model yerden 3 kat yükseğe çıkar, false iken gerçek yüksekliğinde kalır.", O.evetHayir(true), () => { viewer.scene.verticalExaggeration = 3; });
O.yukseklikRefAyar(m);
O.grup("Animasyon");
O.ayar(m, "runAnimations", "Property | boolean", "Modeldeki glTF animasyonları (pervaneler) oynatılsın mı.", O.evetHayir(true));
O.ayar(m, "clampAnimations", "Property | boolean", "Animasyon bittiğinde son pozda kalsın mı. Saat animasyon süresini aşınca fark görülür.", O.evetHayir(true));
O.grup("Renk ve ışık");
O.ayar(m, "color", "Property | Color", "Modelin rengiyle karıştırılır.", O.renkler());
O.ayar(m, "colorBlendMode", "Property | ColorBlendMode", "HIGHLIGHT çarpar, REPLACE tamamen değiştirir, MIX colorBlendAmount oranında karıştırır. Önce RED renk seç.", O.enumSec(Cesium.ColorBlendMode, "HIGHLIGHT"));
O.ayar(m, "colorBlendAmount", "Property | number", "Yalnızca MIX modunda: 0 = orijinal, 1 = tamamen renk.", [["0", 0], ["*0.5", 0.5], ["1", 1]]);
O.ayar(m, "silhouetteSize", "Property | number", "Piksel cinsinden kontur kalınlığı.", [["*0", 0], ["2", 2], ["6", 6]]);
O.ayar(m, "silhouetteColor", "Property | Color", "silhouetteSize > 0 iken görünür.", [["*RED (varsayılan)", Cesium.Color.RED], ["YELLOW", Cesium.Color.YELLOW], ["CYAN (alfa 0.5)", Cesium.Color.CYAN.withAlpha(0.5)]]);
O.ayar(m, "imageBasedLightingFactor", "Property | Cartesian2", "Ortam ışığının (diffuse, specular) katkısı. (0,0) → model düz ve koyulaşır.", [["*(1, 1)", new Cesium.Cartesian2(1, 1)], ["(0, 0)", new Cesium.Cartesian2(0, 0)], ["(1, 0)", new Cesium.Cartesian2(1, 0)]]);
O.ayar(m, "lightColor", "Property | Color", "Modeli aydınlatan ışığın rengi/şiddeti. undefined → sahnenin ışığı.", [["*undefined", undefined], ["Turuncu (3,1.5,0.5)", new Cesium.Color(3, 1.5, 0.5, 1)], ["Mavi zayıf", new Cesium.Color(0.2, 0.4, 1, 1)]]);
O.ayar(m, "environmentMapOptions", "PropertyBag | Object", "Modelin yansıttığı dinamik ortam haritasının ayarları (DynamicEnvironmentMapManager). brightness/saturation farkı modelin metalik yüzeylerinde görülür.", [["*undefined", undefined], ["{ enabled: false }", { enabled: false }], ["{ brightness: 3 }", { brightness: 3 }], ["{ saturation: 0 }", { saturation: 0 }]]);
O.golgeAyar(m, "ENABLED");
O.mesafeAyar(m);
O.grup("Düğüm, kırpma, gölgelendirici");
O.ayar(m, "nodeTransformations", "PropertyBag | Object<string, TranslationRotationScale>", "Modeldeki adlı düğümleri (node) ayrı dönüştürür. Bu modelde düğümler: Prop, Prop__2_, Cesium_Air. Pervane animasyonu düğümü ezebileceği için önce runAnimations=false yap.", [
  ["*undefined", undefined],
  ["Prop ölçek ×3", { Prop: new Cesium.TranslationRotationScale(undefined, undefined, new Cesium.Cartesian3(3, 3, 3)) }],
  ["Cesium_Air 2 m yukarı", { Cesium_Air: new Cesium.TranslationRotationScale(new Cesium.Cartesian3(0, 0, 2)) }],
]);
O.ayar(m, "articulations", "PropertyBag | Object<string, number>", "AGI_articulations uzantılı modellerde 'eklem aşama' → değer. Bu modelde articulation yok; değer atanır ama görünür değişiklik olmaz (beklenen sonuç).", [["*undefined", undefined], ["{ 'Kanat Yalpa': 30 }", { "Kanat Yalpa": 30 }]]);
O.ayar(m, "clippingPlanes", "Property | ClippingPlaneCollection", "Düzlemlerin bir tarafını çizmez; modeli kesit olarak görmeye yarar.", [
  ["*undefined", undefined],
  ["Yarıdan kes (x ekseni)", new Cesium.ClippingPlaneCollection({ planes: [new Cesium.ClippingPlane(new Cesium.Cartesian3(-1, 0, 0), 0)], edgeWidth: 1, edgeColor: Cesium.Color.YELLOW })],
  ["Üstten kes (z ekseni)", new Cesium.ClippingPlaneCollection({ planes: [new Cesium.ClippingPlane(new Cesium.Cartesian3(0, 0, -1), 0.5)] })],
]);
O.ayar(m, "customShader", "Property | CustomShader", "GLSL ile modelin görünümünü değiştirir.", [
  ["*undefined", undefined],
  ["Normal renkleri", new Cesium.CustomShader({ fragmentShaderText: "void fragmentMain(FragmentInput fsInput, inout czm_modelMaterial material) { material.diffuse = fsInput.attributes.normalEC * 0.5 + 0.5; }" })],
  ["Zamanla yanıp sönen", new Cesium.CustomShader({ uniforms: {}, lightingModel: Cesium.LightingModel.UNLIT, fragmentShaderText: "void fragmentMain(FragmentInput fsInput, inout czm_modelMaterial material) { material.diffuse = vec3(1.0, 0.6, 0.1) * (0.5 + 0.5 * sin(czm_frameNumber * 0.1)); }" })],
]);
