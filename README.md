# Service traffic monitor

[Live dashboard](https://cojboi.github.io/realtime-analytics/) · [Stream calculations](stream.js) · [Tests](stream.test.mjs)

Watch a reproducible stream of synthetic requests. Compare Web, Mobile and Partner channels over a sliding 30- or 60-second window. No customer data or external analytics service is used.

## Try the dashboard

Toggle Traffic spike and let the clock run for ten seconds. Watch the request peaks, error rate and latency. Pause to inspect individual channels. Reset replays the same seed while keeping the selected filters.

## Local setup

Use Node 24 to run the tests and any local HTTP server for the interface.

```sh
node --test stream.test.mjs
python3 -m http.server 8080 --bind 127.0.0.1
```

Open http://127.0.0.1:8080. The page imports JavaScript modules over HTTP.

## Measurement details

The simulation begins with 60 seconds of history. Each tick adds one simulated second and expires older events. The chart rescales to the current peak. Throughput is count divided by window length. Error rate is failed requests divided by requests. P95 is the observation at rank ceil(0.95 × count), including failures. An empty window has no latency.

The dashboard buffers only the last minute and recomputes the percentile from sorted observations. This keeps the example inspectable. Higher-volume telemetry would need incremental aggregation or a quantile sketch.
