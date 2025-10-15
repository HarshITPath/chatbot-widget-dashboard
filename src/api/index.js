import { METHODS } from "../utils/constants";
import client from "./client";

export const api = {
  dashboard: {
    get: ({ params, ...configs }) =>
      client({
        url: "/sessions",
        method: METHODS.GET,
        params,
        ...configs,
      }),
  },
};
