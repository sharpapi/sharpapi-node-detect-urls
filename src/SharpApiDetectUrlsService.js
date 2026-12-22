const { SharpApiCoreService } = require('@sharpapi/sharpapi-node-core');
const { name, version } = require('../package.json');

const SUNSET_DATE = '2027-06-16';
let deprecationWarned = false;

function warnDeprecated() {
  if (deprecationWarned) return;
  deprecationWarned = true;
  console.warn(`[${name}] This SharpAPI endpoint is deprecated and stops working on ${SUNSET_DATE}.`);
}

/**
 * Service for detecting URLs in text using SharpAPI.com
 */
class SharpApiDetectUrlsService extends SharpApiCoreService {
  /**
   * Creates a new SharpApiDetectUrlsService instance
   * @param {string} apiKey - Your SharpAPI API key
   * @param {string} [apiBaseUrl='https://sharpapi.com/api/v1'] - API base URL
   */
  constructor(apiKey, apiBaseUrl = 'https://sharpapi.com/api/v1') {
    super(apiKey, apiBaseUrl, `${name}/${version}`);
  }

  /**
   * Parses the provided text for any possible URLs. Might come in handy in case of processing and validating
   * big chunks of data against URLs or if you want to detect URLs in places where they're not supposed to be.
   *
   * @param {string} text
   * @returns {Promise<string>} - The status URL.
   * @deprecated The endpoint stops working on 2027-06-16.
   */
  async detectUrls(text) {
    warnDeprecated();
    const data = { content: text };
    const response = await this.makeRequest('POST', '/content/detect_urls', data);
    return this.parseStatusUrl(response);
  }
}

module.exports = { SharpApiDetectUrlsService };