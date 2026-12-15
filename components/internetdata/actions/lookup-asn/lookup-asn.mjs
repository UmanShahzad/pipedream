import internetdata from "../../internetdata.app.mjs";

export default {
  key: "internetdata-lookup-asn",
  name: "Lookup ASN",
  description: "Look up an autonomous system: its name, country, registry, allocation date and domain on a free key, with no card; a paid plan adds its prefixes, peers, upstreams and the domains it hosts. [See the documentation](https://docs.internetdata.io/api/lookup/lookupAsn)",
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
    asn: {
      type: "string",
      label: "AS Number",
      description: "The AS number to look up, with or without `AS`, e.g. `AS15169` or `15169`",
    },
  },
  async run({ $ }) {
    const response = await this.internetdata.lookupAsn({
      $,
      asn: this.asn,
    });
    $.export("$summary", `AS${response.asn}: ${response.name || "unknown"}${response.country
      ? ` (${response.country})`
      : ""}`);
    return response;
  },
};
