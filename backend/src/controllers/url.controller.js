const Url = require("../models/url");
const generateCode = require("../utils/generateCode");
const validUrl = require("valid-url");

exports.shortenUrl = async (req, res) => {
  let { longUrl } = req.body;

  if (!longUrl) {
    return res.status(400).json({ message: "URL is required" });
  }

  if (!longUrl.startsWith("http://") && !longUrl.startsWith("https://")) {
    longUrl = "https://" + longUrl;
  }

  if (!validUrl.isUri(longUrl)) {
    return res.status(400).json({ message: "Invalid URL" });
  }
  let shortCode;
  let exists = true;

  while (exists) {
    shortCode = generateCode();
    exists = await Url.findOne({ shortCode });
  }

  const newUrl = await Url.create({
    longUrl,
    shortCode,
  });

  res.status(201).json({
    shortUrl: `${process.env.BASE_URL}/${shortCode}`,
  });
};

exports.redirectUrl = async (req, res) => {
  const { shortCode } = req.params;

  const url = await Url.findOne({ shortCode });

  if (!url) {
    return res.status(404).json({ message: "URL not found" });
  }

  url.clicks += 1;
  await url.save();

  res.redirect(url.longUrl);
};
