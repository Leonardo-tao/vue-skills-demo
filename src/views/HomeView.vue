<script setup lang="ts">
import DefaultLayout from "@/layouts/DefaultLayout.vue";
import ToolCard from "@/components/ToolCard.vue";
import { useToolStore } from "@/stores/tools";
import { storeToRefs } from "pinia";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const store = useToolStore();
const { searchQuery, selectedCategory, filteredTools, categories } =
	storeToRefs(store);

function setCategory(category: string | null) {
	selectedCategory.value = category;
}
</script>

<template>
	<DefaultLayout>
		<div class="text-center">
			<div class="mb-8">
				<div class="max-w-lg mx-auto mb-6">
					<Input
						v-model="searchQuery"
						type="text"
						placeholder="Search tools..."
					/>
				</div>

				<div class="flex flex-wrap justify-center gap-2">
					<Button
						variant="outline"
						:class="{
							'bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground':
								selectedCategory === null,
						}"
						@click="setCategory(null)"
						size="sm"
					>
						All
					</Button>
					<Button
						v-for="cat in categories"
						:key="cat"
						variant="outline"
						:class="{
							'bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground':
								selectedCategory === cat,
						}"
						@click="setCategory(cat)"
						size="sm"
					>
						{{ cat }}
					</Button>
				</div>
			</div>

			<div
				class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left"
				v-if="filteredTools.length > 0"
			>
				<ToolCard v-for="tool in filteredTools" :key="tool.id" :tool="tool" />
			</div>

			<div v-else class="mt-16 text-muted-foreground">
				<p>No tools found matching your criteria.</p>
			</div>
		</div>
	</DefaultLayout>
</template>
