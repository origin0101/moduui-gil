// Public map configuration only; all Seoul credentials belong on the server.
for (const name of ['osm_secret_api_key', 'osm_custom_tile_url']) {
  localStorage.removeItem(name);
}
const ConfigManager = {
  getResolvedTileUrl() { return 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'; },
  getAttribution() { return '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a> contributors'; },
  getDefaultCenter() { return [37.4950, 127.0150]; },
  getDefaultZoom() { return 13; }
};
