<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import Svg from '@fuzdev/fuz_ui/Svg.svelte';
	import { logo_github } from '@fuzdev/fuz_ui/logos.ts';
	import Card from '@fuzdev/fuz_ui/Card.svelte';
	import Breadcrumb from '@fuzdev/fuz_ui/Breadcrumb.svelte';

	import PageLinks from '#routes/PageLinks.svelte';
	import PatreonLogo from './PatreonLogo.svelte'; // TODO move to fuz
	import Favicon from '#routes/Favicon.svelte';
</script>

<div class="width_atmost_md flex:1">
	<section class="box">
		<header class="box">
			<h1 class="row gap_md text-align:center mt_xl5 mb_0">
				<div>🐚</div>
				funding
				<!-- TODO svelte5 remove the style:transform bc the CSS class will be ready -->
				<div class="transform:scaleX(-1)" style:transform="scaleX(-1)">🐚</div>
			</h1>
		</header>
	</section>
	<section class="panel p_sm shadow_md width:100%">
		<div class="panel shade_00 p_xl shadow_xs">
			<div class="float:right icon_size_lg">🪶</div>
			<p>
				I'm an independent software developer and this is an attempt to fund my work on free and
				open source software, a full-time endeavor since 2019. If you enjoy my output and want more
				of it, donate here to sustain the effort.
			</p>
			<p>
				I'm working on several projects, but the main one is Fuz, "a zippy stack for human agency",
				online at <a href="https://www.fuz.dev/">fuz.dev</a>. It's a set of tools, libraries, and
				apps for easily building websites and powerful native systems. Fuz values user control and
				understanding, security, performance, and interoperability, and idealizes an integrated
				system of a particular taste, centered on Linux, Rust, and the web with
				TypeScript/CSS/Svelte, supporting Windows and macOS in some tools, and mobile
				aspirationally. For the story behind it, read the
				<a href="https://www.fuz.dev/blog/1-fuz-is-a-free-software-stack-for-human-agency">
					intro post
				</a>.
			</p>
			<p>
				My plan is for Fuz to accept donations directly and transparently, if such support
				materializes. Until then, my personal
				<a href="https://github.com/sponsors/ryanatkn">GitHub Sponsors</a> and
				<a href="https://www.patreon.com/ryanatkn">Patreon</a> are the ways to support it.
			</p>
			<p>
				On GitHub I'm <a href="https://github.com/ryanatkn">@ryanatkn</a> and I maintain
				<a href="https://github.com/fuzdev">@fuzdev</a>, and I blog on
				<a href={resolve('/blog')}>this website</a> and
				<a href="https://www.fuz.dev/blog">fuz.dev/blog</a>.
			</p>
		</div>
	</section>
	<section class="box row_wrap gap_md">
		<div class="display:contents" style:--link_color="var(--palette_b_60)">
			<!-- TODO hacky with max-width -->
			<Card href="https://github.com/sponsors/ryanatkn" style="max-width: 100%">
				{#snippet icon()}
					<Svg data={logo_github} fill="var(--palette_b_50)" size="var(--space_xl7, 64px)" />
				{/snippet}
				GitHub Sponsors
			</Card>
		</div>
		<Card
			href="https://www.patreon.com/ryanatkn"
			align="end"
			style="--link_color: var(--palette_d_50)"
		>
			{#snippet icon()}<PatreonLogo fill="var(--palette_d_50)" />{/snippet}
			Patreon
		</Card>
	</section>
	<section class="panel p_sm shadow_md width:100%">
		<div class="panel shade_00 p_xl shadow_xs">
			<p>
				In 2011 I began my first job as a professional web developer, and I was quickly hooked by
				open source. In 2019 I started
				<a href="https://github.com/ryanatkn?tab=overview&from=2019-12-01&to=2019-12-31">
					publishing most of my code
				</a>
				as I wrote it, and set out to produce high quality and reusable software with TypeScript,
				Svelte, and Rust, working full-time in public and continuing today. Some apps and tools that
				build on the stack are in progress. More <a href={resolve('/about')}>about me</a>.
			</p>
			<p>
				Here's my last 8 years of
				<a href="https://github.com/ryanatkn?tab=overview&from=2019-12-01&to=2019-12-31">
					public commits
				</a>, minus a project that was rewritten as <a href="https://app.fuz.dev/">fuz_app</a> and
				<a href="https://cord.fuz.dev/">Cord</a>, January 2020 to April 2024:
			</p>
			<img
				class="mb_lg"
				src={asset('my-github-activity-2019-to-2026.webp')}
				width="800"
				height="919"
				alt="a calendar heatmap of my public GitHub activity from 2019 to 2026, mostly in @fuzdev repos, with a row per year from November to November; it shows steady activity every year, getting denser and brighter through 2025 and 2026. A note says not pictured: a project rewritten as fuz_app and cord, Jan 2020 to Apr 2024"
			/>
			<p>
				Donating $1 or more on
				<!-- TODO after upgrading Fuz use `inline` instead of the classes -->
				<a
					class="white-space:nowrap"
					href="https://github.com/sponsors/ryanatkn"
					style:--link_color="var(--palette_b_60)"
				>
					<Svg data={logo_github} size="var(--font_size_md)" fill="var(--palette_b_50)" inline />
					GitHub Sponsors
				</a>
				and
				<a
					class="white-space:nowrap"
					href="https://www.patreon.com/ryanatkn"
					style:--link_color="var(--palette_d_60)"
				>
					<PatreonLogo size="var(--font_size_md)" fill="var(--palette_d_50)" inline /> Patreon
				</a> helps me a lot for the signal it sends to potential funders. The only rewards are
				intrinsic.
			</p>
			<p>
				I hope to continue having fun building useful software, and to find users and collaborators
				around these ideas and technologies as I work in public. For more see
				<a href="https://www.fuz.dev/">fuz.dev</a> and my
				<a href={resolve('/blog/1-im-building-free-software-for-human-agency')}>intro post</a>.
			</p>
		</div>
	</section>
	<section class="box gap_xl2">
		<PageLinks />
	</section>
	<section class="box">
		<Breadcrumb><Favicon /></Breadcrumb>
	</section>
</div>
