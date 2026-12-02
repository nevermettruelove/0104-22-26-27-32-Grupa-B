    console.log('Skrypt fanpage „Bity z Podwórka" działa poprawnie!');

    const btnLubie = document.querySelector('#przycisk-lubie');
    let polubienia = 0;

    btnLubie.addEventListener('click', function () {
      polubienia += 1;
      btnLubie.textContent = `Polub zespół (${polubienia})`;
    });

    const btnHaslo = document.querySelector('#przycisk-haslo');
    const podtytul = document.querySelector('#haslo-zespolu');
    let zmienioneHaslo = false;

    btnHaslo.addEventListener('click', function () {
      zmienioneHaslo =! zmienioneHaslo;
      if (zmienioneHaslo) {
        podtytul.textContent = 'Od pralki na podwórku do największych scen Małopolski!';
      } else {
        podtytul.textContent = 'Fanpage zespołu - prowadzony przez fanów, z miłości do bitów.';
      }
    });


    const btnMotyw = document.querySelector('#przycisk-motyw');

    btnMotyw.addEventListener('click', function () {
      document.body.classList.toggle('jasny-motyw');
      const czyJasny = document.body.classList.contains('jasny-motyw');
      btnMotyw.textContent = czyJasny ? 'Ciemny motyw' : 'Jasny motyw';
    });


    const poleUtwor = document.querySelector('#utwor');
    const licznikZnakow = document.querySelector('#licznik-znakow');

    poleUtwor.addEventListener('input', function () {
      licznikZnakow.textContent = `Znaków: ${poleUtwor.value.length}`;
    });

    const btnMenu = document.querySelector('#przycisk-menu');
    const listaMenu = document.querySelector('#lista-menu');

    btnMenu.addEventListener('click', function () {
      listaMenu.classList.toggle('otwarte');
      const czyOtwarte = listaMenu.classList.contains('otwarte');
      btnMenu.setAttribute('aria-expanded', czyOtwarte);
    });

    const licznikCzasu = document.querySelector('#czas-na-stronie');
    let sekundy = 0;

    setInterval(function () {
      sekundy += 1;
      licznikCzasu.textContent = `Czas na stronie: ${sekundy} s`;
    }, 1000);