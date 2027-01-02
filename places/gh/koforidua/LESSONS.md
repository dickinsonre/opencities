# Lessons from Koforidua

- **Build it again with** `npm run new -- "Koforidua, Ghana" --name "Koforidua" --within none --at="6.0900,-0.2590" --reach 3500 --extract .cache/ghana.osm.pbf`, using Geofabrik's extract of Ghana.
- **The Ascension Presbyterian Church is drawn as a few plain blocks.** Ghana has no copyright exception for buildings in public places, and we found no date or architect that shows the design is old enough. The end where the tower stands is estimated from an open photo.
- **The stadium is an open bowl that the viewer draws itself,** so it has no building to click. Its landmark has a `shape` instead.
- **Most building heights come from Google's Open Buildings 2.5D Temporal (2023),** through `npm run guesses`. Against the heights and floors on the map in ten cities of this region, half of them are within about 1.5 m. Buildings of four floors or so read 2 to 3 m low. The builder needs `storage.googleapis.com` for them. Someone with a better source can add a height on OpenStreetMap.
