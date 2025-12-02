import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/latest/dist/bundle.js";
import { textSummary } from "https://jslib.k6.io/k6-summary/0.0.1/index.js";
import http from "k6/http";
import { check } from "k6";
import { Trend, Rate } from "k6/metrics";

export const getContactsDuration = new Trend("get_contacts", true);
export const RateContentOK = new Rate("contentOK");

export const options = {
  thresholds: {
    http_req_failed: ["rate<0.25"],
    http_req_duration: ["p(90)<6800"],
    get_contacts: ["p(99)<500"],
    contentOK: ["rate>0.95"],
  },
  stages: [
    { duration: "50s", target: 7 },
    { duration: "50s", target: 29 },
    { duration: "50s", target: 50 },
    { duration: "60s", target: 92 },
  ],
};

export default function () {
  const baseUrl = "https://api.imgflip.com/get_memes";

  const res = http.get(baseUrl);

  getContactsDuration.add(res.timings.duration);
  RateContentOK.add(res.status === 200);
}
