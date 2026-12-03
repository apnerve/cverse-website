import type { Story } from '@ladle/react';
import { WithIndex as HeroStory } from './Hero.stories';
import { Grid } from './ServiceCard.stories';
import { Band } from './EnterpriseBand.stories';
import { Default as ContactStory } from './ContactBlock.stories';
import { Default as HeaderStory } from './Header.stories';
import { Default as FooterStory } from './Footer.stories';

export default { title: 'Site' };

/** The home page assembled from the other stories. */
export const Home: Story = () => (
  <>
    <HeaderStory />
    <HeroStory />
    <Grid />
    <Band />
    <ContactStory />
    <FooterStory />
  </>
);
