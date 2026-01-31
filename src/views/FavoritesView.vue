<script setup lang="ts">
import DefaultLayout from "@/layouts/DefaultLayout.vue";
import ToolCard from "@/components/ToolCard.vue";
import { useToolStore } from "@/stores/tools";
import { storeToRefs } from "pinia";
import { RouterLink } from "vue-router";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-vue-next";

const store = useToolStore();
const { favoriteTools } = storeToRefs(store);
</script>

<template>
	<DefaultLayout>
		<div class="text-center">
			<h1 class="text-3xl font-bold mb-8">My Favorites</h1>

			<div
				v-if="favoriteTools.length > 0"
				class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left"
			>
				<ToolCard v-for="tool in favoriteTools" :key="tool.id" :tool="tool" />
			</div>

			<div v-else class="mt-16 text-muted-foreground">
				<div class="flex justify-center mb-4 opacity-20">
					<Star class="w-24 h-24" />
				</div>
				<p class="mb-6">You haven't added any tools to your favorites yet.</p>
				<Button as-child>
					<RouterLink to="/">Browse Tools</RouterLink>
				</Button>
			</div>
		</div>
	</DefaultLayout>
</template>
