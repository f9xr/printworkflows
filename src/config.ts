import type {
	ExpressiveCodeConfig,
	GiscusConfig,
	LicenseConfig,
	NavBarConfig,
	ProfileConfig,
	SiteConfig,
} from "./types/config";
import { LinkPreset } from "./types/config";

export const siteConfig: SiteConfig = {
	title: "Print WorkFlow",
	subtitle: "Actionable AI systems for modern businesses",
	description:
		"A curated library of actionable AI systems for modern businesses. Every post gives you the exact prompts, tool stack and steps to automate operations, marketing and sales.",
	keywords: [
		"AI workflows",
		"AI agents",
		"business automation",
		"AI prompts",
		"marketing automation",
		"sales automation",
		"operations automation",
		"F9XR Team",
	],
	ogImage: "/og-image.png",
	twitterSite: "", // No X/Twitter handle published on f9xr.org
	contactUrl: "https://f9xr.org/pages/contact.html",
	lang: "en",
	themeColor: {
		hue: 221, // F9XR brand blue
		fixed: true,
	},
	banner: {
		enable: false,
		src: "/og-image.png",
		position: "center",
		credit: {
			enable: false,
			text: "",
			url: "",
		},
	},
	toc: {
		enable: true,
		depth: 2,
	},
	favicon: [
		{ src: "/favicon/favicon-light-32.png", theme: "light", sizes: "32x32" },
		{ src: "/favicon/favicon-light-180.png", theme: "light", sizes: "180x180" },
		{ src: "/favicon/favicon-dark-32.png", theme: "dark", sizes: "32x32" },
		{ src: "/favicon/favicon-dark-180.png", theme: "dark", sizes: "180x180" },
		{ src: "/favicon/favicon-light-192.png", sizes: "192x192" },
	],
};

export const navBarConfig: NavBarConfig = {
	links: [
		LinkPreset.Home,
		LinkPreset.Archive,
		LinkPreset.About,
		{
			name: "F9XR Team",
			url: "https://f9xr.org",
			external: true,
		},
	],
};

export const profileConfig: ProfileConfig = {
	avatar: "/avatar.png",
	name: "F9XR Team",
	bio: "Print WorkFlow is a curated library of actionable AI systems for modern businesses. Built by F9XR Team, f9xr.org.",
	links: [
		{
			name: "F9XR Team",
			icon: "fa6-solid:globe",
			url: "https://f9xr.org",
		},
		{
			name: "LinkedIn",
			icon: "fa6-brands:linkedin-in",
			url: "https://www.linkedin.com/company/f9xrteam",
		},
		{
			name: "GitHub",
			icon: "fa6-brands:github",
			url: "https://github.com/f9xr",
		},
		{
			name: "Instagram",
			icon: "fa6-brands:instagram",
			url: "https://instagram.com/f9xrteam",
		},
		{
			name: "Facebook",
			icon: "fa6-brands:facebook-f",
			url: "https://www.facebook.com/profile.php?id=61586225441401",
		},
		{
			name: "YouTube",
			icon: "fa6-brands:youtube",
			url: "https://www.youtube.com/@QuarterlyLIV",
		},
		{
			name: "Pinterest",
			icon: "fa6-brands:pinterest-p",
			url: "https://pinterest.com/f9xr",
		},
		{
			name: "WhatsApp",
			icon: "fa6-brands:whatsapp",
			url: "https://wa.me/message/X3KGWTAJ6Z6NB1",
		},
		{
			name: "Email",
			icon: "fa6-solid:envelope",
			url: "mailto:hello@f9xr.org",
		},
	],
};

export const licenseConfig: LicenseConfig = {
	enable: true,
	name: "F9XR Team terms",
	url: "https://f9xr.org/legals/terms.html",
};

export const expressiveCodeConfig: ExpressiveCodeConfig = {
	theme: "github-dark",
};

// Giscus comments (https://giscus.app), backed by GitHub Discussions on f9xr/printworkflows.
// Set PUBLIC_GISCUS_CATEGORY_ID (and optionally the other PUBLIC_GISCUS_* vars) as
// repository variables in GitHub Actions so the comment box appears on every post.
export const giscusConfig: GiscusConfig = {
	repo: import.meta.env.PUBLIC_GISCUS_REPO || "f9xr/printworkflows",
	repoId: import.meta.env.PUBLIC_GISCUS_REPO_ID || "R_kgDOWby9UQ",
	category: import.meta.env.PUBLIC_GISCUS_CATEGORY || "General",
	categoryId: import.meta.env.PUBLIC_GISCUS_CATEGORY_ID || "",
	lang: import.meta.env.PUBLIC_GISCUS_LANG || "en",
};
