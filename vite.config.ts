import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import path from "path";
import AutoImport from "unplugin-auto-import/vite";
import Components from "unplugin-vue-components/vite";
import tailwindcss from "@tailwindcss/vite";
import Icons from "unplugin-icons/vite";
import IconsResolver from "unplugin-icons/resolver";

export default defineConfig({
	plugins: [
		vue(),
		tailwindcss(),
		AutoImport({
			imports: ["vue", "vue-router", "pinia"],
			dts: "src/auto-imports.d.ts",
			dirs: ["src/stores"],
			vueTemplate: true,
		}),
		Components({
			dts: "src/components.d.ts",
			resolvers: [
				// 自动导入 lucide 图标
				IconsResolver({
					prefix: "i", // 比如用 <i-a-arrow-down />
					enabledCollections: ["lucide"],
				}),
			],
		}),
		Icons({
			autoInstall: true, // 没安装的图标库会自动下载
		}),
	],
	resolve: {
		alias: {
			"@": path.resolve(__dirname, "./src"),
		},
	},
});
