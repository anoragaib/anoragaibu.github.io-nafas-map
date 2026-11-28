// Забирает станции WAQI по Ташкенту. Токен берётся из секрета WAQI_TOKEN, в коде его нет.
import { writeFileSync } from 'node:fs';
const t = process.env.WAQI_TOKEN;
if (!t) throw new Error('Нет WAQI_TOKEN');
const url = `https://api.waqi.info/v2/map/bounds?latlng=41.15,69.05,41.45,69.45&networks=all&token=${t}`;
const j = await (await fetch(url)).json();
if (j.status !== 'ok') throw new Error('WAQI: ' + JSON.stringify(j));
const stations = j.data.map(s => ({ lat: s.lat, lon: s.lon, aqi: s.aqi, name: s.station.name, time: s.station.time }));
writeFileSync('data/stations.json', JSON.stringify({ updated: new Date().toISOString(), stations }, null, 1));
