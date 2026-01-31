<script setup lang="ts">
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import { useRoute } from 'vue-router'
import { Card, CardContent } from '@/components/ui/card'

const route = useRoute()
const toolId = route.params.id
</script>

<template>
  <DefaultLayout>
    <div class="max-w-4xl mx-auto">
      <h1 class="text-3xl font-bold mb-6">{{ toolId }}</h1>
      <Card class="min-h-100 flex items-center justify-center text-muted-foreground">
        <CardContent>
          <p>Tool implementation will be loaded here.</p>
        </CardContent>
      </Card>
    </div>
  </DefaultLayout>
</template>
