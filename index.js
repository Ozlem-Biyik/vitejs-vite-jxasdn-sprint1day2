function tasKagitMakas(kullanici) {
  const rastgele = Math.floor(Math.random() * 3);
  let bilgisayar;
  if (rastgele === 2) {
    bilgisayar = 'makas';
  } else if (rastgele === 1) {
    bilgisayar = 'kağıt';
  } else {
    bilgisayar = 'taş';
  }
  if (
    (kullanici === 'taş' && bilgisayar === 'makas') ||
    (kullanici === 'makas' && bilgisayar === 'kağıt') ||
    (kullanici === 'kağıt' && bilgisayar === 'taş')
  ) {
    return (
      'Senin seçimin: ' +
      kullanici +
      '. Bilgisayarın seçimi: ' +
      bilgisayar +
      '. Kazandın!'
    );
  } else if (kullanici === bilgisayar) {
    return (
      'Senin seçimin: ' +
      kullanici +
      '. Bilgisayarın seçimi: ' +
      bilgisayar +
      '. Beraberlik!'
    );
  } else {
    return (
      'Senin seçimin: ' +
      kullanici +
      '. Bilgisayarın seçimi: ' +
      bilgisayar +
      '. Kaybettin!'
    );
  }
}
module.exports = tasKagitMakas;
