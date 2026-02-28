const addressLat = 10;
const addressLong = 20;
const positionLat = 13;
const positionLong = 25;

const R = 6371; // радиус Земли в километрах

const dLat = ((addressLat - positionLat) * Math.PI) / 180;
const dLong = ((addressLong - positionLong) * Math.PI) / 180;

const a =
  Math.sin(dLat / 2) ** 2 +
  Math.cos((positionLat * Math.PI) / 180) *
    Math.cos((addressLat * Math.PI) / 180) *
    Math.sin(dLong / 2) ** 2;

const distance = R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

console.log('Расстояние: ' + distance.toFixed(2) + ' км');
