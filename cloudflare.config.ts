import { bindings, defineConfig, triggers } from "cf/config";

export default defineConfig({
	worker: {
		name: "marymalcarne-com",
		compatibilityDate: "2026-02-24",
		compatibilityFlags: [
			"nodejs_compat",
		],
		entrypoint: "./src/worker.ts",
		cache: {
			enabled: true,
			crossVersionCache: true,
		},
		domains: [
			"marymalcarne.com",
		],
		triggers: [
			triggers.scheduled({
				schedule: "* * * * *",
			}),
		],
		env: {
			DB: bindings.d1({
				name: "marymalcarne-com",
				id: "40dd77ad-f973-4b49-8ac5-ee34acba1686",
			}),
			CACHE: bindings.kv({
				id: "fbe5c77a6ee24efe89bcb8fd8433fa7f",
			}),
			MEDIA: bindings.r2({
				name: "marymalcarne-com",
			}),
		},
	},
});
