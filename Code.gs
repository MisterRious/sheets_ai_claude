/**
 * Google Sheets AI Functions
 * Custom functions to use various AI models in Google Sheets
 */

/**
 * Call OpenAI's ChatGPT model
 * @param {string} prompt The prompt to send to ChatGPT
 * @param {string} model Optional: Model version (default: "gpt-4o")
 * @param {boolean} enableWebSearch Optional: Enable web search (default: false)
 * @return {string} The AI response
 * @customfunction
 */
function CHATGPT(prompt, model, enableWebSearch) {
  model = model || "gpt-4o";
  enableWebSearch = enableWebSearch || false;

  return callAI_("openai", prompt, model, enableWebSearch);
}

/**
 * Call Anthropic's Claude model
 * @param {string} prompt The prompt to send to Claude
 * @param {string} model Optional: Model version (default: "claude-3-5-sonnet-20241022")
 * @param {boolean} enableWebSearch Optional: Enable web search (default: false)
 * @return {string} The AI response
 * @customfunction
 */
function CLAUDE(prompt, model, enableWebSearch) {
  model = model || "claude-3-5-sonnet-20241022";
  enableWebSearch = enableWebSearch || false;

  return callAI_("anthropic", prompt, model, enableWebSearch);
}

/**
 * Call DeepSeek model
 * @param {string} prompt The prompt to send to DeepSeek
 * @param {string} model Optional: Model version (default: "deepseek-chat")
 * @param {boolean} enableWebSearch Optional: Enable web search (default: false)
 * @return {string} The AI response
 * @customfunction
 */
function DEEPSEEK(prompt, model, enableWebSearch) {
  model = model || "deepseek-chat";
  enableWebSearch = enableWebSearch || false;

  return callAI_("deepseek", prompt, model, enableWebSearch);
}

/**
 * Call Google's Gemini model
 * @param {string} prompt The prompt to send to Gemini
 * @param {string} model Optional: Model version (default: "gemini-2.0-flash-exp")
 * @param {boolean} enableWebSearch Optional: Enable web search (default: false)
 * @return {string} The AI response
 * @customfunction
 */
function GEMINI(prompt, model, enableWebSearch) {
  model = model || "gemini-2.0-flash-exp";
  enableWebSearch = enableWebSearch || false;

  return callAI_("google", prompt, model, enableWebSearch);
}

/**
 * Call Mistral AI model
 * @param {string} prompt The prompt to send to Mistral
 * @param {string} model Optional: Model version (default: "mistral-large-latest")
 * @param {boolean} enableWebSearch Optional: Enable web search (default: false)
 * @return {string} The AI response
 * @customfunction
 */
function MISTRAL(prompt, model, enableWebSearch) {
  model = model || "mistral-large-latest";
  enableWebSearch = enableWebSearch || false;

  return callAI_("mistral", prompt, model, enableWebSearch);
}

/**
 * Call Perplexity AI model
 * @param {string} prompt The prompt to send to Perplexity
 * @param {string} model Optional: Model version (default: "llama-3.1-sonar-large-128k-online")
 * @param {boolean} enableWebSearch Optional: Enable web search (default: false)
 * @return {string} The AI response
 * @customfunction
 */
function PERPLEXITY(prompt, model, enableWebSearch) {
  model = model || "llama-3.1-sonar-large-128k-online";
  enableWebSearch = enableWebSearch || false;

  return callAI_("perplexity", prompt, model, enableWebSearch);
}

/**
 * Call Qwen model
 * @param {string} prompt The prompt to send to Qwen
 * @param {string} model Optional: Model version (default: "qwen-max")
 * @param {boolean} enableWebSearch Optional: Enable web search (default: false)
 * @return {string} The AI response
 * @customfunction
 */
function QWEN(prompt, model, enableWebSearch) {
  model = model || "qwen-max";
  enableWebSearch = enableWebSearch || false;

  return callAI_("qwen", prompt, model, enableWebSearch);
}

/**
 * Main function to call AI APIs
 * @private
 */
function callAI_(provider, prompt, model, enableWebSearch) {
  try {
    // Validate inputs
    if (!prompt || prompt.toString().trim() === "") {
      return "ERROR: Prompt cannot be empty";
    }

    // Process cell references in prompt (e.g., {{A1}} or {{A1:B5}})
    var processedPrompt = processCellReferences_(prompt);

    // Get API configuration
    var config = getAPIConfig_(provider);
    if (!config.apiKey) {
      return "ERROR: API key not configured for " + provider + ". Run the 'Configure API Keys' menu option.";
    }

    // Build request based on provider
    var response;
    switch(provider) {
      case "openai":
        response = callOpenAI_(config, processedPrompt, model, enableWebSearch);
        break;
      case "anthropic":
        response = callAnthropic_(config, processedPrompt, model, enableWebSearch);
        break;
      case "deepseek":
        response = callDeepSeek_(config, processedPrompt, model, enableWebSearch);
        break;
      case "google":
        response = callGemini_(config, processedPrompt, model, enableWebSearch);
        break;
      case "mistral":
        response = callMistral_(config, processedPrompt, model, enableWebSearch);
        break;
      case "perplexity":
        response = callPerplexity_(config, processedPrompt, model, enableWebSearch);
        break;
      case "qwen":
        response = callQwen_(config, processedPrompt, model, enableWebSearch);
        break;
      default:
        return "ERROR: Unknown provider: " + provider;
    }

    return response;

  } catch (error) {
    return "ERROR: " + error.toString();
  }
}

/**
 * Process cell references in the prompt
 * Replaces {{A1}} or {{A1:B5}} with actual cell values
 * @private
 */
function processCellReferences_(prompt) {
  var promptStr = prompt.toString();
  var regex = /\{\{([A-Z]+[0-9]+(?::[A-Z]+[0-9]+)?)\}\}/g;

  var match;
  while ((match = regex.exec(promptStr)) !== null) {
    var cellRef = match[1];
    try {
      var sheet = SpreadsheetApp.getActiveSheet();
      var range = sheet.getRange(cellRef);
      var values = range.getValues();

      // Flatten and join the values
      var cellContent = values.map(function(row) {
        return row.join(", ");
      }).join("\n");

      promptStr = promptStr.replace(match[0], cellContent);
    } catch (e) {
      // If cell reference is invalid, leave it as is
      Logger.log("Invalid cell reference: " + cellRef);
    }
  }

  return promptStr;
}

/**
 * Call OpenAI API
 * @private
 */
function callOpenAI_(config, prompt, model, enableWebSearch) {
  var url = "https://api.openai.com/v1/chat/completions";

  var payload = {
    model: model,
    messages: [
      {
        role: "user",
        content: prompt
      }
    ],
    temperature: 0.7
  };

  var options = {
    method: "post",
    contentType: "application/json",
    headers: {
      "Authorization": "Bearer " + config.apiKey
    },
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  };

  var response = UrlFetchApp.fetch(url, options);
  var json = JSON.parse(response.getContentText());

  if (json.error) {
    throw new Error(json.error.message || JSON.stringify(json.error));
  }

  return json.choices[0].message.content;
}

/**
 * Call Anthropic API
 * @private
 */
function callAnthropic_(config, prompt, model, enableWebSearch) {
  var url = "https://api.anthropic.com/v1/messages";

  var payload = {
    model: model,
    max_tokens: 4096,
    messages: [
      {
        role: "user",
        content: prompt
      }
    ]
  };

  var options = {
    method: "post",
    contentType: "application/json",
    headers: {
      "x-api-key": config.apiKey,
      "anthropic-version": "2023-06-01"
    },
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  };

  var response = UrlFetchApp.fetch(url, options);
  var json = JSON.parse(response.getContentText());

  if (json.error) {
    throw new Error(json.error.message || JSON.stringify(json.error));
  }

  return json.content[0].text;
}

/**
 * Call DeepSeek API (OpenAI-compatible)
 * @private
 */
function callDeepSeek_(config, prompt, model, enableWebSearch) {
  var url = "https://api.deepseek.com/v1/chat/completions";

  var payload = {
    model: model,
    messages: [
      {
        role: "user",
        content: prompt
      }
    ],
    temperature: 0.7
  };

  var options = {
    method: "post",
    contentType: "application/json",
    headers: {
      "Authorization": "Bearer " + config.apiKey
    },
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  };

  var response = UrlFetchApp.fetch(url, options);
  var json = JSON.parse(response.getContentText());

  if (json.error) {
    throw new Error(json.error.message || JSON.stringify(json.error));
  }

  return json.choices[0].message.content;
}

/**
 * Call Google Gemini API
 * @private
 */
function callGemini_(config, prompt, model, enableWebSearch) {
  var url = "https://generativelanguage.googleapis.com/v1beta/models/" + model + ":generateContent?key=" + config.apiKey;

  var payload = {
    contents: [
      {
        parts: [
          {
            text: prompt
          }
        ]
      }
    ],
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 8192
    }
  };

  // Enable web search if requested
  if (enableWebSearch) {
    payload.tools = [
      {
        googleSearchRetrieval: {}
      }
    ];
  }

  var options = {
    method: "post",
    contentType: "application/json",
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  };

  var response = UrlFetchApp.fetch(url, options);
  var json = JSON.parse(response.getContentText());

  if (json.error) {
    throw new Error(json.error.message || JSON.stringify(json.error));
  }

  return json.candidates[0].content.parts[0].text;
}

/**
 * Call Mistral API
 * @private
 */
function callMistral_(config, prompt, model, enableWebSearch) {
  var url = "https://api.mistral.ai/v1/chat/completions";

  var payload = {
    model: model,
    messages: [
      {
        role: "user",
        content: prompt
      }
    ],
    temperature: 0.7
  };

  var options = {
    method: "post",
    contentType: "application/json",
    headers: {
      "Authorization": "Bearer " + config.apiKey
    },
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  };

  var response = UrlFetchApp.fetch(url, options);
  var json = JSON.parse(response.getContentText());

  if (json.error) {
    throw new Error(json.error.message || JSON.stringify(json.error));
  }

  return json.choices[0].message.content;
}

/**
 * Call Perplexity API
 * @private
 */
function callPerplexity_(config, prompt, model, enableWebSearch) {
  var url = "https://api.perplexity.ai/chat/completions";

  var payload = {
    model: model,
    messages: [
      {
        role: "user",
        content: prompt
      }
    ]
  };

  var options = {
    method: "post",
    contentType: "application/json",
    headers: {
      "Authorization": "Bearer " + config.apiKey
    },
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  };

  var response = UrlFetchApp.fetch(url, options);
  var json = JSON.parse(response.getContentText());

  if (json.error) {
    throw new Error(json.error.message || JSON.stringify(json.error));
  }

  return json.choices[0].message.content;
}

/**
 * Call Qwen API (OpenAI-compatible via DashScope)
 * @private
 */
function callQwen_(config, prompt, model, enableWebSearch) {
  var url = "https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions";

  var payload = {
    model: model,
    messages: [
      {
        role: "user",
        content: prompt
      }
    ]
  };

  // Enable web search if requested
  if (enableWebSearch) {
    payload.tools = [
      {
        type: "web_search"
      }
    ];
  }

  var options = {
    method: "post",
    contentType: "application/json",
    headers: {
      "Authorization": "Bearer " + config.apiKey
    },
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  };

  var response = UrlFetchApp.fetch(url, options);
  var json = JSON.parse(response.getContentText());

  if (json.error) {
    throw new Error(json.error.message || JSON.stringify(json.error));
  }

  return json.choices[0].message.content;
}

/**
 * Add menu to Google Sheets
 */
function onOpen() {
  var ui = SpreadsheetApp.getUi();
  ui.createMenu('AI Models')
    .addItem('Configure API Keys', 'showConfigDialog')
    .addItem('Help', 'showHelp')
    .addToUi();
}

/**
 * Show configuration dialog
 */
function showConfigDialog() {
  var html = HtmlService.createHtmlOutputFromFile('ConfigDialog')
    .setWidth(500)
    .setHeight(600);
  SpreadsheetApp.getUi().showModalDialog(html, 'Configure AI API Keys');
}

/**
 * Show help dialog
 */
function showHelp() {
  var html = HtmlService.createHtmlOutput(
    '<h2>AI Models for Google Sheets</h2>' +
    '<h3>Available Functions:</h3>' +
    '<ul>' +
    '<li><b>=CHATGPT(prompt, [model], [webSearch])</b> - OpenAI ChatGPT</li>' +
    '<li><b>=CLAUDE(prompt, [model], [webSearch])</b> - Anthropic Claude</li>' +
    '<li><b>=DEEPSEEK(prompt, [model], [webSearch])</b> - DeepSeek</li>' +
    '<li><b>=GEMINI(prompt, [model], [webSearch])</b> - Google Gemini</li>' +
    '<li><b>=MISTRAL(prompt, [model], [webSearch])</b> - Mistral AI</li>' +
    '<li><b>=PERPLEXITY(prompt, [model], [webSearch])</b> - Perplexity AI</li>' +
    '<li><b>=QWEN(prompt, [model], [webSearch])</b> - Qwen/Alibaba Cloud</li>' +
    '</ul>' +
    '<h3>Examples:</h3>' +
    '<code>=CHATGPT("What is 2+2?")</code><br>' +
    '<code>=CLAUDE("Summarize: " & A1)</code><br>' +
    '<code>=GEMINI("Analyze {{A1:A10}}", "gemini-2.0-flash-exp", TRUE)</code><br><br>' +
    '<p>Use {{CellRef}} syntax to embed cell values in prompts.</p>' +
    '<p>Web search is disabled by default. Set the third parameter to TRUE to enable.</p>'
  ).setWidth(600).setHeight(500);
  SpreadsheetApp.getUi().showModalDialog(html, 'Help - AI Models');
}
