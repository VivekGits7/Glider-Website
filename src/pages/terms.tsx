import { mount } from '@/mount';
import { LINKS, REPO } from '@/lib/site';
import { DocPage, type DocSection } from './DocPage';

// Terms sections
const SECTIONS: DocSection[] = [
  {
    id: 'licence',
    title: 'The licence',
    body: (
      <p>
        Glider is free and open-source software under the <a href={LINKS.license}>MIT licence</a>. You can use, copy, change and share it, including commercially, as long as the licence text comes with it.
      </p>
    ),
  },
  {
    id: 'warranty',
    title: 'No warranty',
    body: <p>Glider is provided as is, without warranty of any kind. As the licence says, its authors are not liable for any claim or damage that comes from using it.</p>,
  },
  {
    id: 'models',
    title: 'Models and voices',
    body: (
      <p>
        The models and voices you download are made by other people and come with their own licences. They are listed in <a href={`${REPO}/blob/main/MODELS.md`}>MODELS.md</a>. Check a model's licence before using it for commercial work.
      </p>
    ),
  },
  {
    id: 'providers',
    title: 'Online providers',
    body: <p>If you connect an online AI provider with your own API key, that provider's terms and pricing apply. You are responsible for your key and what it is used for.</p>,
  },
  {
    id: 'content',
    title: 'Your content',
    body: <p>What you dictate, have read aloud or rewrite is yours. Glider claims no rights to it, and never sees it.</p>,
  },
  {
    id: 'credits',
    title: 'Credits',
    body: (
      <p>
        Glider is built on <a href="https://github.com/cjpais/Handy">Handy</a> by CJ Pais, also MIT licensed.
      </p>
    ),
  },
  {
    id: 'changes',
    title: 'Changes',
    body: (
      <p>
        These terms may change with new versions. The date at the top shows the latest edit. Questions go to <a href={`${REPO}/issues`}>GitHub issues</a>.
      </p>
    ),
  },
];

// Terms page
mount(<DocPage eyebrow="Legal · Terms of use" title="Free to use. Yours to change." lead="Glider is open source under the MIT licence. These are the few things worth knowing before you use it." updated="2 December 2026" sections={SECTIONS} />);
