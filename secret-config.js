// secret-config.js — 送るページ（secret.html）に出してよい欄（説明の正本は game-relay の client/secret/secret-config.js）
window.SECRET_APP = {
  app: 'ohire',
  name: 'Ohire',
  fields: [
    { k: 'data-repo', label: '同期先のリポジトリ', kind: 'repo', ls: 'ohire-data_repo', optional: true, placeholder: '例: yourname/ohire-data' },
    { k: 'github-pat', label: 'GitHub のトークン', kind: 'secret', ls: 'ohire-github_pat', optional: true, placeholder: 'github_pat_…', keyUrl: 'https://github.com/settings/personal-access-tokens/new?name=ohire' },
    { k: 'apikey-anthropic', label: 'Claude の API キー', kind: 'secret', ls: 'ohire-apikey_anthropic', optional: true, placeholder: 'sk-ant-…', keyUrl: 'https://console.anthropic.com/settings/keys' },
    { k: 'apikey-openai', label: 'OpenAI の API キー', kind: 'secret', ls: 'ohire-apikey_openai', optional: true, placeholder: 'sk-…', keyUrl: 'https://platform.openai.com/api-keys' },
    { k: 'apikey-gemini', label: 'Gemini の API キー', kind: 'secret', ls: 'ohire-apikey_gemini', optional: true, placeholder: 'AIza…', keyUrl: 'https://aistudio.google.com/apikey' },
    { k: 'apikey-groq', label: 'Groq の API キー', kind: 'secret', ls: 'ohire-apikey_groq', optional: true, placeholder: 'gsk_…', keyUrl: 'https://console.groq.com/keys' },
  ],
};
