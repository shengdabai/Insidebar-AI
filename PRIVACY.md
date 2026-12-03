# InsideBar AI privacy and data handling

This document describes the extension code in this repository. It does not describe what the browser or an AI provider does with your account, and it does not make retention promises on their behalf.

## What the extension stores

| Data | Where it is stored |
| --- | --- |
| Prompt library | IndexedDB in the browser profile. Records can include prompt text, variables, tags, favorites and usage metadata. |
| Saved conversations | IndexedDB in the browser profile. Records can include conversation text, source URLs, provider, timestamps, tags and notes. |
| Extension preferences | Many preferences use the browser’s sync storage. The settings module can fall back to local storage when sync storage is unavailable. Your browser’s sync configuration governs whether those preferences sync to other profiles or devices. |

The prompt library and saved history are not placed in the browser’s sync storage by the extension. The extension has no separate account sign-up. An AI provider can still require its own account. The manifest does not request the browser cookies API permission. Provider pages can use their own browser sessions subject to browser and provider controls.

## When data reaches another service

- The side panel loads provider websites. Information you share with those pages is subject to their policies. A context-menu action can pass selected text and possibly its source URL into a selected provider’s composer. If nothing is selected, the action can extract readable text from the page. A provider page can access text inserted into its composer even before you submit a prompt. Use synthetic content when testing.
- Saving a provider conversation reads the conversation displayed on the page and creates a local record. Displaying a saved record can load external images referenced by its Markdown. The image host may receive a normal resource request.
- The Settings page can query the GitHub API for the upstream project’s latest commit. This request does not include prompts or saved conversation contents.
- If you enable clipboard auto-paste and open the prompt workspace without a selection, the extension can read clipboard text into that workspace. Skip the action or turn off the option if your clipboard may contain sensitive data.

Provider policies include [OpenAI](https://openai.com/policies/privacy-policy), [Anthropic](https://www.anthropic.com/privacy), [Google](https://policies.google.com/privacy), [xAI](https://x.ai/legal/privacy-policy), and [DeepSeek](https://www.deepseek.com/privacy-policy). If you use another provider, refer to its own policy.

## Browser access

The [manifest](manifest.json) is the source for declared permissions and content-script matches. It requests access for its side panel, browser storage, context-menu actions, request handling for provider integrations and optional clipboard auto-paste. Provider hosts are declared for site integrations, and GitHub API access is used for version checks. The page-extraction helper is declared for all URLs. It reads page content when requested by the extension’s context-menu flow, on pages where the browser allows it.

## Export, import and deletion

Use **Settings → Data Management** to export prompts, saved conversations and settings to a readable JSON file. It can include private prompts, conversation text and URLs, so store or share it accordingly. Imports in Settings skip matching prompts and conversations and can restore supported preferences. The currently enabled provider selection is kept.

You can remove individual records, clear the prompt library or saved history, and reset extension settings using the separate controls in the extension. These actions do not erase earlier exports, messages stored by a provider or copies outside the profile.

## Contact

The source is available in [this repository](https://github.com/shengdabai/Insidebar-AI). For privacy or security issues involving sensitive information, use the private reporting path in [SECURITY.md](SECURITY.md). The original project is [maintained by Xiaolai](https://github.com/xiaolai). See the [upstream repository](https://github.com/xiaolai/insidebar-ai) and its [public issue tracker](https://github.com/xiaolai/insidebar-ai/issues) for non-sensitive upstream questions only.
