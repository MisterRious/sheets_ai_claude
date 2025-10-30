# AI Models for Google Sheets

Integrate multiple AI models directly into your Google Sheets with custom functions. Query ChatGPT, Claude, Gemini, DeepSeek, Mistral, Perplexity, and Qwen models right from your spreadsheet cells.

## Features

- **7 AI Providers**: ChatGPT, Claude, DeepSeek, Gemini, Mistral, Perplexity, and Qwen
- **Cell References**: Use `{{A1}}` or `{{A1:B10}}` syntax to include cell values in prompts
- **Model Selection**: Specify which model version to use for each query
- **Web Search**: Enable web search capabilities (where supported)
- **Secure Storage**: API keys stored securely in Google user properties
- **Easy Configuration**: Simple UI to manage API keys

## Installation

### Step 1: Create a New Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet

### Step 2: Add the Apps Script

1. Click on **Extensions** > **Apps Script**
2. Delete any existing code in the editor
3. Create the following files and paste the corresponding code:

#### File: Code.gs
Copy the contents from `Code.gs` in this repository

#### File: Config.gs
Copy the contents from `Config.gs` in this repository

#### File: ConfigDialog.html
Copy the contents from `ConfigDialog.html` in this repository

#### File: appsscript.json
Click on **Project Settings** (gear icon), check "Show 'appsscript.json' manifest file", then copy the contents from `appsscript.json`

### Step 3: Save and Authorize

1. Click the **Save** icon
2. Name your project (e.g., "AI Models")
3. Reload your Google Sheet
4. You should see a new "AI Models" menu appear

### Step 4: Configure API Keys

1. Click **AI Models** > **Configure API Keys**
2. Enter your API keys for the providers you want to use
3. Click **Save** for each provider

#### Where to Get API Keys

- **OpenAI (ChatGPT)**: https://platform.openai.com/api-keys
- **Anthropic (Claude)**: https://console.anthropic.com/settings/keys
- **DeepSeek**: https://platform.deepseek.com/api_keys
- **Google (Gemini)**: https://makersuite.google.com/app/apikey
- **Mistral**: https://console.mistral.ai/api-keys
- **Perplexity**: https://www.perplexity.ai/settings/api
- **Qwen (Alibaba Cloud)**: https://dashscope.console.aliyun.com/apiKey

## Usage

### Basic Function Syntax

All functions follow the same pattern:

```
=FUNCTION_NAME(prompt, [model], [enableWebSearch])
```

- **prompt** (required): Your question or instruction
- **model** (optional): Specific model version to use
- **enableWebSearch** (optional): TRUE to enable web search, FALSE by default

### Available Functions

#### CHATGPT()
```
=CHATGPT("What is the capital of France?")
=CHATGPT("Translate to Spanish: Hello", "gpt-4o")
=CHATGPT("Latest news about AI", "gpt-4-turbo", TRUE)
```

**Default model**: `gpt-4o`

**Other models**: `gpt-4-turbo`, `gpt-3.5-turbo`

#### CLAUDE()
```
=CLAUDE("Explain quantum computing in simple terms")
=CLAUDE("Write a haiku about coding", "claude-3-5-sonnet-20241022")
=CLAUDE("Analyze this data: {{A1:A10}}")
```

**Default model**: `claude-3-5-sonnet-20241022`

**Other models**: `claude-3-opus-20240229`, `claude-3-haiku-20240307`

#### DEEPSEEK()
```
=DEEPSEEK("Explain the theory of relativity")
=DEEPSEEK("Code review: {{A1}}", "deepseek-chat")
```

**Default model**: `deepseek-chat`

**Other models**: `deepseek-coder`

#### GEMINI()
```
=GEMINI("What are the benefits of meditation?")
=GEMINI("Research latest climate data", "gemini-2.0-flash-exp", TRUE)
=GEMINI("Summarize {{A1:B5}}")
```

**Default model**: `gemini-2.0-flash-exp`

**Other models**: `gemini-1.5-pro`, `gemini-1.5-flash`

#### MISTRAL()
```
=MISTRAL("Write a poem about the ocean")
=MISTRAL("Explain blockchain", "mistral-large-latest")
```

**Default model**: `mistral-large-latest`

**Other models**: `mistral-medium`, `mistral-small`

#### PERPLEXITY()
```
=PERPLEXITY("What happened in the news today?")
=PERPLEXITY("Compare different programming languages", "llama-3.1-sonar-large-128k-online")
```

**Default model**: `llama-3.1-sonar-large-128k-online`

**Other models**: `llama-3.1-sonar-small-128k-online`

#### QWEN()
```
=QWEN("Explain machine learning")
=QWEN("Translate to Chinese: Thank you", "qwen-max")
=QWEN("Research topic: {{A1}}", "qwen-max", TRUE)
```

**Default model**: `qwen-max`

**Other models**: `qwen-plus`, `qwen-turbo`

### Using Cell References

You can reference cells in two ways:

#### Method 1: Direct Concatenation
```
=CLAUDE("Summarize: " & A1)
=CHATGPT("Analyze this list: " & JOIN(", ", A1:A10))
```

#### Method 2: Template Syntax
```
=CLAUDE("Summarize: {{A1}}")
=CHATGPT("Analyze these values: {{A1:A10}}")
=GEMINI("Compare {{A1}} and {{B1}}")
```

The `{{}}` syntax automatically extracts cell values and includes them in your prompt.

### Examples

#### Simple Question
```
=CHATGPT("What is 2+2?")
```

#### Translate Text
```
=CLAUDE("Translate to French: " & A1)
```

#### Summarize Data
```
=GEMINI("Summarize these customer reviews: {{A2:A50}}")
```

#### Code Explanation
```
=DEEPSEEK("Explain this code: {{B1}}")
```

#### Research with Web Search
```
=PERPLEXITY("What are the latest developments in renewable energy?", "llama-3.1-sonar-large-128k-online", TRUE)
```

#### Data Analysis
```
=CLAUDE("Analyze this sales data and provide insights: {{A1:D100}}")
```

#### Multiple Cell References
```
=CHATGPT("Compare product {{A2}} priced at {{B2}} with product {{A3}} priced at {{B3}}")
```

## Web Search

Web search is **disabled by default** for most models. To enable it, set the third parameter to `TRUE`:

```
=GEMINI("Latest AI research papers", "gemini-2.0-flash-exp", TRUE)
=QWEN("Current stock market trends", "qwen-max", TRUE)
```

**Note**: Web search availability depends on the AI provider:
- **Gemini**: Supports Google Search integration
- **Qwen**: Supports web search tool
- **Perplexity**: Built for web search (always enabled)
- **Others**: May not support web search

## Best Practices

1. **API Costs**: AI API calls cost money. Monitor your usage in each provider's dashboard.

2. **Rate Limits**: Avoid making too many requests in quick succession. Most providers have rate limits.

3. **Cell Updates**: Custom functions recalculate when their dependencies change. Be careful with large ranges that trigger many API calls.

4. **Error Handling**: If you see an error, check:
   - API key is configured correctly
   - You have credits/quota available
   - The model name is spelled correctly
   - Your internet connection is working

5. **Long Responses**: Some AI responses may be truncated if they exceed cell size limits. Consider using shorter prompts or requesting concise answers.

6. **Caching**: Google Sheets may cache function results. To force a recalculation, edit the cell and press Enter.

## Troubleshooting

### "API key not configured" Error
- Go to **AI Models** > **Configure API Keys**
- Enter and save your API key for the provider

### "ERROR: Invalid model"
- Check that the model name is correct and available for your API key
- Some models require special access

### Function Not Found
- Make sure you've saved the Apps Script
- Reload your Google Sheet
- Check that function names are in UPPERCASE

### Rate Limit Errors
- Wait a few moments before trying again
- Check your API provider's rate limits
- Consider upgrading your API plan

### Slow Performance
- AI API calls take time (typically 2-10 seconds)
- Avoid using AI functions in large ranges
- Use simpler prompts for faster responses

## Privacy & Security

- **API Keys**: Stored in Google user properties, accessible only to you
- **Data**: Your prompts and cell data are sent to the respective AI providers
- **No Logging**: This script doesn't log or store your queries
- **Provider Policies**: Review each AI provider's privacy policy

## Limitations

- Custom functions have a 30-second execution timeout
- Maximum of 20 simultaneous custom function executions
- Responses longer than 50,000 characters may be truncated
- API costs are your responsibility

## Support

For issues or questions:
1. Check the **AI Models** > **Help** menu in your sheet
2. Review this README
3. Check the Apps Script execution logs (Apps Script editor > Executions)

## License

MIT License - Feel free to modify and distribute

## Credits

Created for seamless AI integration in Google Sheets. Supports OpenAI, Anthropic, DeepSeek, Google, Mistral, Perplexity, and Qwen APIs.

---

**Disclaimer**: This project is not affiliated with Google, OpenAI, Anthropic, or any other AI provider. Use at your own risk and responsibility.
