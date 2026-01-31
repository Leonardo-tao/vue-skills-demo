<script setup lang="ts">
import { computed, ref } from "vue";
import { useRouter } from "vue-router";
import { useToolStore, type Tool } from "@/stores/tools";
import * as LucideIcons from "lucide-vue-next";
import { toast } from "vue-sonner";

const props = defineProps<{
	tool: Tool;
}>();

const router = useRouter();
const store = useToolStore();
const isAnimating = ref(false);

const isFav = computed(() => store.isFavorite(props.tool.id));

const iconComponent = computed(() => {
	return (LucideIcons as any)[props.tool.icon] || LucideIcons.Wrench;
});

function navigateToTool() {
	router.push(`/tool/${props.tool.id}`);
}

function toggleFav(e: Event) {
	e.stopPropagation();
	store.toggleFavorite(props.tool.id);
	if (store.isFavorite(props.tool.id)) {
		isAnimating.value = true;
		setTimeout(() => {
			isAnimating.value = false;
		}, 500);
	}
}

function shareTool(e: Event) {
	e.stopPropagation();
	const url = `${window.location.origin}/tool/${props.tool.id}`;
	navigator.clipboard.writeText(url).then(() => {
		toast.success("Link copied to clipboard");
	});
}
</script>

<template>
	<Card
		class="hover:shadow-md transition-shadow cursor-pointer flex flex-col h-full"
		@click="navigateToTool"
	>
		<CardHeader
			class="flex flex-row items-start justify-between space-y-0 pb-2"
		>
			<div class="p-1.5 bg-primary/10 rounded-lg">
				<component :is="iconComponent" class="w-6 h-6 text-primary" />
			</div>
			<div class="flex gap-1">
				<div class="relative">
					<Button
						variant="ghost"
						size="icon"
						class="h-9 w-9"
						@click="toggleFav"
					>
						<div class="relative w-4 h-4">
							<!-- 线性图标（外层描边） -->
							<i-lucide-star
								class="absolute inset-0 w-full h-full transition-all duration-300"
								:class="{ 'text-yellow-400 stroke-yellow-400': isFav }"
								stroke-width="1"
							/>
							<!-- 填充层（使用伪元素或div模拟填充） -->
							<div
								class="absolute inset-0 w-full h-full transition-all duration-300 origin-center"
								:class="{
									'scale-100 opacity-100': isFav,
									'scale-0 opacity-0': !isFav,
								}"
							>
								<!-- 模拟填充的星星形状 -->
								<div class="w-full h-full bg-yellow-400 clip-star" />
							</div>
						</div>
					</Button>
					<svg
						v-if="isAnimating"
						class="absolute inset-0 w-8 h-8 pointer-events-none animate-burst text-yellow-500"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="1"
						stroke-linecap="round"
						stroke-linejoin="round"
					>
						<line x1="12" y1="2" x2="12" y2="6"></line>
						<line x1="12" y1="18" x2="12" y2="22"></line>
						<line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line>
						<line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line>
						<line x1="2" y1="12" x2="6" y2="12"></line>
						<line x1="18" y1="12" x2="22" y2="12"></line>
						<line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line>
						<line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line>
					</svg>
				</div>
				<Button variant="ghost" size="icon" class="h-9 w-9" @click="shareTool">
					<i-lucide-link class="w-4 h-4" />
				</Button>
			</div>
		</CardHeader>
		<CardContent class="flex-1">
			<CardTitle class="text-lg mb-2">{{ tool.name }}</CardTitle>
			<CardDescription class="line-clamp-2">
				{{ tool.description }}
			</CardDescription>
		</CardContent>
		<CardFooter>
			<Badge variant="secondary">{{ tool.category }}</Badge>
		</CardFooter>
	</Card>
</template>
