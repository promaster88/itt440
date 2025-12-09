import http from 'k6/http';
import { check, sleep } from 'k6';

const BASE_URL = 'https://sooka.my';

export const options = {
  stages: [
    { duration: '2m', target: 50 },  // Ramp to 50
    { duration: '2m', target: 100 }, // Push to 100 (Stress point)
    { duration: '2m', target: 150 }, // Push to 150 (Breaking point?)
    { duration: '2m', target: 0 },   // Recovery
  ],
  thresholds: {
    http_req_duration: ['p(95)<5000'], // We allow slower times (5s) under stress
    http_req_failed: ['rate<0.05'],    // Allow 5% errors before failing
  },
};

export default function () {
  const res = http.get(BASE_URL);

  check(res, {
    'status is 200': (r) => r.status === 200,
  });

  sleep(1);
}