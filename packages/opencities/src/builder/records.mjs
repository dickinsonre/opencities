// Building heights and trees that cities publish themselves. Heights are used only for buildings whose height the map doesn't have.
import { AUSTRALIA, australiaGround } from "./australia.mjs";
import { addFrance } from "./france.mjs";
import { boxOf, inside, METERS, middle } from "./geo.mjs";
import { GEDTM, townGround } from "./gedtm.mjs";
import { COUNTRY, MILFORD, milfordGround, milfordRoofs, SCAN } from "./newzealand.mjs";
import { getJson } from "./net.mjs";
import { overturePieces } from "./overture.mjs";
import { plateau, plateauGround } from "./plateau.mjs";
import { rioGround, rioPieces, setbacks, unmapped } from "./rio.mjs";

/** Each entry covers a box of [south, west, north, east], and gives heights in meters by the city's own building number, which the map records in `tag`. */
export const CITIES = [
  {
    box: [40.49, -74.26, 40.92, -73.7], tag: "nycdoitt:bin",
    source: { name: "NYC Office of Technology and Innovation, Building Footprints", license: "No restrictions (NYC Administrative Code 23-502)", url: "https://data.cityofnewyork.us/d/5zhs-2jue", used: "Heights of buildings that the map has no height for" },
    async read(numbers) {
      const out = new Map();
      for (let i = 0; i < numbers.length; i += 300) {
        const rows = await getJson(`https://data.cityofnewyork.us/resource/5zhs-2jue.json?${new URLSearchParams({ $select: "bin,height_roof", $limit: "5000", $where: `bin in (${numbers.slice(i, i + 300).map((n) => `'${n}'`).join(",")})` })}`);
        for (const r of rows) { const m = Number(r.height_roof) * 0.3048; if (m > 2) out.set(r.bin, Math.max(out.get(r.bin) ?? 0, m)); }
      }
      return out;
    },
    /** Large buildings by where they stand, for those the map gives no number. */
    async large([s, w, n, e]) {
      const rows = await getJson(`https://data.cityofnewyork.us/resource/5zhs-2jue.json?${new URLSearchParams({ $select: "height_roof,the_geom", $limit: "50000", $where: `shape_area > 1500 and within_box(the_geom,${n},${w},${s},${e})` })}`, { timeout: 60_000 });
      return rows.flatMap((r) => { const ring = r.the_geom?.coordinates?.[0]?.[0], m = Number(r.height_roof) * 0.3048; return ring && m > 2 ? [{ ring, box: boxOf(ring), m }] : []; });
    },
    trees: {
      source: { name: "NYC Parks, Forestry Tree Points", license: "No restrictions (NYC Administrative Code 23-502)", url: "https://data.cityofnewyork.us/d/hn5i-inap", used: "Positions of trees. Their heights are estimated from the trunk size" },
      async read([s, w, n, e]) {
        const rows = await getJson(`https://data.cityofnewyork.us/resource/hn5i-inap.json?${new URLSearchParams({ $select: "dbh,location", $limit: "400000", $where: `tpstructure='Full' and within_box(location,${n},${w},${s},${e})` })}`);
        // Trunk width in inches. City trees grow quickly at first, then mostly wider.
        return rows.filter((r) => r.location).map((r) => ({ lon: r.location.coordinates[0], lat: r.location.coordinates[1], tall: Math.min(24, 3 + 3.4 * Math.sqrt(Math.max(0, Number(r.dbh) || 4)) * 0.95) }));
      },
    },
  },
  {
    // Tokyo's 23 wards. The outlines come with heights measured from the air, but the map doesn't record their numbers.
    box: [35.52, 139.56, 35.82, 139.92], outlines: plateau, ground: plateauGround,
    source: { name: "Project PLATEAU, Ministry of Land, Infrastructure, Transport and Tourism (Japan), edited by OpenCities", license: "CC BY 4.0, also usable under the ODbL", url: "https://www.mlit.go.jp/plateau/", used: "Ground heights, shapes of some landmarks, and heights of buildings that the map has no height for" },
  },
  {
    // Hong Kong, around the harbor. Its towers stand so close that satellite heights put a 40 m hill on Nathan Road.
    box: [22.15, 113.98, 22.4, 114.32], ground: townGround, groundSource: GEDTM,
  },
  {
    // Mumbai's island city. The usual heights flatten Malabar Hill and hold the tops of buildings elsewhere. `hilly`: so much of the map is sea that its hills, up to 55 m, would count as flat.
    box: [18.88, 72.76, 19.32, 73.0], ground: townGround, groundSource: GEDTM, hilly: true,
  },
  {
    box: [48.81, 2.22, 48.91, 2.47],
    trees: {
      source: { name: "Ville de Paris, Les arbres", license: "ODbL-1.0", url: "https://opendata.paris.fr/explore/dataset/les-arbres/", used: "Positions and heights of trees" },
      async read([s, w, n, e]) {
        const rows = await getJson(`https://opendata.paris.fr/api/explore/v2.1/catalog/datasets/les-arbres/exports/json?${new URLSearchParams({ select: "geo_point_2d,hauteurenm", where: `in_bbox(geo_point_2d,${s},${w},${n},${e})` })}`);
        // A few heights are typing mistakes, and new trees often have none.
        return rows.filter((r) => r.geo_point_2d).map((r) => ({ lon: r.geo_point_2d.lon, lat: r.geo_point_2d.lat, tall: r.hauteurenm > 1 && r.hauteurenm <= 35 ? Math.max(3, r.hauteurenm) : 6 }));
      },
    },
  },
  {
    // Rio de Janeiro without Niterói, which is another city across the bay. `mountains` draws finer ground, bare rock and the hills past the map's edge.
    box: [-23.09, -43.8, -22.74, -43.09], outlines: rioPieces, ground: rioGround, sections: setbacks, houses: unmapped, mountains: true,
    source: { name: "Instituto Pereira Passos, Prefeitura da Cidade do Rio de Janeiro, edited by OpenCities", license: "CC BY 4.0", url: "https://www.arcgis.com/home/item.html?id=124f1607b57d4292af5c0dfc2ff8572c", used: "Bare ground (2019), heights and setbacks of buildings (2013), and houses that the map doesn't have" },
  },
  {
    // Greater Sydney. The City of Sydney's trees cover only its own council area, around the center.
    box: [-34.1, 150.7, -33.6, 151.35], ground: australiaGround, groundSource: AUSTRALIA,
    trees: {
      source: { name: "City of Sydney, Trees", license: "CC BY 4.0", url: "https://services1.arcgis.com/cNVyNtjGVZybOQWZ/arcgis/rest/services/Trees/FeatureServer", used: "Positions and heights of trees in the City of Sydney council area" },
      async read([s, w, n, e]) {
        const out = [], PAGE = 2000;
        for (let from = 0; ; from += PAGE) {
          const { features, error, exceededTransferLimit } = await getJson(`https://services1.arcgis.com/cNVyNtjGVZybOQWZ/arcgis/rest/services/Trees/FeatureServer/0/query?${new URLSearchParams({ where: "Tree_Status='Tree'", geometry: [w, s, e, n].join(","), geometryType: "esriGeometryEnvelope", inSR: "4326", outSR: "4326", outFields: "TreeHeight", orderByFields: "OBJECTID", resultOffset: from, resultRecordCount: PAGE, f: "json" })}`);
          if (!features) throw new Error(error?.message ?? "no trees came back");
          for (const { attributes: a, geometry: g } of features) if (g) out.push({ lon: g.x, lat: g.y, tall: a.TreeHeight > 1 && a.TreeHeight <= 45 ? Math.max(3, a.TreeHeight) : 6 });
          if (!exceededTransferLimit && features.length < PAGE) return out;
        }
      },
    },
  },
  // Milford Sound, in New Zealand's Fiordland. The laser scan covers the village and the valleys to the east.
  { box: MILFORD, ground: milfordGround, groundSource: COUNTRY, whole: true, roofs: milfordRoofs, source: SCAN },
  // Bariloche stands on a lake in the Andes, with Cerro Otto inside its map. The world's heights are fine there, because it has few tall buildings.
  // The map lacks most houses uphill, so Overture's outlines fill them in. They have no heights, so each gets the usual one for its size.
  {
    box: [-41.35, -71.85, -40.95, -71.1], outlines: overturePieces, houses: unmapped, mountains: true,
    source: { name: "Overture Maps Foundation, from Microsoft Global ML Building Footprints and Google Open Buildings", license: "ODbL-1.0 (Microsoft); CC BY 4.0, also offered under ODbL-1.0 (Google)", url: "https://docs.overturemaps.org/attribution/", used: "Houses that OpenStreetMap doesn't have" },
  },
