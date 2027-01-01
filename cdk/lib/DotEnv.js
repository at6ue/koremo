// @ts-check

require("dotenv").config();

const {
  APPLICATION_ID,
  APPLICATION_SECRET,
  HOSTED_ZONE_ID,
  ZONE_NAME,
  API_SUBDOMAIN,
  BUCKET_SUBDOMAIN,
} = process.env;

if (
  typeof APPLICATION_ID !== "string" ||
  typeof APPLICATION_SECRET !== "string" ||
  typeof HOSTED_ZONE_ID !== "string" ||
  typeof ZONE_NAME !== "string" ||
  typeof API_SUBDOMAIN !== "string" ||
  typeof BUCKET_SUBDOMAIN !== "string"
) {
  throw new Error("Missing environment variables");
}

const DotEnv = {
  APPLICATION_ID,
  APPLICATION_SECRET,
  HOSTED_ZONE_ID,
  ZONE_NAME,
  API_SUBDOMAIN,
  BUCKET_SUBDOMAIN,
};

module.exports = { DotEnv };
