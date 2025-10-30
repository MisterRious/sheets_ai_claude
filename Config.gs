/**
 * Configuration management for AI API keys
 */

/**
 * Get API configuration for a provider
 * @private
 */
function getAPIConfig_(provider) {
  var userProperties = PropertiesService.getUserProperties();
  var apiKey = userProperties.getProperty(provider.toUpperCase() + '_API_KEY');

  return {
    apiKey: apiKey
  };
}

/**
 * Save API key for a provider
 */
function saveAPIKey(provider, apiKey) {
  var userProperties = PropertiesService.getUserProperties();
  userProperties.setProperty(provider.toUpperCase() + '_API_KEY', apiKey);
  return 'API key saved for ' + provider;
}

/**
 * Get all configured API keys (masked)
 */
function getConfiguredKeys() {
  var userProperties = PropertiesService.getUserProperties();
  var providers = ['OPENAI', 'ANTHROPIC', 'DEEPSEEK', 'GOOGLE', 'MISTRAL', 'PERPLEXITY', 'QWEN'];
  var config = {};

  providers.forEach(function(provider) {
    var key = userProperties.getProperty(provider + '_API_KEY');
    if (key) {
      // Mask the key for display
      config[provider] = key.substring(0, 8) + '...' + key.substring(key.length - 4);
    } else {
      config[provider] = null;
    }
  });

  return config;
}

/**
 * Delete API key for a provider
 */
function deleteAPIKey(provider) {
  var userProperties = PropertiesService.getUserProperties();
  userProperties.deleteProperty(provider.toUpperCase() + '_API_KEY');
  return 'API key deleted for ' + provider;
}

/**
 * Delete all API keys
 */
function deleteAllAPIKeys() {
  var userProperties = PropertiesService.getUserProperties();
  var providers = ['OPENAI', 'ANTHROPIC', 'DEEPSEEK', 'GOOGLE', 'MISTRAL', 'PERPLEXITY', 'QWEN'];

  providers.forEach(function(provider) {
    userProperties.deleteProperty(provider + '_API_KEY');
  });

  return 'All API keys deleted';
}
