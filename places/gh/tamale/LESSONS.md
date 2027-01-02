# Lessons from Tamale

- **Build it again with** `npm run new -- "Tamale, Ghana" --name "Tamale" --within none --at="9.4060,-0.8420" --reach 4500 --extract .cache/ghana.osm.pbf`, using Geofabrik's extract of Ghana.
- **The Aliu Mahama Stadium is an open bowl that the viewer draws itself,** so it has no building to click. Its landmark has a `shape` instead.
- **The "VIP Tribune" on the map isn't part of that stadium.** It stands in Jubilee Park, in the center.
- **The Central Mosque is drawn as a few plain blocks.** Ghana has no copyright exception for buildings in public places, and we found no date or architect that shows the design is old enough. The minaret's corner is an estimate: the open photo shows one minaret at the left end of a long side.
- **"Yili" means house in Dagbani,** so a name that ends in "yili" is somebody's home. Those names are left out.
- **Most building heights come from Google's Open Buildings 2.5D Temporal (2023),** through `npm run guesses`. Against the heights and floors on the map in ten cities of this region, half of them are within about 1.5 m. Buildings of four floors or so read 2 to 3 m low. The builder needs `storage.googleapis.com` for them. Someone with a better source can add a height on OpenStreetMap.
