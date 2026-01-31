<script setup lang="ts"></script>

<template>
	<div
		class="flex flex-col h-screen bg-background text-foreground overflow-hidden"
	>
		<header class="border-b bg-card">
			<div
				class="container mx-auto flex h-16 items-center justify-between px-4"
			>
				<RouterLink to="/" class="text-xl font-bold text-primary"
					>Dev Tools</RouterLink
				>
				<nav class="flex gap-2">
					<RouterLink
						to="/"
						class="text-sm font-medium transition-colors hover:text-primary px-3 py-2 rounded-md hover:bg-muted"
						active-class="bg-primary/10 text-primary"
					>
						Home
					</RouterLink>
					<RouterLink
						to="/favorites"
						class="text-sm font-medium transition-colors hover:text-primary px-3 py-2 rounded-md hover:bg-muted"
						active-class="bg-primary/10 text-primary"
					>
						Favorites
					</RouterLink>
				</nav>
			</div>
		</header>
		<main class="flex-1 overflow-y-auto bg-muted/20">
			<div class="container mx-auto py-6 px-4">
				<slot />
			</div>
		</main>
		<footer
			class="border-t bg-card py-4 text-center text-sm text-muted-foreground"
		>
			<div class="container mx-auto">&copy; 2026 Dev Tools Collection</div>
		</footer>
	</div>
</template>
