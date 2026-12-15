import { ConfigurationError } from "@pipedream/platform";
import internetdata from "../../internetdata.app.mjs";
import constants from "../../common/constants.mjs";

export default {
  key: "internetdata-lookup-ips",
  name: "Lookup IPs",
  description: "Look up as many as 1,000 IP addresses in one call, each answered as Lookup IP would be. More than one address in a call needs a paid plan. [See the documentation](https://docs.internetdata.io/api/lookup/lookupBatch)",
  version: "0.0.1",
  type: "action",
  ai: "optimized",
  annotations: {
    destructiveHint: false,
    openWorldHint: true,
    readOnlyHint: true,
  },
  props: {
    internetdata,
    ips: {
      type: "string[]",
      label: "IP Addresses",
      description: "The IPv4 or IPv6 addresses to look up, up to 1,000",
    },
  },
  async run({ $ }) {
    const ips = [
      ...new Set((this.ips ?? []).map((ip) => String(ip).trim())
        .filter((ip) => ip !== "")),
    ];
    if (!ips.length) {
      throw new ConfigurationError("Give at least one IP address.");
    }
    if (ips.length > constants.MAX_BATCH) {
      throw new ConfigurationError(`Lookup IPs takes at most ${constants.MAX_BATCH} addresses in one call; ${ips.length} were given.`);
    }
    const response = await this.internetdata.lookupIps({
      $,
      ips,
    });
    $.export("$summary", `Looked up ${response.results.length} of ${ips.length} address${ips.length === 1
      ? ""
      : "es"}${response.errors.length
      ? `, ${response.errors.length} refused`
      : ""}`);
    return response;
  },
};
