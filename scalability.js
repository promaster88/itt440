import http from 'k6/http';
import { check, sleep } from 'k6';

const BASE_URL = 'https://sooka.my';

export const options = {
  stages: [
    { duration: '2m', target: 30 }, // Ramp up to 30 users
    { duration: '5m', target: 30 }, // Hold steady at 30 users
    { duration: '2m', target: 0 },  // Ramp down to 0
  ],
  thresholds: {
    http_req_duration: ['p(95)<2000'], // 95% of requests must be under 2s
    http_req_failed: ['rate<0.01'],   // Error rate < 1%
  },
};

export default function () {
  const res = http.get(BASE_URL);

  check(res, {
    'status is 200': (r) => r.status === 200,
    'response time < 2s': (r) => r.timings.duration < 2000,
  });

  sleep(1);
}