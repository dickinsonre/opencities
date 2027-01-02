# Lessons from Wa

- **The folder is `wa-upper-west`,** because an address needs at least three letters. The command below makes `places/gh/wa`. Move it to `wa-upper-west` and change `id` in `place.json`.
- **Build it again with** `npm run new -- "Wa, Ghana" --name "Wa" --within none --at="10.0630,-2.5030" --reach 3500 --extract .cache/ghana.osm.pbf`, using Geofabrik's extract of Ghana.
- **The Dondoli Mosque is a 3D model of our own,** because the map has it as a ruin without a building. Its walls follow the map. The pinnacles, doors, holes and heights are estimated from an open photo.
- **The Central Mosque is drawn as a few plain blocks.** Ghana has no copyright exception for buildings in public places, and we found no date or architect that shows the design is old enough. The spots of its dome and minaret are estimated from two open photos.
- **The Wa Naa's Palace isn't a landmark yet.** The map doesn't name its building, and we couldn't tell which one it is. Once someone marks it, it would be a very good one.
- **The stadium is an open bowl that the viewer draws itself,** so it has no building to click. Its landmark has a `shape` instead.
- **Most building heights come from Google's Open Buildings 2.5D Temporal (2023),** through `npm run guesses`. Against the heights and floors on the map in ten cities of this region, half of them are within about 1.5 m. Buildings of four floors or so read 2 to 3 m low. The builder needs `storage.googleapis.com` for them. Someone with a better source can add a height on OpenStreetMap.
