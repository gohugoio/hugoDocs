import { LRUCache } from '../../helpers';

const designMode = false;

const escapeHTML = (s) =>
	String(s ?? '')
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;');

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const highlight = (text, query) => {
	const safe = escapeHTML(text);
	const terms = query
		.replace(/"/g, ' ')
		.trim()
		.split(/\s+/)
		.filter((t) => t.length >= 2)
		.sort((a, b) => b.length - a.length);
	if (!terms.length || !safe) return safe;
	const re = new RegExp(`(${terms.map(escapeRegex).join('|')})`, 'gi');
	return safe.replace(re, '<mark class="search-highlight">$1</mark>');
};

const groupResults = (hits, query) => {
	const groups = {};
	for (const hit of hits) {
		const pc = hit.pageCrumbs ?? [];
		const lc = hit.localCrumbs ?? [];
		const group = pc[0] || 'Docs';
		const pageTitle = pc.length > 1 ? pc.slice(1).join(' › ') : pc[0] || hit.title;
		const subCrumbs = lc.length ? lc : [hit.title];

		const headingHTML = subCrumbs
			.map((c) => highlight(c, query))
			.join(' <span class="text-gray-500">&nbsp;&gt;&nbsp;</span> ');

		(groups[group] = groups[group] || []).push({
			id: hit.id,
			url: hit.url,
			pageTitle,
			headingHTML,
			snippetHTML: hit.snippet ? highlight(hit.snippet, query) : '',
		});
	}
	return groups;
};

export const search = (Alpine, cfg) => {
	let clientPromise = null;
	const getClient = () => {
		if (!clientPromise && cfg.params.searchClientURL) {
			clientPromise = import(cfg.params.searchClientURL).then(async ({ createSearch }) => {
				const s = createSearch();
				await s.init();
				return s;
			});
		}
		return clientPromise;
	};

	return {
		query: designMode ? 'display' : '',
		open: designMode,
		result: {},
		cache: new LRUCache(20),
		init() {
			Alpine.bind(this.$root, this.root);

			this.checkOpen();
			return this.$nextTick(() => {
				this.$watch('query', () => {
					this.search();
				});
			});
		},
		toggleOpen: function () {
			this.open = !this.open;
			this.checkOpen();
		},
		checkOpen: function () {
			if (!this.open) {
				return;
			}
			// Preload search client + meta.json as soon as the search drawer opens.
			getClient();
			this.search();
			this.$nextTick(() => {
				this.$refs.input.focus();
			});
		},

		search: async function () {
			const query = this.query;
			if (!query || !query.trim()) {
				this.result = {};
				return;
			}

			const cached = this.cache.get(query);
			if (cached) {
				this.result = cached;
				return;
			}

			const client = await getClient();
			if (!client) return;

			const { results } = await client.search(query, { limit: 30 });
			const grouped = groupResults(results, query);
			this.cache.put(query, grouped);
			if (query === this.query) {
				this.result = grouped;
			}
		},
		root: {
			['@click']() {
				if (!this.open) {
					this.toggleOpen();
				}
			},
			['@search-toggle.window']() {
				this.toggleOpen();
			},
			['@keydown.slash.window.prevent']() {
				this.toggleOpen();
			},
		},
	};
};
