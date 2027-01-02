# Lessons from Sunyani

- **Build it again with** `npm run new -- "Sunyani, Ghana" --name "Sunyani" --within none --at="7.3380,-2.3290" --reach 3500 --extract .cache/ghana.osm.pbf`, using Geofabrik's extract of Ghana.
- **Cocoa House is "Cocobod" on the map,** with six floors. It is one plain block, because Ghana has no copyright exception for buildings in public places and the building is modern.
- **St Anselm's Anglican Cathedral** follows the map's outline. The way its hall faces is estimated from an open photo.
- **Most building heights come from Google's Open Buildings 2.5D Temporal (2023),** through `npm run guesses`. Against the heights and floors on the map in ten cities of this region, half of them are within about 1.5 m. Buildings of four floors or so read 2 to 3 m low. The builder needs `storage.googleapis.com` for them. Someone with a better source can add a height on OpenStreetMap.
