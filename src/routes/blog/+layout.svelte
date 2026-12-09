<script lang="ts">
	import type { Snippet } from 'svelte';
	import BlogBreadcrumb from '@fuzdev/fuz_blog/BlogBreadcrumb.svelte';
	import { blog_feed_context } from '@fuzdev/fuz_blog/blog_feed_context.ts';

	import Favicon from '#routes/Favicon.svelte';
	import { feed } from './feed.ts';

	const {
		children
	}: {
		children: Snippet;
	} = $props();

	blog_feed_context.set(feed);
</script>

<div class="column align-items:center mt_xl3">
	<BlogBreadcrumb><Favicon /></BlogBreadcrumb>
</div>
<div class="column align-items:center flex:1 p_xl2">
	{@render children()}
</div>
<div class="column align-items:center mt_xl3">
	<BlogBreadcrumb><Favicon /></BlogBreadcrumb>
</div>

<!-- TODO 404, needs to work with prerendering -->
<!-- <section>
	<p>
		nothing's here, sorry if this is an
		<a href="https://www.w3.org/Provider/Style/URI">uncool URI</a>
	</p>
</section> -->
