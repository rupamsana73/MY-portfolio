const { timingSafeEqual } = require("node:crypto");

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  const end = status => res.status(status).end();
  if (req.method !== "POST") return end(405);
  const secret = process.env.TUTORSETU_RELAY_TOKEN || "";
  const key = req.headers["x-tutorsetu-key"];
  const valid = s => typeof s === "string" && /^[a-f0-9]{64}$/.test(s);
  if (!valid(secret) || !valid(key) ||
      !timingSafeEqual(Buffer.from(secret), Buffer.from(key))) return end(401);

  const {kind, to, path} = req.body || {};
  const apiKey = process.env.BREVO_API_KEY || process.env.portfolio;
  const email = process.env.BREVO_SENDER_EMAIL;
  if (!apiKey || !email) return end(503);
  if (kind === "health") {
    try {
      const check = await fetch("https://api.brevo.com/v3/account", {
        headers: {"api-key": apiKey.trim()}, redirect: "error", signal: AbortSignal.timeout(4500),
      });
      if (check.ok) return end(204);
      const error = await check.json().catch(() => ({}));
      const ip = String(error.message || "").match(/(?:[0-9]{1,3}\.){3}[0-9]{1,3}/);
      return res.status(503).json({status: check.status, blockedIP: ip?.[0]});
    } catch {
      return end(503);
    }
  }
  if (typeof to !== "string" || to.length > 254 ||
      !/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(to)) return end(400);
  const origin = "https://tutorsetu-v2.vercel.app";
  let subject, textContent;
  if (kind === "test" && to === "rupamsana73@gmail.com") {
    subject = "TutorSetu delivery check";
    textContent = "TutorSetu successfully reached the email service. No action is required.";
  } else if (kind === "notice") {
    subject = "New TutorSetu notification";
    textContent = "Sign in to view your update at " + origin + "/";
  } else {
    if (typeof path !== "string" ||
        !/^\/(verify-email|reset-password)\/[A-Za-z0-9_-]{1,64}\/[a-z0-9]{1,12}-[0-9a-f]{32}\/$/.test(path)) return end(400);
    if (kind === "verify" && path.startsWith("/verify-email/")) {
      subject = "Verify your TutorSetu email";
    } else if (kind === "reset" && path.startsWith("/reset-password/")) {
      subject = "Reset your TutorSetu password";
    } else return end(400);
    textContent = subject + " using this link:\n\n" + origin + path +
      "\n\nIf you didn't request this, ignore this message. Never share this link.";
  }
  try {
    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST", redirect: "error", signal: AbortSignal.timeout(9000),
      headers: {"api-key": apiKey.trim(), "Content-Type": "application/json"},
      body: JSON.stringify({sender: {name: "TutorSetu", email: email.trim()},
        to: [{email: to}], subject, textContent}),
    });
    if (response.status === 201) return end(204);
    if (kind === "test") {
      const error = await response.json().catch(() => ({}));
      const reason = /ip address|unrecognised ip|unauthorized ip/i.test(error.message || "") ?
        "restricted_ip" : /^[a-z_]{1,40}$/.test(error.code || "") ? error.code : "unknown";
      return res.status(502).json({status: response.status, reason});
    }
    return end(502);
  } catch {
    return end(503);
  }
};
