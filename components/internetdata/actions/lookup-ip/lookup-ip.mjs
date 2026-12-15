import internetdata from "../../internetdata.app.mjs";

export default {
  key: "internetdata-lookup-ip",
  name: "Lookup IP",
  description: "Look up an IP address: its location, network and ASN, and whether it's on Tor or a privacy relay. A free key, with no card, answers these; a paid plan adds the VPN, proxy and hosting flags, the company and the abuse contact. [See the documentation](https://docs.internetdata.io/api/lookup/lookupIp)",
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
    ip: {
      type: "string",
      label: "IP Address",
      description: "The IPv4 or IPv6 address to look up, e.g. `45.83.91.1` or `2001:4860:4860::8888`",
    },
  },
  async run({ $ }) {
    const response = await this.internetdata.lookupIp({
      $,
      ip: this.ip,
    });
    if (response.is_bogon) {
      $.export("$summary", `${response.ip}: a private or reserved address, so nothing to check`);
      return response;
    }
    const kinds = [
      "tor",
      "relay",
      "vpn",
      "hosting",
      "bot",
    ];
    const found = kinds.filter((kind) => response[`is_${kind}`] === true);
    // A flag the plan doesn't answer is left out, which is no negative result.
    const unchecked = kinds.filter((kind) => typeof response[`is_${kind}`] !== "boolean");
    const where = [
      response.location?.country,
      response.asn?.asn && `AS${response.asn.asn}`,
    ].filter(Boolean).join(", ");
    const flags = found.length
      ? found.join(", ")
      : "nothing flagged";
    const note = unchecked.length
      ? ` (not checked: ${unchecked.join(", ")})`
      : "";
    $.export("$summary", `${response.ip}${where && ` (${where})`}: ${flags}${note}`);
    return response;
  },
};
