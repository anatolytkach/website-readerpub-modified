// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

function preserveArticle12Contractions() {
	return (tree, file) => {
		if (!file.path?.endsWith('/what-a-note-owes-the-passage-it-came-from.md')) return;

		const visit = (node) => {
			if (node.type === 'text') {
				node.value = node.value
					.replace(/shouldn’t/g, "shouldn't")
					.replace(/don’t/g, "don't")
					.replace(/it’s/g, "it's");
			}
			node.children?.forEach(visit);
		};

		visit(tree);
	};
}

const readerPubBooksProxy = {
	target: "https://reader.pub",
	changeOrigin: true,
	secure: true,
};

// https://astro.build/config
export default defineConfig({
	site: "https://reader.pub",
	trailingSlash: "always",
	markdown: { remarkPlugins: [preserveArticle12Contractions] },
	integrations: [sitemap()],
	vite: {
		server: {
			proxy: {
				"/books": readerPubBooksProxy,
				"^/reader/": readerPubBooksProxy,
				"/reader_render_v5": readerPubBooksProxy,
			},
		},
		preview: {
			proxy: {
				"/books": readerPubBooksProxy,
				"^/reader/": readerPubBooksProxy,
				"/reader_render_v5": readerPubBooksProxy,
			},
		},
	},
});
