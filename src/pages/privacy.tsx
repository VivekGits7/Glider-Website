import { mount } from '@/mount';
import { REPO } from '@/lib/site';
import { DocPage, type DocSection } from './DocPage';

// Privacy policy sections
const SECTIONS: DocSection[] = [
  {
    id: 'short',
    title: 'The short version',
    body: (
      <ul>
        <li>No account, no tracking, no analytics.</li>
        <li>What you say, select and rewrite is handled by models on your own computer.</li>
        <li>Glider goes online only to download the models you pick, to check for updates (you can turn this off), and to reach an online AI provider if you connect one yourself.</li>
        <li>Your audio never leaves your computer.</li>
      </ul>
    ),
  },
  {
    id: 'on-device',
    title: 'What stays on your computer',
    body: (
      <>
        <p>Glider keeps its data in a folder on your computer. None of it is uploaded.</p>
        <ul>
          <li>
            <strong>Dictation history:</strong> your transcripts, and the recordings behind them for as long as you choose to keep them.
          </li>
          <li>
            <strong>Read Aloud history:</strong> the text you had read to you.
          </li>
          <li>
            <strong>Insights:</strong> worked out on your computer from your own history.
          </li>
          <li>
            <strong>Settings:</strong> your shortcuts and preferences, including any API keys you add.
          </li>
          <li>
            <strong>Models and voices:</strong> the files you download.
          </li>
        </ul>
        <p>You can delete any history entry in the app, or remove the whole folder.</p>
      </>
    ),
  },
  {
    id: 'online',
    title: 'When Glider goes online',
    body: (
      <>
        <p>Once your models are downloaded, Glider works offline. It connects to the internet in these cases only:</p>
        <ul>
          <li>
            <strong>Downloading models and voices.</strong> Files come from Hugging Face, GitHub and the model host run by the Handy project. Like any download, those servers see your IP address. No recordings or text are sent.
          </li>
          <li>
            <strong>Checking for updates.</strong> Glider fetches a small file from GitHub Releases to see if a new version is out. It is on by default and you can turn it off in settings.
          </li>
          <li>
            <strong>An online AI provider you connect.</strong> See the next section.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'providers',
    title: 'Online AI providers (optional)',
    body: (
      <>
        <p>Rewrite and AI clean-up work with a local language model. If you choose to connect an online provider instead, such as OpenAI, Anthropic, OpenRouter, Groq, Cerebras, DeepSeek or a custom endpoint, with your own API key:</p>
        <ul>
          <li>Only the text you rewrite or clean up is sent to that provider. Audio is never sent.</li>
          <li>The provider's own privacy policy and terms apply to that text.</li>
          <li>Your API key is stored with Glider's settings on your computer and is only sent to the provider it belongs to.</li>
        </ul>
        <p>If you use Apple Intelligence for Rewrite on a supported Mac, the request is handled by macOS under Apple's privacy terms.</p>
      </>
    ),
  },
  {
    id: 'permissions',
    title: 'Permissions Glider asks for',
    body: (
      <ul>
        <li>
          <strong>Microphone,</strong> so it can hear you while you dictate.
        </li>
        <li>
          <strong>Accessibility,</strong> so your shortcuts work in every app, text lands at your cursor, and Read Aloud can get the text you selected.
        </li>
        <li>
          <strong>Clipboard,</strong> which Glider may use to paste dictated text and to copy your selection for Read Aloud.
        </li>
      </ul>
    ),
  },
  {
    id: 'website',
    title: 'This website',
    body: (
      <ul>
        <li>No cookies, no analytics and no third-party scripts. Fonts are served from this site.</li>
        <li>Your browser's local storage remembers your theme and whether you have seen the intro animation. That stays in your browser.</li>
        <li>Download links point to GitHub, where GitHub's privacy statement applies.</li>
        <li>The server that hosts this site may keep standard request logs, such as IP address and time.</li>
      </ul>
    ),
  },
  {
    id: 'changes',
    title: 'Changes and questions',
    body: (
      <p>
        If anything here changes, this page and the date at the top will change with it. Questions are welcome as an issue on <a href={`${REPO}/issues`}>GitHub</a>.
      </p>
    ),
  },
];

// Privacy policy page
mount(
  <DocPage
    eyebrow="Legal · Privacy policy"
    title="Your voice stays yours."
    lead="Glider runs on your computer, so your words do too. Here is exactly what the app and this website do with your data."
    updated="2 December 2026"
    sections={SECTIONS}
  />,
);
