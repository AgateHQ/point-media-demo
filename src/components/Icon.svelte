<script lang="ts">
  import { arrow, walletIcon, discoverIcon, heartIcon, axateIcon, installIcon, shareIcon } from '../icons';
  const icons = { arrow, wallet: walletIcon, discover: discoverIcon, heart: heartIcon, axate: axateIcon, install: installIcon, share: shareIcon };
  let { name = 'arrow' }: { name?: keyof typeof icons } = $props();
</script>

{@html icons[name]}
