const BESAM_RECIPIENTS = "Besamlogistics26@gmail.com,Besamlogistics22@gmail.com";
const BESAM_SERVICES = [
  "Civil Works & Earthmoving",
  "Supply of Building Materials",
  "Logistics & Transportation",
  "Specialized Building & Finishing",
  "Something else"
];

function authorizeEmailSending() {
  MailApp.getRemainingDailyQuota();
}

function doPost(e) {
  const params = e && e.parameter ? e.parameter : {};
  const name = String(params.name || "").trim();
  const email = String(params.email || "").trim();
  const service = String(params.service || "").trim();
  const message = String(params.message || "").trim();

  if (String(params.website || "").trim()) {
    return resultPage(false);
  }

  if (
    !name ||
    name.length > 100 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.length > 254 ||
    !BESAM_SERVICES.includes(service) ||
    !message ||
    message.length > 5000
  ) {
    return resultPage(false);
  }

  const emailHash = Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    email.toLowerCase(),
    Utilities.Charset.UTF_8
  ).map((byte) => ("0" + (byte & 255).toString(16)).slice(-2)).join("");
  const cache = CacheService.getScriptCache();
  const rateLimitKey = "enquiry-" + emailHash;
  const lock = LockService.getScriptLock();

  if (!lock.tryLock(5000)) {
    return resultPage(false);
  }

  try {
    if (cache.get(rateLimitKey)) {
      return resultPage(false);
    }

    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Service: ${service}`,
      "",
      "Project details:",
      message
    ].join("\n");

    MailApp.sendEmail(BESAM_RECIPIENTS, `Website enquiry: ${service}`, body, {
      name: "Besam Logistics Website",
      replyTo: email
    });
    cache.put(rateLimitKey, "sent", 60);
    return resultPage(true);
  } catch (error) {
    console.error("Besam enquiry email failed: " + error.message);
    return resultPage(false);
  } finally {
    lock.releaseLock();
  }
}

function resultPage(success) {
  const heading = success ? "Enquiry sent" : "Enquiry not sent";
  const message = success
    ? "Google accepted your enquiry for delivery to both Besam email addresses."
    : "We could not send your enquiry. Please try again or contact Besam by phone or WhatsApp.";
  const color = success ? "#641044" : "#b42318";
  const html = `<!doctype html>
    <html lang="en">
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>${heading} | Besam Logistics</title>
        <style>
          body{margin:0;padding:32px;background:#fcfaf8;color:#271d26;font:16px Arial,sans-serif}
          main{max-width:560px;margin:10vh auto;padding:36px;background:#fff;border-top:5px solid ${color}}
          h1{margin:0 0 16px;color:${color};font-size:28px}
          p{line-height:1.6}
          a{color:#641044;font-weight:700}
        </style>
      </head>
      <body>
        <main>
          <h1>${heading}</h1>
          <p>${message}</p>
          <p>You may close this tab and return to the Besam Logistics website.</p>
          <p><a href="https://wa.me/254721567157">Contact Besam on WhatsApp</a></p>
        </main>
      </body>
    </html>`;

  return HtmlService.createHtmlOutput(html).setTitle(heading + " | Besam Logistics");
}
