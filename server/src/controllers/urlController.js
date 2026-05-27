import Url from "../models/Url.js";
import generateShortCode from "../utils/generateShortCode.js";
import validateUrl from "../utils/validateUrl.js";

const createUniqueShortCode = async () => {
  let shortCode = generateShortCode();
  let existingUrl = await Url.findOne({ shortCode });

  while (existingUrl) {
    shortCode = generateShortCode();
    existingUrl = await Url.findOne({ shortCode });
  }

  return shortCode;
};

export const shortenUrl = async (req, res, next) => {
  try {
    const { url } = req.body;

    if (!url || typeof url !== "string" || !url.trim()) {
      return res.status(400).json({
        success: false,
        message: "URL is required.",
      });
    }

    const trimmedUrl = url.trim();

    if (!validateUrl(trimmedUrl)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid URL starting with http:// or https://.",
      });
    }

    const shortCode = await createUniqueShortCode();

    const savedUrl = await Url.create({
      originalUrl: trimmedUrl,
      shortCode,
    });

    const baseUrl = process.env.BASE_URL || `${req.protocol}://${req.get("host")}`;

    return res.status(201).json({
      success: true,
      shortCode: savedUrl.shortCode,
      shortUrl: `${baseUrl}/${savedUrl.shortCode}`,
    });
  } catch (error) {
    next(error);
  }
};

export const redirectToOriginalUrl = async (req, res, next) => {
  try {
    const { code } = req.params;
    const urlRecord = await Url.findOne({ shortCode: code });

    if (!urlRecord) {
      return res.status(404).json({
        success: false,
        message: "Short URL not found.",
      });
    }

    return res.redirect(302, urlRecord.originalUrl);
  } catch (error) {
    next(error);
  }
};
