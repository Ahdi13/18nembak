var html =
  '<h2>Pesan Berhasil Terkirim</h2>' +
  '<h3>Anda akan diarahkan ke halaman utama</h3>' +
  '<h4 class="timer">10</h4>' +
  '<p>Dibuat Oleh :</p>' +
  '<p><b>Moch Ahdi Al Wafa</b></p>';

document.querySelector("body").innerHTML += html;

var timer = document.querySelector(".timer");
var time = timer.innerHTML;

function timeku(linkku) {
  timer.innerHTML = time;
  if (time == 0) {
    window.location.replace(linkku);
  } else {
    time--;
    setTimeout(function () {
      timeku(linkku);
    }, 1000);
  }
}
