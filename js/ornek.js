"use strict";
// description: entity seçildiğinde InfoBox'ta gösterilen HTML açıklama.
const O = Ortak;
const viewer = O.olustur({ zaman: 60 });
O.baslik("description", "Property | string. Entity seçildiğinde sağ üstteki bilgi kutusunda (InfoBox) gösterilen HTML metni. Zamana bağlı Property de olabilir.");

const e = viewer.entities.add({
  name: "Hakem sunucusu hedefi",
  position: O.konum(0, 0, 100),
  point: { pixelSize: 20, color: Cesium.Color.ORANGE },
  description: "Düz metin açıklama.",
});
viewer.selectedEntity = e;
const yenile = () => { viewer.selectedEntity = undefined; viewer.selectedEntity = e; };

O.grup("description");
O.ayar(e, "description", "Property | string", "Her seçenekten sonra kutu yeniden açılır. undefined olunca kutu boş başlık olarak kalır.", [
  ["*Düz metin", "Düz metin açıklama."],
  ["HTML tablo", `<table class="cesium-infoBox-defaultTable"><tbody>
    <tr><th>Takım</th><td>KOUSTECH</td></tr>
    <tr><th>İrtifa</th><td>100 m</td></tr>
    <tr><th>Durum</th><td style="color:lime">Aktif</td></tr></tbody></table>`],
  ["Bağlantı ve resim", `<p>Ayrıntı: <a href="https://cesium.com" target="_blank">cesium.com</a></p><img src="veri/kou.png" width="96">`],
  ["CallbackProperty (zamana bağlı)", new Cesium.CallbackProperty((t) => `<p>Saat başından beri <b>${O.gecen(t).toFixed(0)} sn</b> geçti.</p>`, false)],
  ["undefined", undefined],
], yenile);
