import { mount } from '@/mount';
import { ButtonLink } from '@/components/ui/Button';
import { DocPage } from './DocPage';

// Not found page
mount(
  <DocPage eyebrow="Error 404" title="Nothing was said here." lead="This page doesn't exist, or it moved. Head back and pick up where you left off.">
    <div data-intro="copy" className="mt-10 flex flex-wrap gap-2.5">
      <ButtonLink href="/">Back to Glider</ButtonLink>
      <ButtonLink href="/#download" variant="quiet">
        Download
      </ButtonLink>
    </div>
  </DocPage>,
);
