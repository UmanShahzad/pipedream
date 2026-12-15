import internetdata from "../../internetdata.app.mjs";

export default {
  key: "internetdata-lookup-domain",
  name: "Lookup Domain",
  description: "Look up a domain: whether it's registered and which DNS record types it has on a free key, with no card; a paid plan adds the records themselves and more. [See the documentation](https://docs.internetdata.io/api/lookup/lookupDomain)",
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
    domain: {
      type: "string",
      label: "Domain",
      description: "The domain to look up, e.g. `github.com`",
    },
  },
  async run({ $ }) {
    const response = await this.internetdata.lookupDomain({
      $,
      domain: this.domain,
    });
    const types = [
      "a",
      "aaaa",
      "mx",
      "ns",
      "cname",
    ].filter((type) => response[`has_${type}`] === true);
    $.export("$summary", `${response.domain}: ${response.is_registered
      ? "registered"
      : "not registered"}${types.length
      ? `, records ${types.join(", ").toUpperCase()}`
      : ""}`);
    return response;
  },
};
