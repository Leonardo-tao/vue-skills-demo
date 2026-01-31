import { defineStore } from "pinia";
import { ref, computed, watch } from "vue";
import toolsData from "../data/tools.json";

export interface Tool {
	id: string;
	name: string;
	description: string;
	category: string;
	icon: string;
}

export const useToolStore = defineStore("tools", () => {
	const tools = ref<Tool[]>(toolsData);

	const searchQuery = ref("");
	const selectedCategory = ref<string | null>(null);

	// Load favorites from localStorage
	const favorites = ref<string[]>(
		JSON.parse(localStorage.getItem("favorites") || "[]"),
	);

	// Save favorites to localStorage whenever they change
	watch(
		favorites,
		(newFavorites) => {
			localStorage.setItem("favorites", JSON.stringify(newFavorites));
		},
		{ deep: true },
	);

	const categories = computed(() => {
		const cats = new Set(tools.value.map((t) => t.category));
		return Array.from(cats);
	});

	const filteredTools = computed(() => {
		return tools.value.filter((tool) => {
			const matchesSearch =
				tool.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
				tool.description
					.toLowerCase()
					.includes(searchQuery.value.toLowerCase());
			const matchesCategory = selectedCategory.value
				? tool.category === selectedCategory.value
				: true;
			return matchesSearch && matchesCategory;
		});
	});

	const favoriteTools = computed(() => {
		return tools.value.filter((tool) => favorites.value.includes(tool.id));
	});

	function toggleFavorite(toolId: string) {
		const index = favorites.value.indexOf(toolId);
		if (index === -1) {
			favorites.value.push(toolId);
		} else {
			favorites.value.splice(index, 1);
		}
	}

	function isFavorite(toolId: string) {
		return favorites.value.includes(toolId);
	}

	return {
		tools,
		searchQuery,
		selectedCategory,
		categories,
		filteredTools,
		favoriteTools,
		toggleFavorite,
		isFavorite,
	};
});
