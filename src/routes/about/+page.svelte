<script lang="ts">
	import Breadcrumb from '@fuzdev/fuz_ui/Breadcrumb.svelte';
	import { resolve, asset } from '$app/paths';

	import PageLinks from '#routes/PageLinks.svelte';
	import ContactInfo from '#routes/ContactInfo.svelte';
	import Favicon from '#routes/Favicon.svelte';
</script>

<div class="about">
	<header class="box">
		<h1 class="row gap_md mt_xl5 mb_xl7">
			<div class="transform:scaleX(-1)" style:transform="scaleX(-1)">🪶</div>
			about
			<!-- TODO svelte5 remove the style:transform bc the CSS class will be ready -->
			<span>🪶</span>
		</h1>
	</header>
	<section class="width_atmost_md panel shadow_inset_xs h-card">
		<a class="u-url u-uid" href="https://www.ryanatkn.com/" hidden aria-hidden="true">
			https://www.ryanatkn.com/
		</a>
		<div style:min-height="192px" style:margin-bottom="var(--space_md)">
			<div class="float:right ml_sm border-radius:50% shadow_md">
				<img
					class="u-photo"
					src={asset('me.png')}
					alt="me smiling on a couch while holding my sister's calico cat Caramel who's out of frame"
					style:width="var(--icon_size_xl2)"
					style:height="var(--icon_size_xl2)"
					style:min-width="var(--icon_size_xl2)"
					style:min-height="var(--icon_size_xl2)"
				/>
			</div>
			<p>
				Hi I'm <span class="p-name">Ryan Atkinson</span> and I'm an
				<span class="p-role">independent software developer</span> trying to make tools that extend
				our intent and creativity. I'm driven by curiosity and wanting to improve our lives with
				technology.
			</p>
			<p>
				My software is
				<a class="u-url" rel="me" href="https://github.com/ryanatkn">open source on GitHub</a>, and
				my main project is <a href="https://www.fuz.dev/">Fuz</a>
				(<a href="https://www.fuz.dev/blog/1-fuz-is-a-free-software-stack-for-human-agency">
					intro post
				</a>), a zippy stack for human agency. This website's homepage lists my
				<a class="u-url" href={resolve('/')}>ongoing projects</a>, and my work is funded by public
				<a href={resolve('/funding')}>donations</a>.
			</p>
			<p>
				I work on the web because for all its flaws, it's our best collectively-governed platform
				with backwards compatibility that runs everywhere, reaching more people with less friction
				than anything else. I care a lot about software quality, maintainability, performance, and
				providing power to users throughout the stack.
			</p>
		</div>
		<p>More:</p>
		<ul>
			<li>using mostly Rust, TypeScript, and Svelte</li>
			<li>
				in 2019 I started doing
				<a href="https://github.com/ryanatkn?tab=overview&from=2019-12-01&to=2019-12-31">
					full-time open source
				</a>, publishing my code for free with permissive licenses
			</li>
			<li>
				I was initially self-taught (ty internet ppl) and I've been working as a JS-oriented web dev
				since 2011
			</li>
			<li>
				I learned to code wanting to be a game programmer, but at my first job the web captured my
				attention
			</li>
			<li>
				my interest in making games continues as a hobby in
				<a href="https://www.dealt.dev/">dealt.dev</a>,
				<a href="https://www.cosmicplayground.org/">cosmicplayground.org</a>,
				<a href="https://earbetter.ryanatkn.com/">Earbetter</a>,
				<a href="https://ryanatkn.github.io/svelte-snake-sports/">Svelte Snake Sports</a>, and other
				<a href="https://github.com/ryanatkn#archives">abandonings</a> and future/unannounced
				projects
			</li>
		</ul>
		<p>
			I blog about my work on this site, see the
			<a href={resolve('/blog/1-im-building-free-software-for-human-agency')}>intro post</a>.
		</p>
	</section>
	<section class="box">
		<div class="panel box shadow_inset_xs">
			<ContactInfo />
		</div>
	</section>
	<section class="box gap_xl2">
		<PageLinks />
	</section>
	<section class="box">
		<Breadcrumb><Favicon /></Breadcrumb>
	</section>
</div>

<style>
	.about {
		flex: 1;
	}
	.panel {
		padding: var(--space_lg);
	}
	.panel > *:last-child {
		margin-bottom: 0;
	}
	.panel :global(h2) {
		margin-top: 0;
	}
</style>
