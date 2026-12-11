<script lang="ts">
  import { arrow, walletIcon, discoverIcon, heartIcon, axateIcon, installIcon, shareIcon, plusIcon, checkIcon, avatarIcon, volumeIcon, volumeMutedIcon, bookshelfIcon, closeIcon } from '../icons';
  const icons = {
    arrow, wallet: walletIcon, discover: discoverIcon, heart: heartIcon, axate: axateIcon, install: installIcon, share: shareIcon,
    plus: plusIcon, check: checkIcon, avatar: avatarIcon, volume: volumeIcon, 'volume-muted': volumeMutedIcon,
    bookshelf: bookshelfIcon, close: closeIcon,
  };
  let { name = 'arrow' }: { name?: keyof typeof icons } = $props();
</script>

{@html icons[name]}
