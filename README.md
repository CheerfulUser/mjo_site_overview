# Ōtehīwai Mt John Observatory site overview

A 3D view of the Mt John summit with the current weather, clouds, Sun and Moon, and the pointing and status of each telescope, with replay of past nights. The site runs at https://spcs.canterbury.ac.nz/~rri38/mjo_monitor/ from a clone of this repo on whetu (`~/html/mjo_monitor`), which is the prime deployment: deploy with `git push live main` (the clone accepts pushes and updates its files on arrival). The live data (state files, `history/`, `clouds/nights/`) are written there by the feeds in the private mjo_feeds repo and are not kept in git. Open `index.html` from any web server (for example `python3 -m http.server`) to run it locally.

**Development zone:** the telescope states and replay history (`history_mock/`) are mock data driven by recorded MJO weather node1 measurements.

## Files

| File | Contents | Written by |
|---|---|---|
| `index.html` | The viewer | |
| `vendor/` | three.js r128 with OrbitControls and Astronomy Engine 2.1.19 (MIT licences), served with the page because the UC web server's content policy blocks most CDNs | downloaded |
| `terrain_heights.bin`, `terrain_texture.jpg`, `terrain_texture_hi.jpg`, `model.json`, `buildings.json` | Terrain, aerial photo (0.5 m; 0.15 m on desktops), telescope geometry and building meshes | `site_map/build_3d_model.py` |
| `surface_classes.png`, `terrain_surface_map.jpg` | Surface classes of the summit from the near-infrared aerial photos (not shown on the page) | `site_map/classify_surface_nir.py`, `build_3d_model.py` |
| `building_styles.json` | Building colours sampled from site photos | by hand |
| `config.json` | Viewer settings and closure limits | by hand |
| `telescope_state.json`, `weather_state.json`, `alerts_state.json` | Current state, polled by the viewer | mjo_feeds `weather_nodes.py`, `telescopes.py`, `alerts.py` |
| `landscape/ring_*`, `landscape/landscape.json` | Terrain rings around the summit model: Mt John, the Mackenzie Basin and the Southern Alps (heights with Earth curvature, colour-matched textures) | `site_map/build_landscape.py` |
| `landscape/lights.json` | Town lights at real building positions, shown at night | `site_map/build_town_lights.py` |
| `landscape/place_labels.json` | Place names, Māori name first (Place names toggle) | `site_map/build_place_labels.py` |
| `sky/stars.json`, `sky/milkyway.jpg` | Bright stars and the Milky Way for the night sky | `site_map/build_sky.py` |
| `sky/moon.jpg` | Lunar surface map for the Moon (drawn at its true angular size) | NASA SVS CGI Moon Kit |
| `clouds/` | Cloud layers: the all-sky camera's cloud opacity at the cloud height and the Himawari-9 regional cloud, live (`cloud_state.json`, `regional_state.json`) and per night for replay (`nights/<date>/index.json`) | `allskycloud` development scripts `export_cloud_layer.py`, `export_regional_layer.py`, `export_cloud_night.py` |
| `sky/skyglow.png`, `sky/skyglow.json` | Artificial sky glow over Mt John from the region's lights (NASA Black Marble VIIRS night lights within 250 km, physics model), drawn at night | `site_map/build_skyglow.py` |
| `logo/emblem_loading.svg` | Loading-screen emblem: Mt John's real silhouette with its four domes, and the southern sky (Crux, the Pointers, Canopus, Achernar, the Magellanic Clouds) turning about the south celestial pole | `site_map/build_logo.py` |
| `history_mock/` | Replay history, one JSON-lines file per UTC day and kind, listed in `index.json` | `site_map/feeds/make_mock_history.py` |

All links between files are relative.

## Data credits

Terrain (LiDAR DEM and DSM), aerial photos and near-infrared aerial photos: [LINZ](https://data.linz.govt.nz/), CC BY 4.0. Moon map: NASA Scientific Visualization Studio, [CGI Moon Kit](https://svs.gsfc.nasa.gov/4720) (LRO LROC colour). Regional cloud: NOAA Himawari-9 Level 2 cloud height product (NOAA Open Data Dissemination); cloud heights also use GFS winds from [Open-Meteo](https://open-meteo.com/) (CC BY 4.0). All-sky camera: Ōtehīwai Mt John Observatory. Building footprints: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, ODbL. Weather: MJO weather node1, University of Canterbury.
