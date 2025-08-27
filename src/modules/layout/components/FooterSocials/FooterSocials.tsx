import { Box, SxProps } from '@mui/material';

import { ReactComponent as Discord } from 'assets/icons/discord.svg';
import { ReactComponent as LinkedIn } from 'assets/icons/linkedin.svg';
import { ReactComponent as Medium } from 'assets/icons/medium.svg';
import { ReactComponent as Telegram } from 'assets/icons/telegram.svg';
import { ReactComponent as Twitter } from 'assets/icons/twitter.svg';
import { SOCIAL_LINK } from 'modules/common/const';

import { SocialItem } from './SocialItem';
import { useSocialsStyles } from './useSocialsStyles';

interface ISocials {
  sx?: SxProps;
}

export function FooterSocials({ sx }: ISocials): JSX.Element {
  const { classes } = useSocialsStyles();

  return (
    <Box className={classes.root} sx={sx}>
      <SocialItem
        href={SOCIAL_LINK.twitter}
        icon={<Twitter />}
        title="Twitter"
      />

      <SocialItem
        href={SOCIAL_LINK.telegram}
        icon={<Telegram />}
        title="Telegram"
      />

      <SocialItem
        href={SOCIAL_LINK.linkedIn}
        icon={<LinkedIn />}
        title="LinkedIn"
      />

      <SocialItem href={SOCIAL_LINK.medium} icon={<Medium />} title="Medium" />

      <SocialItem
        href={SOCIAL_LINK.discord}
        icon={<Discord />}
        title="Discord"
      />
    </Box>
  );
}
