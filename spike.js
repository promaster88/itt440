import http from 'k6/http';
import { check, sleep } from 'k6';

const BASE_URL = 'https://sooka.my';

export const options = {
  stages: [
    { duration: '10s', target: 0 },    // Ready...
    { duration: '1m', target: 150 },   // SPIKE! Jump to 150 users instantly
    { duration: '10s', target: 0 },    // Drop
  ],
  thresholds: {
    http_req_duration: ['p(95)<5000'], // Spikes cause lag, so 5s is acceptable
    http_req_failed: ['rate<0.10'],    // Up to 10% errors allowed during spike
  },
};

export default function () {
  const res = http.get(BASE_URL);

  check(res, {
    'status is 200': (r) => r.status === 200,
  });

  sleep(1);
}