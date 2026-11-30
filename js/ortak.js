"use strict";
// Tüm örneklerin ortak kullandığı yardımcılar.
// Her branch yalnızca js/ornek.js ve README.md dosyasını değiştirir; bu dosya main'den gelir.

const Ortak = (() => {
  // Sahnenin merkezi: Kocaeli Üniversitesi Umuttepe kampüsü
  const MERKEZ = { lon: 29.925, lat: 40.822 };
  const V = " (varsayılan)";
  let viewer;
  let bas; // zaman kullanan örneklerde saatin başlangıcı

  // ---------- Konum yardımcıları ----------
  // dLon / dLat: merkeze göre derece cinsinden kayma, h: metre cinsinden yükseklik
  function konum(dLon = 0, dLat = 0, h = 0) {
    return Cesium.Cartesian3.fromDegrees(MERKEZ.lon + dLon, MERKEZ.lat + dLat, h);
  }
  function konumlar(dizi) {
    return dizi.map(([a, b, h = 0]) => konum(a, b, h));
  }
  function derece(kartezyen) {
    if (!kartezyen) return "undefined";
    const c = Cesium.Cartographic.fromCartesian(kartezyen);
    return `${Cesium.Math.toDegrees(c.longitude).toFixed(5)}°, ${Cesium.Math.toDegrees(c.latitude).toFixed(5)}°, ${c.height.toFixed(0)} m`;
  }

  // ---------- Viewer ----------
  // secenek.zaman: saniye cinsinden saat uzunluğu (verilirse timeline ve animasyon açılır)
  // secenek.kamera: { dLon, dLat, h, pitch }
  function olustur(secenek = {}) {
    viewer = new Cesium.Viewer("cesiumContainer", {
      // Cesium ion token'ı gerekmesin diye OpenStreetMap haritası kullanılıyor
      baseLayer: new Cesium.ImageryLayer(
        new Cesium.OpenStreetMapImageryProvider({ url: "https://tile.openstreetmap.org/" }),
      ),
      baseLayerPicker: false,
      geocoder: false,
      sceneModePicker: false,
      navigationHelpButton: false,
      fullscreenButton: false,
      animation: Boolean(secenek.zaman),
      timeline: Boolean(secenek.zaman),
      ...(secenek.viewer || {}),
    });

    // Gölgeler ve aydınlatma tutarlı olsun diye saat öğlen civarına sabitlenir
    bas = Cesium.JulianDate.fromIso8601("2026-06-21T09:00:00Z");
    const saat = viewer.clock;
    saat.startTime = bas.clone();
    saat.currentTime = bas.clone();
    if (secenek.zaman) {
      saat.stopTime = Cesium.JulianDate.addSeconds(bas, secenek.zaman, new Cesium.JulianDate());
      saat.clockRange = Cesium.ClockRange.LOOP_STOP;
      saat.multiplier = 1;
      saat.shouldAnimate = true;
      viewer.timeline.zoomTo(saat.startTime, saat.stopTime);
    } else {
      saat.shouldAnimate = false;
    }

    const k = secenek.kamera || {};
    const kamera = () =>
      viewer.camera.setView({
        destination: konum(k.dLon ?? 0, k.dLat ?? -0.03, k.h ?? 2500),
        orientation: { heading: 0, pitch: Cesium.Math.toRadians(k.pitch ?? -35), roll: 0 },
      });
    kamera();
    viewer.homeButton.viewModel.command.beforeExecute.addEventListener((e) => {
      e.cancel = true;
      kamera();
    });

    viewer.scene.renderError.addEventListener((_, hata) => log(`Render hatası: ${hata}`, true));
    viewer.selectedEntityChanged.addEventListener((e) => {
      if (e) log(`Seçildi → id: ${e.id}${e.name ? `, name: ${e.name}` : ""}`);
    });
    return viewer;
  }

  // ---------- Zaman yardımcıları ----------
  const sn = (s) => Cesium.JulianDate.addSeconds(bas, s, new Cesium.JulianDate());
  const gecen = (zaman = viewer.clock.currentTime) => Cesium.JulianDate.secondsDifference(zaman, bas);

  // ---------- Panel ----------
  const $ = (id) => document.getElementById(id);

  function baslik(ad, aciklama) {
    $("baslik").textContent = ad;
    $("aciklama").textContent = aciklama;
    document.title = `${ad} · CesiumJS Entity`;
  }

  function grup(ad) {
    const h = document.createElement("h2");
    h.textContent = ad;
    $("kontroller").appendChild(h);
  }

  function log(mesaj, hata = false) {
    const li = document.createElement("li");
    li.textContent = `[${new Date().toLocaleTimeString("tr-TR")}] ${mesaj}`;
    if (hata) li.className = "hata";
    const ol = $("log");
    ol.prepend(li);
    while (ol.children.length > 200) ol.lastChild.remove();
    (hata ? console.error : console.log)(mesaj);
  }

  // Etiketi "*" ile başlayan seçim, sayfa açıldığındaki (başlangıç) değeri gösterir.
  // secimler: [[etiket, fonksiyon], ...]; fonksiyon bir metin döndürürse çıktıya yazılır.
  function eylem(ad, tur, aciklama, secimler) {
    const kutu = document.createElement("div");
    kutu.className = "secenek";
    const ust = document.createElement("div");
    ust.className = "secenek-ust";
    const kod = document.createElement("code");
    kod.textContent = ad;
    const turEl = document.createElement("span");
    turEl.textContent = tur || "";
    ust.append(kod, turEl);
    kutu.appendChild(ust);
    if (aciklama) {
      const p = document.createElement("p");
      p.textContent = aciklama;
      kutu.appendChild(p);
    }
    const dugmeler = document.createElement("div");
    dugmeler.className = "dugmeler";
    for (const [hamEtiket, fn] of secimler) {
      const baslangic = hamEtiket.startsWith("*");
      const etiket = baslangic ? hamEtiket.slice(1) : hamEtiket;
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = etiket;
      if (baslangic) b.classList.add("aktif");
      b.addEventListener("click", () => {
        try {
          const sonuc = fn();
          dugmeler.querySelectorAll("button").forEach((x) => x.classList.remove("aktif"));
          b.classList.add("aktif");
          log(sonuc ?? `${ad} → ${etiket}`);
        } catch (e) {
          log(`${ad} → ${etiket}: HATA: ${e.message}`, true);
        }
      });
      dugmeler.appendChild(b);
    }
    kutu.appendChild(dugmeler);
    $("kontroller").appendChild(kutu);
  }

  // hedef[ad] = deger atayan kısa yol. hedef bir nesne ya da nesne döndüren fonksiyon olabilir.
  // secimler: [[etiket, deger], ...]; sonra(deger): atamadan sonra çalışan isteğe bağlı fonksiyon.
  function ayar(hedef, ad, tur, aciklama, secimler, sonra) {
    eylem(
      ad,
      tur,
      aciklama,
      secimler.map(([etiket, deger]) => [
        etiket,
        () => {
          const h = typeof hedef === "function" ? hedef() : hedef;
          h[ad] = deger;
          if (sonra) sonra(deger);
          return `${ad} = ${etiket.replace(/^\*/, "")}`;
        },
      ]),
    );
  }

  // Panelin üstünde canlı güncellenen değer satırı
  function izle(etiket, fn) {
    const kutu = $("izleme");
    kutu.hidden = false;
    const satir = document.createElement("div");
    const b = document.createElement("b");
    b.textContent = etiket;
    const deger = document.createElement("span");
    satir.append(b, deger);
    kutu.appendChild(satir);
    const guncelle = () => {
      try {
        deger.textContent = String(fn());
      } catch (e) {
        deger.textContent = `HATA: ${e.message}`;
      }
    };
    guncelle();
    setInterval(guncelle, 250);
  }

  // ---------- Hazır seçim listeleri ----------
  // vars: varsayılan değerin etiketi/anahtarı, bas: başlangıçta seçili olan
  function enumSec(E, varsKey, basKey = varsKey, haric = []) {
    return Object.keys(E)
      .filter((k) => typeof E[k] === "number" && !k.startsWith("NUMBER_OF") && !haric.includes(k))
      .map((k) => [`${k === basKey ? "*" : ""}${k}${k === varsKey ? V : ""}`, E[k]]);
  }
  function evetHayir(vars = true, basDeger = vars) {
    return [true, false].map((d) => [`${d === basDeger ? "*" : ""}${d}${d === vars ? V : ""}`, d]);
  }
  function renkler(varsAd = "WHITE") {
    const liste = [
      ["WHITE", Cesium.Color.WHITE],
      ["BLACK", Cesium.Color.BLACK],
      ["RED", Cesium.Color.RED],
      ["YELLOW (alfa 0.5)", Cesium.Color.YELLOW.withAlpha(0.5)],
      ["CYAN", Cesium.Color.CYAN],
    ];
    return liste.map(([ad, renk]) => [ad === varsAd ? `*${ad}${V}` : ad, renk]);
  }

  // Basit bir doku (ImageMaterialProperty ve billboard için)
  function doku(yazi = "KOU", arka = "#1f6feb") {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const g = c.getContext("2d");
    g.fillStyle = arka;
    g.fillRect(0, 0, 128, 128);
    g.fillStyle = "#ffb547";
    g.beginPath();
    g.moveTo(64, 10);
    g.lineTo(110, 118);
    g.lineTo(18, 118);
    g.closePath();
    g.fill();
    g.fillStyle = "#fff";
    g.font = "bold 30px sans-serif";
    g.textAlign = "center";
    g.fillText(yazi, 64, 96);
    return c;
  }

  // Malzeme seçenekleri. Her çağrıda yeni nesneler üretilir.
  function malzemeler(baslangicAd = "Color.WHITE") {
    const liste = [
      ["Color.WHITE", Cesium.Color.WHITE],
      ["Color.RED (alfa 0.6)", Cesium.Color.RED.withAlpha(0.6)],
      ["Grid", new Cesium.GridMaterialProperty({ color: Cesium.Color.YELLOW, cellAlpha: 0.2, lineCount: new Cesium.Cartesian2(8, 8) })],
      ["Stripe", new Cesium.StripeMaterialProperty({ evenColor: Cesium.Color.WHITE, oddColor: Cesium.Color.BLUE, repeat: 10 })],
      ["Checkerboard", new Cesium.CheckerboardMaterialProperty({ repeat: new Cesium.Cartesian2(6, 6) })],
      ["Image (doku)", new Cesium.ImageMaterialProperty({ image: doku(), repeat: new Cesium.Cartesian2(3, 3) })],
    ];
    return liste.map(([ad, m]) => [ad === baslangicAd ? `*${ad}` : ad, m]);
  }

  function mesafeKosulu() {
    return [
      ["*undefined (varsayılan: her mesafede)", undefined],
      ["0–2 km (yakınlaşınca görünür)", new Cesium.DistanceDisplayCondition(0, 2000)],
      ["0–20 km", new Cesium.DistanceDisplayCondition(0, 20000)],
      ["5–50 km (uzaklaşınca görünür)", new Cesium.DistanceDisplayCondition(5000, 50000)],
    ];
  }

  function golgeAyar(hedef, varsKey = "DISABLED") {
    ayar(
      hedef,
      "shadows",
      "Property | ShadowMode",
      "Nesnenin gölge düşürüp düşürmediği / gölge alıp almadığı. Gölgeler için viewer.shadows açılır.",
      enumSec(Cesium.ShadowMode, varsKey),
      () => {
        viewer.shadows = true;
        viewer.shadowMap.maximumDistance = 10000;
      },
    );
  }

  function mesafeAyar(hedef) {
    ayar(
      hedef,
      "distanceDisplayCondition",
      "Property | DistanceDisplayCondition",
      "Kameranın nesneye uzaklığı bu aralıktaysa nesne çizilir. Fare tekerleğiyle yakınlaşıp uzaklaşarak dene.",
      mesafeKosulu(),
    );
  }

  function siniflandirmaAyar(hedef) {
    ayar(
      hedef,
      "classificationType",
      "Property | ClassificationType",
      "Zemine çizilen (height verilmemiş) geometrinin neyi boyayacağı: arazi, 3D Tiles ya da ikisi. Bu sahnede 3D Tiles olmadığı için CESIUM_3D_TILE seçilince geometri kaybolur.",
      enumSec(Cesium.ClassificationType, "BOTH"),
    );
  }

  function yukseklikRefAyar(hedef, ad = "heightReference", aciklama) {
    ayar(
      hedef,
      ad,
      "Property | HeightReference",
      aciklama ||
        "Yüksekliğin neye göre yorumlanacağı. NONE: elipsoide göre mutlak; CLAMP_TO_*: zemine yapıştır; RELATIVE_TO_*: zeminden itibaren ölç.",
      enumSec(Cesium.HeightReference, "NONE"),
    );
  }

  return {
    MERKEZ, V, konum, konumlar, derece, olustur, sn, gecen,
    baslik, grup, log, eylem, ayar, izle,
    enumSec, evetHayir, renkler, doku, malzemeler, mesafeKosulu,
    golgeAyar, mesafeAyar, siniflandirmaAyar, yukseklikRefAyar,
    get viewer() { return viewer; },
  };
})();
