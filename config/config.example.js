const config = {
 address: "localhost", port: 8080, language: "en", locale: "en-GB", timeFormat: 24, units: "metric",
 modules: [
  {module: "clock", position: "top_left"},
  {module: "calendar", header: "Upcoming events", position: "top_left", config: {maximumEntries: 6, maximumNumberOfDays: 1, timeFormat: "absolute", calendars: [{symbol: "calendar", url: "REPLACE_WITH_PRIVATE_ICAL_URL"}]}},
  {module: "MMM-MirrorData", position: "top_right", config: {kind: "weather"}},
  {module: "MMM-MirrorData", position: "middle_center", config: {kind: "quote"}},
  {module: "MMM-MirrorData", position: "bottom_left", config: {kind: "stocks"}},
  {module: "newsfeed", position: "bottom_left", config: {feeds: [{title: "BBC News", url: "https://feeds.bbci.co.uk/news/rss.xml"}], showSourceTitle: false, showPublishDate: false}},
  {module: "MMM-OmaghMap", position: "bottom_left"},
  {module: "MMM-MirrorData", position: "bottom_right", config: {kind: "spotify"}},
  {module: "MMM-MirrorData", position: "bottom_right", config: {kind: "forecast"}}
 ]
};
if (typeof module !== "undefined") module.exports = config;
